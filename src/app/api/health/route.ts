import { NextResponse } from "next/server";
import { DATABASE_STATUS } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json({
    brand: "LIRAAH",
    status: "ok",
    phase: "Phase 1 — Frontend Foundation",
    database: DATABASE_STATUS,
    timestamp: new Date().toISOString(),
  });
}
