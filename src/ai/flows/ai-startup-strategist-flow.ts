'use server';
/**
 * @fileOverview The AI Startup Strategist for DreamStack builders.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_SYSTEM_PROMPT } from '@/ai/constants';

const AiStartupStrategistInputSchema = z.object({
  projectTitle: z.string().describe('The title of the venture.'),
  projectDescription: z.string().describe('The core vision and scope.'),
  userQuery: z.string().optional().describe('Specific strategic question or area for focus.'),
  currentStatus: z.string().optional().describe('Current project status (e.g., Idea, InProgress).'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate'),
});
export type AiStartupStrategistInput = z.infer<typeof AiStartupStrategistInputSchema>;

const AiStartupStrategistOutputSchema = z.object({
  ideaSummary: z.string().describe('A refined, high-impact summary of the business idea.'),
  targetAudience: z.array(z.string()).describe('Specific segments and user personas to target.'),
  monetizationModel: z.array(z.string()).describe('Innovative ways this project can generate revenue.'),
  growthStrategy: z.array(z.string()).describe('Actionable steps to scale and acquire users.'),
});
export type AiStartupStrategistOutput = z.infer<typeof AiStartupStrategistOutputSchema>;

export async function aiStartupStrategist(input: AiStartupStrategistInput): Promise<AiStartupStrategistOutput> {
  return aiStartupStrategistFlow(input);
}

const aiStartupStrategistPrompt = ai.definePrompt({
  name: 'aiStartupStrategistPrompt',
  input: { schema: AiStartupStrategistInputSchema },
  output: { schema: AiStartupStrategistOutputSchema },
  system: DREAMSTACK_AI_SYSTEM_PROMPT + "\n\nYou are the DreamStack Startup Strategist, an elite consultant for new ventures.",
  prompt: `Project: {{{projectTitle}}}
Vision: {{{projectDescription}}}
Current Status: {{{currentStatus}}}
User Skill Level: {{{userSkillLevel}}}

{{#if userQuery}}
Specific Focus: {{{userQuery}}}
{{/if}}

Please provide:
1. A refined **Idea Summary** that highlights the unique value proposition.
2. A list of **Target Audience** segments that would find this most valuable.
3. 3-5 **Monetization Models** (e.g., SaaS, Freemium, Marketplace fees, API access).
4. A **Growth Strategy** with actionable steps for the next 30-90 days.

Tone: Professional, ambitious, and highly analytical.`,
});

const aiStartupStrategistFlow = ai.defineFlow(
  {
    name: 'aiStartupStrategistFlow',
    inputSchema: AiStartupStrategistInputSchema,
    outputSchema: AiStartupStrategistOutputSchema,
  },
  async (input) => {
    const { output } = await aiStartupStrategistPrompt(input);
    return output!;
  }
);
