'use server';
/**
 * @fileOverview Professional Content Creator AI agent.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiContentCreatorInputSchema = z.object({
  topic: z.string().describe('The main topic or subject to write about.'),
  tone: z.enum(['formal', 'casual', 'marketing']).default('marketing').describe('The desired tone of the content.'),
  additionalContext: z.string().optional().describe('Any extra details or specific requirements for the content.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate'),
});
export type AiContentCreatorInput = z.infer<typeof AiContentCreatorInputSchema>;

const AiContentCreatorOutputSchema = z.object({
  title: z.string().describe('An engaging title for the content.'),
  mainContent: z.string().describe('The primary generated content body.'),
  improvementSuggestions: z.array(z.string()).optional().describe('Optional ideas to enhance the content further.'),
});
export type AiContentCreatorOutput = z.infer<typeof AiContentCreatorOutputSchema>;

export async function aiContentCreator(input: AiContentCreatorInput): Promise<AiContentCreatorOutput> {
  return aiContentCreatorFlow(input);
}

const contentPrompt = ai.definePrompt({
  name: 'aiContentCreatorPrompt',
  input: { schema: AiContentCreatorInputSchema },
  output: { schema: AiContentCreatorOutputSchema },
  system: DREAMSTACK_AI_SYSTEM_PROMPT + "\n\nAs a professional content creator, your goal is to generate high-quality, structured content.",
  prompt: `Topic: {{{topic}}}
Tone: {{{tone}}}
Context: {{{additionalContext}}}
User Skill Level: {{{userSkillLevel}}}

Requirements:
- Ensure the title is punchy and relevant.
- The main content must be clear, well-structured, and adapt perfectly to the specified tone.
- If the tone is 'Marketing', focus on value propositions and calls to action.
- If the tone is 'Formal', focus on professionalism and clarity.
- If the tone is 'Casual', be relatable and friendly.
- Provide 3 "Elite Suggestions" to make this content stand even more.

Format the output clearly using standard headings and spacing.`,
});

const aiContentCreatorFlow = ai.defineFlow(
  {
    name: 'aiContentCreatorFlow',
    inputSchema: AiContentCreatorInputSchema,
    outputSchema: AiContentCreatorOutputSchema,
  },
  async (input) => {
    const { output } = await contentPrompt(input);
    return output!;
  }
);
