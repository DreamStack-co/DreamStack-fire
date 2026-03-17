
'use server';
/**
 * @fileOverview This file implements Genkit flows for skill verification.
 * 1. generateSkillChallenge - Creates a dynamic challenge based on a skill.
 * 2. evaluateSkillSubmission - Audits user input against the challenge.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// --- Flow 1: Generate Challenge ---

const GenerateChallengeInputSchema = z.object({
  skill: z.string().describe('The skill to test (e.g., "React", "Python", "UX Design").'),
  difficulty: z.enum(['beginner', 'intermediate', 'expert']).default('intermediate'),
});
export type GenerateChallengeInput = z.infer<typeof GenerateChallengeInputSchema>;

const GenerateChallengeOutputSchema = z.object({
  challenge: z.object({
    question: z.string().describe('The prompt or question for the user.'),
    context: z.string().optional().describe('Code snippets or scenario details.'),
    requirements: z.array(z.string()).describe('List of points the user must address.'),
  }),
});
export type GenerateChallengeOutput = z.infer<typeof GenerateChallengeOutputSchema>;

export async function generateSkillChallenge(input: GenerateChallengeInput): Promise<GenerateChallengeOutput> {
  return generateSkillChallengeFlow(input);
}

const generateChallengePrompt = ai.definePrompt({
  name: 'generateChallengePrompt',
  input: { schema: GenerateChallengeInputSchema },
  output: { schema: GenerateChallengeOutputSchema },
  prompt: `You are an expert technical interviewer at DreamStack. 
Generate a mini-challenge to test a user's proficiency in {{{skill}}} at an {{{difficulty}}} level.

The challenge should be:
1. Concise (takes 5-10 minutes).
2. Practical (requires solving a specific problem or explaining a complex concept).
3. Measurable.

Provide a clear question, some context (like a broken code snippet or a project scenario), and a list of specific requirements.`,
});

const generateSkillChallengeFlow = ai.defineFlow(
  {
    name: 'generateSkillChallengeFlow',
    inputSchema: GenerateChallengeInputSchema,
    outputSchema: GenerateChallengeOutputSchema,
  },
  async (input) => {
    const { output } = await generateChallengePrompt(input);
    return output!;
  }
);

// --- Flow 2: Evaluate Submission ---

const EvaluateSubmissionInputSchema = z.object({
  skill: z.string(),
  challenge: z.string(),
  submission: z.string().describe('The user\'s answer or code submission.'),
});
export type EvaluateSubmissionInput = z.infer<typeof EvaluateSubmissionInputSchema>;

const EvaluateSubmissionOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the user passed the challenge.'),
  score: z.number().min(0).max(100).describe('Score out of 100.'),
  feedback: z.string().describe('Constructive feedback on the submission.'),
  level: z.string().describe('Suggested level (e.g., "Silver", "Gold", "Diamond").'),
});
export type EvaluateSubmissionOutput = z.infer<typeof EvaluateSubmissionOutputSchema>;

export async function evaluateSkillSubmission(input: EvaluateSubmissionInput): Promise<EvaluateSubmissionOutput> {
  return evaluateSkillSubmissionFlow(input);
}

const evaluateSubmissionPrompt = ai.definePrompt({
  name: 'evaluateSubmissionPrompt',
  input: { schema: EvaluateSubmissionInputSchema },
  output: { schema: EvaluateSubmissionOutputSchema },
  prompt: `You are an elite technical auditor. 
Evaluate the following submission for a {{{skill}}} skill challenge.

Challenge:
{{{challenge}}}

User Submission:
{{{submission}}}

Determine if the submission is correct, efficient, and meets all requirements. 
Provide a boolean status, a score from 0-100, and a detailed feedback note. 
If the score is >= 80, set isVerified to true.`,
});

const evaluateSkillSubmissionFlow = ai.defineFlow(
  {
    name: 'evaluateSkillSubmissionFlow',
    inputSchema: EvaluateSubmissionInputSchema,
    outputSchema: EvaluateSubmissionOutputSchema,
  },
  async (input) => {
    const { output } = await evaluateSubmissionPrompt(input);
    return output!;
  }
);
