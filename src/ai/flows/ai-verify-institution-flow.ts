
'use server';
/**
 * @fileOverview This file implements a Genkit flow for verifying official institution credentials.
 * It analyzes registration IDs and document URLs against government standards.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VerifyInstitutionInputSchema = z.object({
  officialName: z.string().describe('The legal name of the institution.'),
  registrationId: z.string().describe('The government-issued registration ID or license number.'),
  documentUrl: z.string().describe('URL to the digital copy of the registration document.'),
});
export type VerifyInstitutionInput = z.infer<typeof VerifyInstitutionInputSchema>;

const VerifyInstitutionOutputSchema = z.object({
  isVerified: z.boolean().describe('Whether the AI considers this institution legitimate.'),
  confidenceScore: z.number().min(0).max(1).describe('Confidence score of the verification.'),
  governmentStatus: z.string().describe('AI summary of the government standing found in the documents.'),
  verificationNote: z.string().describe('A detailed note for the institution owner.'),
});
export type VerifyInstitutionOutput = z.infer<typeof VerifyInstitutionOutputSchema>;

export async function aiVerifyInstitution(input: VerifyInstitutionInput): Promise<VerifyInstitutionOutput> {
  return aiVerifyInstitutionFlow(input);
}

const aiVerifyInstitutionPrompt = ai.definePrompt({
  name: 'aiVerifyInstitutionPrompt',
  input: { schema: VerifyInstitutionInputSchema },
  output: { schema: VerifyInstitutionOutputSchema },
  prompt: `You are an official verification officer for DreamStack, auditing educational institutions.
Analyze the following credentials to determine if the institution is a legitimate entity (University, College, or School).

Institution Name: {{{officialName}}}
Registration ID: {{{registrationId}}}
Document URL: {{{documentUrl}}}

Check the provided information for consistency with international or regional educational standards. Look for signs of official government certification. 
Provide a verification status, a confidence score, and a government standing summary.
`,
});

const aiVerifyInstitutionFlow = ai.defineFlow(
  {
    name: 'aiVerifyInstitutionFlow',
    inputSchema: VerifyInstitutionInputSchema,
    outputSchema: VerifyInstitutionOutputSchema,
  },
  async (input) => {
    const { output } = await aiVerifyInstitutionPrompt(input);
    return output!;
  }
);
