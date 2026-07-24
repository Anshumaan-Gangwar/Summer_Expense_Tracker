import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";
// import { db } from "@/lib/prisma";

export async function GET() {
  try {
    const users = await db.user.findMany();

    return NextResponse.json({
      success: true,
      users,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json({
      success: false,
      error: "DB connection failed",
    });
  }
}