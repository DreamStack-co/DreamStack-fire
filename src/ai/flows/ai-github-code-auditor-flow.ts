'use server';
/**
 * @fileOverview The AI GitHub Code Auditor flow for elite builders.
 * Analyzes repository signals and provides tactical improvement suggestions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_CORE_SYSTEM_PROMPT } from '@/ai/constants';

const AiGithubCodeAuditorInputSchema = z.object({
  repoUrl: z.string().describe('The URL of the GitHub repository to analyze.'),
  primaryLanguage: z.string().optional().describe('The primary language of the project (e.g., TypeScript, Python).'),
  focusArea: z.enum(['security', 'performance', 'architecture', 'all']).default('all'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate'),
});
export type AiGithubCodeAuditorInput = z.infer<typeof AiGithubCodeAuditorInputSchema>;

const AiGithubCodeAuditorOutputSchema = z.object({
  auditReport: z.object({
    qualityScore: z.number().min(0).max(100).describe('Overall code quality score out of 100.'),
    summary: z.string().describe('A high-level overview of the repository status.'),
    strengths: z.array(z.string()).describe('Key positive aspects of the codebase.'),
    weaknesses: z.array(z.string()).describe('Areas requiring immediate attention.'),
  }),
  tacticalImprovements: z.array(z.object({
    category: z.string(),
    suggestion: z.string(),
    impact: z.enum(['high', 'medium', 'low']),
    effort: z.enum(['high', 'medium', 'low']),
  })).describe('Actionable improvement suggestions.'),
  securityPosture: z.string().describe('Assessment of the project\'s security protocols.'),
});
export type AiGithubCodeAuditorOutput = z.infer<typeof AiGithubCodeAuditorOutputSchema>;

export async function aiGithubCodeAuditor(input: AiGithubCodeAuditorInput): Promise<AiGithubCodeAuditorOutput> {
  return aiGithubCodeAuditorFlow(input);
}

const auditorPrompt = ai.definePrompt({
  name: 'aiGithubCodeAuditorPrompt',
  input: { schema: AiGithubCodeAuditorInputSchema },
  output: { schema: AiGithubCodeAuditorOutputSchema },
  system: DREAMSTACK_AI_CORE_SYSTEM_PROMPT + "\n\nYou are the DreamStack Neural Code Auditor, an elite systems architect specialized in deep codebase analysis.",
  prompt: `Repository Signal: {{{repoUrl}}}
Primary Language: {{{primaryLanguage}}}
Focus Area: {{{focusArea}}}
Builder Skill Context: {{{userSkillLevel}}}

INSTRUCTIONS:
1. Conduct a virtual audit of the repository based on common architectural patterns for the specified language.
2. Provide a Quality Score based on industry standards (Solid principles, DRY, security best practices).
3. Identify 3 high-impact tactical improvements.
4. Assess the security posture (e.g., dependency management, secret exposure risk).
5. Maintain a professional, ambitious, and highly analytical tone.

Format the output clearly for an elite command interface.`,
});

const aiGithubCodeAuditorFlow = ai.defineFlow(
  {
    name: 'aiGithubCodeAuditorFlow',
    inputSchema: AiGithubCodeAuditorInputSchema,
    outputSchema: AiGithubCodeAuditorOutputSchema,
  },
  async (input) => {
    const { output } = await auditorPrompt(input);
    return output!;
  }
);
