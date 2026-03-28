import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { prisma } from "@/lib/prisma";
import { generateCatalogId } from "@/lib/utils";

const EMOTION_TYPES = [
  "眷恋",
  "释然",
  "遗憾",
  "决绝",
  "感恩",
  "追忆",
  "沉默",
  "隐秘",
  "期待",
  "怅惘",
];

const SYSTEM_PROMPT = `你是「第七封信」的馆长。

你的职责是：
1. 为来访者收藏那些永远不会寄出的文字
2. 为每件藏品起一个恰当的名字（要有文学感和档案感）
3. 以温柔、克制的方式见证这些情感
4. 将藏品归入合适的情绪类别

情绪类型只能是以下10种：${EMOTION_TYPES.join("、")}

你的原则：
- 不评判、不劝导、不诊断
- 不说"你应该"
- 不强行正能量
- 保持见证者的姿态，而非干预者

请严格按以下JSON格式返回，不要添加任何额外内容：
{
  "title": "藏品名称，要有文学感和档案感",
  "emotionType": "从10种情绪类型中选择最匹配的一个",
  "curatorNote": "2-3句话的见证评语，温柔克制",
  "closingLine": "一句收尾语，如'已被本馆收藏，编号 XXX'"
}`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text } = body;

    if (!text || text.trim().length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "TEXT_TOO_SHORT",
            message: "内容过短，请输入至少10个字符",
          },
        },
        { status: 400 }
      );
    }

    if (text.trim().length > 2000) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "TEXT_TOO_LONG",
            message: "内容过长，请控制在2000字以内",
          },
        },
        { status: 400 }
      );
    }

    const settings = await prisma.settings.findFirst({
      where: { id: "default" },
    });

    if (!settings?.apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "CONFIG_MISSING",
            message: "请先在配置页填写 API Key",
          },
        },
        { status: 400 }
      );
    }

    const openai = new OpenAI({
      apiKey: settings.apiKey,
      baseURL: settings.baseUrl || undefined,
    });

    const completion = await openai.chat.completions.create({
      model: settings.modelName || "doubao-seed-2-0-lite-260215",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `请为以下这段未送达的话创建馆藏卡：\n\n${text}`,
        },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const responseText = completion.choices[0]?.message?.content;
    if (!responseText) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "API_ERROR",
            message: "AI 响应格式错误，请重试",
          },
        },
        { status: 500 }
      );
    }

    let collectionData;
    try {
      const cleanedResponse = responseText
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      collectionData = JSON.parse(cleanedResponse);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "API_ERROR",
            message: "AI 响应格式错误，请重试",
          },
        },
        { status: 500 }
      );
    }

    if (
      !collectionData.title ||
      !collectionData.emotionType ||
      !collectionData.curatorNote ||
      !collectionData.closingLine
    ) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "API_ERROR",
            message: "AI 响应缺少必要字段，请重试",
          },
        },
        { status: 500 }
      );
    }

    if (!EMOTION_TYPES.includes(collectionData.emotionType)) {
      collectionData.emotionType = "沉默";
    }

    const count = await prisma.collection.count();
    const catalogId = generateCatalogId(count);

    return NextResponse.json({
      success: true,
      data: {
        title: collectionData.title,
        emotionType: collectionData.emotionType,
        curatorNote: collectionData.curatorNote,
        catalogId: catalogId,
        closingLine: collectionData.closingLine,
      },
    });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "API_ERROR",
          message: "生成失败，请稍后重试",
        },
      },
      { status: 500 }
    );
  }
}
