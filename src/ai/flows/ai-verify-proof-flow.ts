
'use server';
/**
 * @fileOverview This file implements a Genkit flow for verifying "Proof of Work".
 * It analyzes a URL (GitHub, portfolio, image) and a description to determine
 * if the work is legitimate and relevant to the user's claimed skills.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VerifyProofInputSchema = z.object({
  proofUrl: z.string().describe('The URL to the work proof (e.g., GitHub repo, image hosting).'),
  description: z.string().describe('User description of what this proof represents.'),
  claimedSkills: z.array(z.string()).describe('The skills the user claims this work demonstrates.'),
});
export type VerifyProofInput = z.infer<typeof VerifyProofInputSchema>;

const VerifyProofOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the AI considers this proof legitimate and relevant.'),
  confidenceScore: z.number().min(0).max(1).describe('Confidence score of the verification.'),
  verificationNote: z.string().describe('A brief explanation of the AI\'s determination.'),
  suggestedBadges: z.array(z.string()).describe('Skills that this proof successfully verifies.'),
});
export type VerifyProofOutput = z.infer<typeof VerifyProofOutputSchema>;

export async function aiVerifyProof(input: VerifyProofInput): Promise<VerifyProofOutput> {
  return aiVerifyProofFlow(input);
}

const aiVerifyProofPrompt = ai.definePrompt({
  name: 'aiVerifyProofPrompt',
  input: { schema: VerifyProofInputSchema },
  output: { schema: VerifyProofOutputSchema },
  prompt: `You are a technical recruiter and expert reviewer for DreamStack.
Your goal is to verify "Proof of Work" submitted by students.

Proof URL: {{{proofUrl}}}
Description: {{{description}}}
Claimed Skills: {{#each claimedSkills}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}

Analyze the description and the URL (infer content based on common patterns if you can't access live data, or assume the description is accurate but look for inconsistencies).
Determine if this work accurately represents the claimed skills. For example, a GitHub repo should have code relevant to "React" if that's the skill. A photography link should describe visual composition.

Output a verification status, a confidence score, a note explaining your reasoning, and which skills are confirmed.
`,
});

const aiVerifyProofFlow = ai.defineFlow(
  {
    name: 'aiVerifyProofFlow',
    inputSchema: VerifyProofInputSchema,
    outputSchema: VerifyProofOutputSchema,
  },
  async (input) => {
    const { output } = await aiVerifyProofPrompt(input);
    return output!;
  }
);
