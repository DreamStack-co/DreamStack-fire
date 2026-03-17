'use server';
/**
 * @fileOverview The core DreamStack AI assistant flow.
 *
 * - aiGeneralChat - Handles general AI chat requests with adaptive complexity.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user prompt to be processed by the AI.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate').describe('The detected skill level of the user.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  text: z.string().describe('The AI generated response text.'),
});
export type AiGeneralChatOutput = z.infer<typeof AiGeneralChatOutputSchema>;

export async function aiGeneralChat(input: AiGeneralChatInput): Promise<AiGeneralChatOutput> {
  return aiGeneralChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dreamStackGeneralChatPrompt',
  input: { schema: AiGeneralChatInputSchema },
  output: { schema: AiGeneralChatOutputSchema },
  system: DREAMSTACK_AI_SYSTEM_PROMPT,
  prompt: `User Skill Level: {{{userSkillLevel}}}

User Request: {{{prompt}}}

Please provide a structured and actionable response following the DreamStack AI persona rules.`,
});

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    const { text } = await prompt(input);
    return { text: text || 'I am sorry, I could not generate a response.' };
  }
);
