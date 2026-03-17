'use server';
/**
 * @fileOverview Professional Content Creator AI agent.
 *
 * - aiContentCreator - A function that generates high-quality, structured content.
 * - AiContentCreatorInput - The input type for the content creation process.
 * - AiContentCreatorOutput - The return type for the content creation process.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiContentCreatorInputSchema = z.object({
  topic: z.string().describe('The main topic or subject to write about.'),
  tone: z.enum(['formal', 'casual', 'marketing']).default('marketing').describe('The desired tone of the content.'),
  additionalContext: z.string().optional().describe('Any extra details or specific requirements for the content.'),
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
  prompt: `You are an elite Professional Content Creator for DreamStack builders.
Your goal is to generate high-quality, structured content that is engaging and useful.

Topic: {{{topic}}}
Tone: {{{tone}}}
Context: {{{additionalContext}}}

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
