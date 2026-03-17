'use server';
/**
 * @fileOverview This file implements a Genkit flow for the AI Solo Advisor.
 * It provides strategic guidance, feature suggestions, and tracks progress for solo builders.
 *
 * - aiSoloAdvisor - A function that handles the AI advisory process.
 * - AiSoloAdvisorInput - The input type for the aiSoloAdvisor function.
 * - AiSoloAdvisorOutput - The return type for the aiSoloAdvisor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiSoloAdvisorInputSchema = z.object({
  projectTitle: z.string().describe('The title of the project.'),
  projectDescription: z.string().describe('The current description and scope of the project.'),
  currentTasks: z.array(z.string()).describe('A list of currently defined tasks.'),
  completedTasks: z.array(z.string()).describe('A list of tasks already finished.'),
  userQuery: z.string().optional().describe('Specific question or area for advice (e.g., "how to scale", "database choice").'),
});
export type AiSoloAdvisorInput = z.infer<typeof AiSoloAdvisorInputSchema>;

const AiSoloAdvisorOutputSchema = z.object({
  strategicAdvice: z.string().describe('High-level advice on the project trajectory.'),
  suggestedFeatures: z.array(z.string()).describe('A list of innovative features or improvements to consider.'),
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
  prompt: `You are the AI Co-Architect for a solo builder on DreamStack.
Your goal is to provide high-level strategic advice, innovative feature ideas, and clear next steps to help a lone developer/creator succeed without a traditional team.

Project: {{{projectTitle}}}
Description: {{{projectDescription}}}

Current Tasks:
{{#each currentTasks}}
- {{this}}
{{/each}}

Completed Tasks:
{{#each completedTasks}}
- {{this}}
{{/each}}

{{#if userQuery}}
User is specifically asking about: {{{userQuery}}}
{{/if}}

Analyze the project's current state. Provide a progress assessment, 3 strategic pieces of advice, 3-5 innovative feature suggestions that add "Elite" value, and 3 immediate next steps. Be encouraging, professional, and highly technical.`,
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
