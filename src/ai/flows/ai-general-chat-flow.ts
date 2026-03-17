'use server';
/**
 * @fileOverview The core DreamStack AI assistant flow for educators and mentors.
 *
 * - aiGeneralChat - Handles general task-oriented chat requests for teachers.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The educator\'s query or task (e.g., lesson plan request, assignment help).'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate').describe('The intended student audience level or educator expertise.'),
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
  prompt: `Target Level: {{{userSkillLevel}}}

Request: {{{prompt}}}

Please provide a structured response for an educator. Follow the mandatory structure: 
1. Topic Overview 
2. Detailed Explanation 
3. Teaching Plan 
4. Activities or Assignments 
5. Summary.`,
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
