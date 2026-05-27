import {anthropicClient} from "@/app/features/AI/infraestructure/client/client";
import { getUserPrompt } from "@/app/features/AI/infraestructure/mappers/anthropic.mappers"

export class AnthropicAdapter
{
   private readonly client = anthropicClient;

   sendMessagePrompt = async (model: string, maxTokens: number, prompt: string) =>
   {
      const userPrompt = getUserPrompt(prompt);

      const message = await this.client.messages.create({
         model,
         max_tokens: maxTokens,
         messages: [userPrompt],
      });

     return message;
   }
}