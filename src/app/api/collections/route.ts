import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const emotionType = searchParams.get("emotionType");
    const keyword = searchParams.get("keyword");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const where: Record<string, unknown> = {};

    if (emotionType) {
      where.emotionType = emotionType;
    }

    if (keyword) {
      where.OR = [
        { title: { contains: keyword } },
        { curatorNote: { contains: keyword } },
      ];
    }

    const [collections, total] = await Promise.all([
      prisma.collection.findMany({
        where,
        orderBy: {
          [sortBy]: sortOrder,
        },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          title: true,
          emotionType: true,
          catalogId: true,
          createdAt: true,
          originalText: true,
          exportedCount: true,
        },
      }),
      prisma.collection.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        items: collections.map((c) => ({
          ...c,
          hasOriginal: !!c.originalText,
          originalText: undefined,
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Collections fetch error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "FETCH_ERROR",
          message: "获取馆藏列表失败",
        },
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      emotionType,
      curatorNote,
      catalogId,
      closingLine,
      originalText,
      saveMode,
    } = body;

    if (!title || !emotionType || !curatorNote || !catalogId || !closingLine) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_DATA",
            message: "缺少必要字段",
          },
        },
        { status: 400 }
      );
    }

    const existing = await prisma.collection.findUnique({
      where: { catalogId },
    });

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "DUPLICATE_CATALOG_ID",
            message: "馆藏编号已存在",
          },
        },
        { status: 400 }
      );
    }

    const collection = await prisma.collection.create({
      data: {
        title,
        emotionType,
        curatorNote,
        catalogId,
        closingLine,
        originalText: saveMode === "with_original" ? originalText : null,
        saveMode: saveMode || "summary_only",
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: collection.id,
        catalogId: collection.catalogId,
        createdAt: collection.createdAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Collection save error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SAVE_ERROR",
          message: "保存馆藏失败",
        },
      },
      { status: 500 }
    );
  }
}
