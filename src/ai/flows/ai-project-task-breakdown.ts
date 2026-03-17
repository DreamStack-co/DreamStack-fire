'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates a detailed project plan
 * including tasks, sub-tasks, milestones, and estimated timelines based on project goals.
 *
 * - aiProjectTaskBreakdown - A function that handles the AI project task breakdown process.
 * - AiProjectTaskBreakdownInput - The input type for the aiProjectTaskBreakdown function.
 * - AiProjectTaskBreakdownOutput - The return type for the aiProjectTaskBreakdown function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProjectTaskBreakdownInputSchema = z.object({
  projectGoal: z
    .string()
    .describe('A concise statement of the overall project goal.'),
  projectDescription: z
    .string()
    .describe('A detailed description of the project, including its scope and key features.'),
  requiredRoles: z
    .array(z.string())
    .describe('A list of roles required for the project (e.g., "frontend developer", "backend developer", "designer").'),
  durationWeeks: z
    .number()
    .int()
    .positive()
    .describe('The desired total duration for the project in weeks.'),
});
export type AiProjectTaskBreakdownInput = z.infer<
  typeof AiProjectTaskBreakdownInputSchema
>;

const AiProjectTaskBreakdownOutputSchema = z.object({
  projectPlan: z.object({
    milestones: z
      .array(
        z.object({
          name: z.string().describe('Name of the milestone.'),
          description: z.string().describe('Description of what the milestone entails.'),
          targetWeek: z
            .number()
            .int()
            .positive()
            .describe('The target week number by which this milestone should be completed.'),
        })
      )
      .describe('A list of key milestones for the project.'),
    tasks: z
      .array(
        z.object({
          name: z.string().describe('Name of the task.'),
          description: z.string().describe('Detailed description of the task.'),
          estimatedWeeks: z
            .number()
            .positive()
            .describe('Estimated duration for the task in weeks.'),
          assignedRole: z
            .string()
            .describe('The role primarily responsible for this task (e.g., "frontend developer").'),
          subTasks: z
            .array(z.string())
            .describe('A list of smaller, actionable sub-tasks.'),
        })
      )
      .describe('A list of detailed tasks required to achieve the project goals.'),
  }),
});
export type AiProjectTaskBreakdownOutput = z.infer<
  typeof AiProjectTaskBreakdownOutputSchema
>;

export async function aiProjectTaskBreakdown(
  input: AiProjectTaskBreakdownInput
): Promise<AiProjectTaskBreakdownOutput> {
  return aiProjectTaskBreakdownFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProjectTaskBreakdownPrompt',
  input: { schema: AiProjectTaskBreakdownInputSchema },
  output: { schema: AiProjectTaskBreakdownOutputSchema },
  prompt: `You are an AI Project Assistant specializing in breaking down student projects into actionable plans.

Given the following project details, generate a comprehensive project plan including a list of key milestones and detailed tasks with sub-tasks, estimated timelines, and assigned roles. The total project duration should be approximately {{{durationWeeks}}} weeks.

Project Goal: {{{projectGoal}}}
Project Description: {{{projectDescription}}}
Required Roles: {{#each requiredRoles}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Focus on creating a realistic and actionable plan. Each task should have a clear name, description, estimated duration in weeks, an assigned role from the 'Required Roles' list, and a list of specific sub-tasks. Milestones should have a name, description, and a target week.`, 
});

const aiProjectTaskBreakdownFlow = ai.defineFlow(
  {
    name: 'aiProjectTaskBreakdownFlow',
    inputSchema: AiProjectTaskBreakdownInputSchema,
    outputSchema: AiProjectTaskBreakdownOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
