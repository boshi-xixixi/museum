import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [totalCollections, monthlyNew, exports, recentCollections] =
      await Promise.all([
        prisma.collection.count(),
        prisma.collection.count({
          where: {
            createdAt: { gte: startOfMonth },
          },
        }),
        prisma.exportLog.count(),
        prisma.collection.findMany({
          where: {
            createdAt: { gte: sevenDaysAgo },
          },
          select: {
            createdAt: true,
          },
        }),
      ]);

    const emotionCounts = await prisma.collection.groupBy({
      by: ["emotionType"],
      _count: true,
    });

    const emotionDistribution = emotionCounts.map((e) => ({
      emotionType: e.emotionType,
      count: e._count,
      percentage:
        totalCollections > 0
          ? Math.round((e._count / totalCollections) * 100)
          : 0,
    }));

    const dailyCounts: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const key = `${date.getMonth() + 1}/${date.getDate()}`;
      dailyCounts[key] = 0;
    }

    recentCollections.forEach((c) => {
      const date = new Date(c.createdAt);
      const key = `${date.getMonth() + 1}/${date.getDate()}`;
      if (dailyCounts[key] !== undefined) {
        dailyCounts[key]++;
      }
    });

    const weeklyTrend = Object.entries(dailyCounts).map(([date, count]) => ({
      date,
      count,
    }));

    return NextResponse.json({
      success: true,
      data: {
        totalCollections,
        monthlyNew,
        emotionDistribution,
        weeklyTrend,
        totalExports: exports,
      },
    });
  } catch (error) {
    console.error("Stats fetch error:", error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "FETCH_ERROR",
          message: "获取统计数据失败",
        },
      },
      { status: 500 }
    );
  }
}
