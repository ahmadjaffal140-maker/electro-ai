import { AIProvider } from "../providers/AIProvider";
import { OpenAIProvider } from "../providers/OpenAIProvider";

export class AIManager {
  private providers: Record<string, AIProvider>;

  constructor() {
    this.providers = {
      openai: new OpenAIProvider(),
    };
  }

  getProvider(name: string): AIProvider {
    const provider = this.providers[name];

    if (!provider) {
      throw new Error(`Provider "${name}" not found.`);
    }

    return provider;
  }
}