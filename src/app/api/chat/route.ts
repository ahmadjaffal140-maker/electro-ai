import { NextRequest, NextResponse } from "next/server";
import { AIManager } from "@/ai/manager/AIManager";
import { ChatMessage } from "@/ai/types/ChatMessage";

const manager = new AIManager();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const messages: ChatMessage[] = body.messages;

    const provider = manager.getProvider("openai");

    const response = await provider.generateResponse(messages);

    return NextResponse.json({
      success: true,
      response,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}