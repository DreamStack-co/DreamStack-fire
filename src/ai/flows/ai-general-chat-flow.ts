'use server';
/**
 * @fileOverview The core DreamStack AI student mentor flow.
 *
 * - aiGeneralChat - Handles general educational chat requests.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The student query or topic to be explained.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate').describe('The student\'s current academic level.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  text: z.string().describe('The structured educational response.'),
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
  prompt: `Student Academic Level: {{{userSkillLevel}}}

Request: {{{prompt}}}

Please provide a structured educational response. Ensure you follow the mandatory structure: 
1. Title 
2. Explanation 
3. Steps/Breakdown 
4. Example 
5. Quick Summary.`,
});

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    const { text } = await prompt(input);
    return { text: text || 'I am sorry, I could not generate an educational response at this time.' };
  }
);
