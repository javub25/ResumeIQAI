import {Anthropic} from "@/app/features/AI/infraestructure/client/client";

export const getUserPrompt = (prompt: string) => 
{
   return { role: "user" as const, content: prompt };
}

export const getAnthropicTextFromResponse = (message: Anthropic.Message): string =>
{
   const anthropicResponse = message.content[0];

   if(anthropicResponse.type === "text") 
   {
      const anthropicText = anthropicResponse.text;
      return removeJsonFormat(anthropicText);
   }

   throw new Error("Unexpected response type from Anthropic");
};

const removeJsonFormat = (anthropicText: string): string =>
{
   const JSON_FORMAT_REGEX = /```json|```/g;

    const textWithoutJson = anthropicText.replace(JSON_FORMAT_REGEX, "");

    return textWithoutJson.trim();
}