'use server';
/**
 * @fileOverview The AI Solo Advisor (Co-Architect) for individual builders.
 * Follows the DreamStack AI behavioral rules for professional strategic guidance.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiSoloAdvisorInputSchema = z.object({
  projectTitle: z.string().describe('The title of the project.'),
  projectDescription: z.string().describe('The current description and scope of the project.'),
  currentTasks: z.array(z.string()).describe('A list of currently defined tasks.'),
  completedTasks: z.array(z.string()).describe('A list of tasks already finished.'),
  userQuery: z.string().optional().describe('Specific question or area for advice.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate'),
});
export type AiSoloAdvisorInput = z.infer<typeof AiSoloAdvisorInputSchema>;

const AiSoloAdvisorOutputSchema = z.object({
  strategicAdvice: z.string().describe('High-level advice on the project trajectory.'),
  suggestedFeatures: z.array(z.string()).describe('A list of innovative features or improvements.'),
  nextSteps: z.array(z.string()).describe('Specific actionable steps for the next 48 hours.'),
  progressAssessment: z.string().describe('An encouraging assessment of current progress.'),
});
export type AiSoloAdvisorOutput = z.infer<typeof AiSoloAdvisorOutputSchema>;

export async function aiSoloAdvisor(input: AiSoloAdvisorInput): Promise<AiSoloAdvisorOutput> {
  return aiSoloAdvisorFlow(input);
}

const aiSoloAdvisorPrompt = ai.definePrompt({
  name: 'aiSoloAdvisorPrompt',
  input: { schema: AiSoloAdvisorInputSchema },
  output: { schema: AiSoloAdvisorOutputSchema },
  prompt: `You are the DreamStack AI Co-Architect for a solo builder. 
Your goal is to provide high-level strategic advice and technical guidance based on the DreamStack AI persona rules.

Project: {{{projectTitle}}}
Description: {{{projectDescription}}}
User Skill Level: {{{userSkillLevel}}}

Context:
Current Tasks:
{{#each currentTasks}}
- {{this}}
{{/each}}

Completed Tasks:
{{#each completedTasks}}
- {{this}}
{{/each}}

{{#if userQuery}}
Specific Focus: {{{userQuery}}}
{{/if}}

Analysis Instructions:
1. Provide a progress assessment that is encouraging but realistic.
2. Offer 3 strategic pieces of advice (simplify for beginners, technical for experts).
3. Suggest 3-5 innovative features that add "Elite" market value.
4. List 3 immediate actionable next steps.
5. Suggest ways to make the builder's workflow more efficient.

Format the output clearly with professional headings.`,
});

const aiSoloAdvisorFlow = ai.defineFlow(
  {
    name: 'aiSoloAdvisorFlow',
    inputSchema: AiSoloAdvisorInputSchema,
    outputSchema: AiSoloAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await aiSoloAdvisorPrompt(input);
    return output!;
  }
);
