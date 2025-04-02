// app/api/keepalive/route.ts
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Simple query to keep the connection alive
    const user = await prisma.user.findFirst({
      select: {
        id: true,
      },
    });

    // console.log(user);
    const response = NextResponse.json({
      status: "ok",
      user: user,
      timestamp: new Date(),
    });
    return response;
  } catch (error) {
    console.error("Keep-alive error:", error);
    return NextResponse.json(
      { error: "Failed to ping database" },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}
