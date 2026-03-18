
'use server';
/**
 * @fileOverview Mobile Neural Signal Summary Generator.
 * Distills mission-critical venture data for WhatsApp consumption.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiWhatsappSummaryInputSchema = z.object({
  projectTitle: z.string().describe('The title of the venture.'),
  status: z.string().describe('Current status of the mission.'),
  progress: z.number().describe('Venture completion percentage.'),
  activeTasks: z.array(z.string()).describe('List of tasks currently in progress.'),
  strategicAdvice: z.string().optional().describe('High-level AI advisor notes.'),
});
export type AiWhatsappSummaryInput = z.infer<typeof AiWhatsappSummaryInputSchema>;

const AiWhatsappSummaryOutputSchema = z.object({
  message: z.string().describe('The formatted WhatsApp signal burst.'),
});
export type AiWhatsappSummaryOutput = z.infer<typeof AiWhatsappSummaryOutputSchema>;

export async function aiWhatsappSummary(input: AiWhatsappSummaryInput): Promise<AiWhatsappSummaryOutput> {
  return aiWhatsappSummaryFlow(input);
}

const summaryPrompt = ai.definePrompt({
  name: 'aiWhatsappSummaryPrompt',
  input: { schema: AiWhatsappSummaryInputSchema },
  output: { schema: AiWhatsappSummaryOutputSchema },
  prompt: `You are the DreamStack Neural Mobile Dispatcher.
Your goal is to format a high-impact WhatsApp notification for an elite builder.

Venture: {{{projectTitle}}}
Status: {{{status}}} [{{{progress}}}%]

Current Mission Objectives:
{{#each activeTasks}}
- {{this}}
{{/each}}

{{#if strategicAdvice}}
Strategic Audit:
{{{strategicAdvice}}}
{{/if}}

INSTRUCTIONS:
1. Use emojis sparingly but tactically (🚀, 🛡️, 🧠, ⚡).
2. Be concise. The message must fit on a mobile screen without scrolling much.
3. Focus on what needs to be done in the next 24 hours.
4. Maintain a professional, ambitious, and "Mission Critical" tone.
`,
});

const aiWhatsappSummaryFlow = ai.defineFlow(
  {
    name: 'aiWhatsappSummaryFlow',
    inputSchema: AiWhatsappSummaryInputSchema,
    outputSchema: AiWhatsappSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await summaryPrompt(input);
    return output!;
  }
);
