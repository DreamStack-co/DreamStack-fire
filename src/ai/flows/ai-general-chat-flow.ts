'use server';
/**
 * @fileOverview The core DreamStack AI assistant flow for independent users.
 *
 * - aiGeneralChat - Handles general task-oriented chat requests.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user query or task to be completed.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate').describe('The user\'s current expertise level.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  text: z.string().describe('The direct, result-oriented response.'),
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
  prompt: `User Expertise Level: {{{userSkillLevel}}}

Request: {{{prompt}}}

Please provide a result-oriented response. Follow the mandatory structure: 
1. Result 
2. Steps (if needed) 
3. Improvement Tips.`,
});

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    const { text } = await prompt(input);
    return { text: text || 'I am sorry, I could not generate a response at this time.' };
  }
);
