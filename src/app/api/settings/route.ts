import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    let settings = await prisma.settings.findFirst({
      where: { id: "default" },
    });

    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          id: "default",
          baseUrl: "https://api.openai.com/v1",
          modelName: "gpt-4o-mini",
          saveOriginalByDefault: false,
          defaultExportFormat: "png",
          museumName: "第七封信",
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        apiKey: settings.apiKey ? "***" : null,
        baseUrl: settings.baseUrl,
        modelName: settings.modelName,
        saveOriginalByDefault: settings.saveOriginalByDefault,
        defaultExportFormat: settings.defaultExportFormat,
        museumName: settings.museumName,
        isConfigured: !!settings.apiKey,
      },
    });
  } catch (error) {
    console.error("Settings fetch error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "FETCH_ERROR",
          message: "获取设置失败",
        },
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      apiKey,
      baseUrl,
      modelName,
      saveOriginalByDefault,
      defaultExportFormat,
      museumName,
    } = body;

    const updateData: Record<string, unknown> = {};

    if (apiKey !== undefined) updateData.apiKey = apiKey || null;
    if (baseUrl !== undefined) updateData.baseUrl = baseUrl;
    if (modelName !== undefined) updateData.modelName = modelName;
    if (saveOriginalByDefault !== undefined)
      updateData.saveOriginalByDefault = saveOriginalByDefault;
    if (defaultExportFormat !== undefined)
      updateData.defaultExportFormat = defaultExportFormat;
    if (museumName !== undefined) updateData.museumName = museumName;

    const settings = await prisma.settings.upsert({
      where: { id: "default" },
      update: updateData,
      create: {
        id: "default",
        ...updateData,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        apiKey: settings.apiKey ? "***" : null,
        baseUrl: settings.baseUrl,
        modelName: settings.modelName,
        saveOriginalByDefault: settings.saveOriginalByDefault,
        defaultExportFormat: settings.defaultExportFormat,
        museumName: settings.museumName,
        isConfigured: !!settings.apiKey,
      },
    });
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "UPDATE_ERROR",
          message: "更新设置失败",
        },
      },
      { status: 500 }
    );
  }
}
