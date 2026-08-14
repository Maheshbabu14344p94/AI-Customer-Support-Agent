import { NextResponse } from "next/server";
import { getLogs } from "@/lib/services/logger";

export async function GET() {
  return NextResponse.json({
    success: true,
    logs: getLogs(),
  });
}