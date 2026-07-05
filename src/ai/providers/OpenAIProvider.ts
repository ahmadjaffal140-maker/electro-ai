import OpenAI from "openai";
import { AIProvider } from "./AIProvider";
import { ChatMessage } from "../types/ChatMessage";

export class OpenAIProvider implements AIProvider {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateResponse(messages: ChatMessage[]): Promise<string> {
    const response = await this.client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages,
    });

    return response.choices[0].message.content ?? "";
  }
}