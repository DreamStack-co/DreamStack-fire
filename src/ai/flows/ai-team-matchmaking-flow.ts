'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-powered team matchmaking.
 * It takes a project description and a list of available student profiles,
 * and suggests highly compatible students for the project.
 *
 * - aiTeamMatchmaking - A function that handles the AI team matchmaking process.
 * - AITeamMatchmakingInput - The input type for the aiTeamMatchmaking function.
 * - AITeamMatchmakingOutput - The return type for the aiTeamMatchmaking function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudentProfileSchema = z.object({
  id: z.string().describe('Unique identifier for the student.'),
  name: z.string().describe('The name of the student.'),
  skills: z.array(z.string()).describe('A list of skills the student possesses.'),
  availability: z
    .string()
    .describe('The student\u0027s availability (e.g., \u002720 hours/week\u0027, \u0027Flexible\u0027, \u0027Weekends\u0027).'),
  learningGoals: z.string().optional().describe('The student\u0027s learning goals.'),
});

const AITeamMatchmakingInputSchema = z.object({
  projectDescription: z.string().describe('A detailed description of the project.'),
  requiredSkills: z.array(z.string()).optional().describe('An optional list of skills explicitly stated as required by the project poster.'),
  availableStudents: z
    .array(StudentProfileSchema)
    .describe('A list of available student profiles to consider for matching.'),
});
export type AITeamMatchmakingInput = z.infer<typeof AITeamMatchmakingInputSchema>;

const MatchedStudentSchema = z.object({
  studentId: z.string().describe('The ID of the matched student.'),
  name: z.string().describe('The name of the matched student.'),
  matchedSkills: z
    .array(z.string())
    .describe('Skills from the student\u0027s profile that match the project\u0027s needs.'),
  compatibilityReason: z.string().describe('A brief explanation of why this student is a good match.'),
  availabilityMatch: z
    .string()
    .describe('How well the student\u0027s availability aligns with the project\u0027s needs.'),
});

const AITeamMatchmakingOutputSchema = z.object({
  matchedStudents: z
    .array(MatchedStudentSchema)
    .describe('A list of students suggested as highly compatible with the project.'),
});
export type AITeamMatchmakingOutput = z.infer<typeof AITeamMatchmakingOutputSchema>;

export async function aiTeamMatchmaking(
  input: AITeamMatchmakingInput
): Promise<AITeamMatchmakingOutput> {
  return aiTeamMatchmakingFlow(input);
}

const aiTeamMatchmakingPrompt = ai.definePrompt({
  name: 'aiTeamMatchmakingPrompt',
  input: { schema: AITeamMatchmakingInputSchema },
  output: { schema: AITeamMatchmakingOutputSchema },
  prompt: `You are an AI assistant for DreamStack, designed to help students form teams for their dream projects.
Your task is to analyze a given project description and a list of available student profiles to suggest the most compatible team members.

Project Description:
{{{projectDescription}}}

{{#if requiredSkills}}
Explicitly Required Skills:
{{#each requiredSkills}}
- {{this}}
{{/each}}
{{/if}}

Available Student Profiles:
{{#each availableStudents}}
---
Student ID: {{this.id}}
Name: {{this.name}}
Skills: {{#each this.skills}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
Availability: {{this.availability}}
Learning Goals: {{this.learningGoals}}
---
{{/each}}

Based on the project description and the available student profiles, suggest a list of students who are highly compatible with the project's needs. For each suggested student, provide their ID, name, specific skills that match the project, a brief reason for their compatibility, and how their availability aligns. Only include students who are a strong match and fulfill the project's requirements, either explicitly stated or implicitly derived from the description.
`,
});

const aiTeamMatchmakingFlow = ai.defineFlow(
  {
    name: 'aiTeamMatchmakingFlow',
    inputSchema: AITeamMatchmakingInputSchema,
    outputSchema: AITeamMatchmakingOutputSchema,
  },
  async (input) => {
    const { output } = await aiTeamMatchmakingPrompt(input);
    return output!;
  }
);
