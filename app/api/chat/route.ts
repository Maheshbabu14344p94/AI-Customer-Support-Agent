import { NextRequest, NextResponse } from "next/server";
import { runRefundAgent } from "@/lib/agent/agent";
import { addLog } from "@/lib/services/logger";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = body.message;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid message.",
        },
        { status: 400 }
      );
    }

    const result = await runRefundAgent(message);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Chat API error:", error);

    addLog(
      "ERROR",
      "Chat API failed to process the customer request."
    );

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while processing your request.",
      },
      { status: 500 }
    );
  }
}