import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.moment.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Moment delete error:", error);
    return NextResponse.json(
      { success: false, error: { code: "DELETE_ERROR", message: "删除失败" } },
      { status: 500 }
    );
  }
}