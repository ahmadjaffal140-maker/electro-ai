import { ChatMessage } from "../types/ChatMessage";

export interface AIProvider {
  generateResponse(messages: ChatMessage[]): Promise<string>;
}