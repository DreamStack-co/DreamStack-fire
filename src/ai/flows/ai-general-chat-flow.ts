'use server';
/**
 * @fileOverview A general-purpose AI chat flow for handling arbitrary user prompts.
 *
 * - aiGeneralChat - A function that handles general AI chat requests.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user prompt to be processed by the AI.'),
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
    const { text } = await ai.generate(input.prompt);
    return { text: text || 'I am sorry, I could not generate a response.' };
  }
);
