import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const where = category ? { category } : {};

    const moments = await prisma.moment.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const categories = await prisma.moment.groupBy({
      by: ["category"],
      _count: true,
    });

    return NextResponse.json({
      success: true,
      data: {
        items: moments,
        categories: categories.map((c) => ({
          name: c.category,
          count: c._count,
        })),
      },
    });
  } catch (error) {
    console.error("Moments fetch error:", error);
    return NextResponse.json(
      {
        success: false,
        error: { code: "FETCH_ERROR", message: "获取碎碎念失败" },
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { content, category, emotion } = body;

    if (!content || !category) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: "内容不能为空" } },
        { status: 400 }
      );
    }

    const moment = await prisma.moment.create({
      data: { content, category, emotion },
    });

    return NextResponse.json({ success: true, data: moment });
  } catch (error) {
    console.error("Moment create error:", error);
    return NextResponse.json(
      { success: false, error: { code: "CREATE_ERROR", message: "创建失败" } },
      { status: 500 }
    );
  }
}