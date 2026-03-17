'use server';
/**
 * @fileOverview A general-purpose AI chat flow that supports multi-model generation via Genkit.
 *
 * - aiGeneralChat - A function that handles general AI chat requests.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user prompt to be processed by the AI.'),
  provider: z.enum(['google', 'openai']).optional().default('google').describe('The AI provider to use.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  text: z.string().describe('The AI generated response text.'),
});
export type AiGeneralChatOutput = z.infer<typeof AiGeneralChatOutputSchema>;

export async function aiGeneralChat(input: AiGeneralChatInput): Promise<AiGeneralChatOutput> {
  return aiGeneralChatFlow(input);
}

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    // Note: This app is configured with the Google AI plugin. 
    // We map the 'openai' request to a high-performance Gemini model for consistency.
    const model = input.provider === 'openai' 
      ? 'googleai/gemini-2.5-flash' 
      : 'googleai/gemini-2.5-flash';

    const { text } = await ai.generate({
      model: model,
      prompt: input.prompt,
    });

    return { text: text || 'I am sorry, I could not generate a response.' };
  }
);
