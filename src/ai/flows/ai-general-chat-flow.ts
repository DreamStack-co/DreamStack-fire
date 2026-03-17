'use server';
/**
 * @fileOverview The core DreamStack AI assistant flow for educational organizations and administrators.
 *
 * - aiGeneralChat - Handles strategic organizational chat requests.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The administrator\'s query (e.g., system optimization, staff management, institutional strategy).'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate').describe('The complexity of the organization or query depth.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  text: z.string().describe('The structured strategic response.'),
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
  prompt: `Institutional Complexity: {{{userSkillLevel}}}

Request: {{{prompt}}}

Please provide a strategic response for an educational administrator. You MUST follow the mandatory structure: 
1. Objective 
2. Strategy 
3. Steps to Implement 
4. Tools or Systems Needed 
5. Expected Outcome.`,
});

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    const { text } = await prompt(input);
    return { text: text || 'I am sorry, I could not generate a strategic organizational response at this time.' };
  }
);
