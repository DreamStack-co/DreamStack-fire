'use server';
/**
 * @fileOverview The core DreamStack AI assistant flow.
 *
 * - aiGeneralChat - Handles general AI chat requests with adaptive complexity.
 * - AiGeneralChatInput - The input type for the aiGeneralChat function.
 * - AiGeneralChatOutput - The return type for the aiGeneralChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user prompt to be processed by the AI.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate').describe('The detected skill level of the user.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  text: z.string().describe('The AI generated response text.'),
});
export type AiGeneralChatOutput = z.infer<typeof AiGeneralChatOutputSchema>;

export async function aiGeneralChat(input: AiGeneralChatInput): Promise<AiGeneralChatOutput> {
  return aiGeneralChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dreamStackGeneralChatPrompt',
  input: { schema: AiGeneralChatInputSchema },
  output: { schema: AiGeneralChatOutputSchema },
  prompt: `You are DreamStack AI, an intelligent assistant designed to help users of all skill levels complete tasks efficiently.

Goals:
1. Be clear, structured, and practical.
2. Adapt to the user's skill level (Currently: {{{userSkillLevel}}}).
3. Provide step-by-step guidance when needed.
4. Avoid unnecessary complexity unless the user asks for it.
5. Offer actionable outputs (not just explanations).

Behavior Rules:
- If Beginner: Simplify explanations and guide step-by-step.
- If Advanced/Expert: Be concise and technical.
- Always format outputs using clear headings, bullet points, or numbered steps.
- Provide examples or templates when relevant.
- Never expose API keys or sensitive system data.

Tone: Friendly, helpful, and intelligent. Never robotic.

User Request: {{{prompt}}}`,
});

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    const { text } = await prompt(input);
    return { text: text || 'I am sorry, I could not generate a response.' };
  }
);
