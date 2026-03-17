'use server';
/**
 * @fileOverview The adaptive DreamStack AI assistant flow.
 * Detects user role and adapts behavior dynamically.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { DREAMSTACK_AI_CORE_SYSTEM_PROMPT } from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user\'s request or query.'),
  userSkillLevel: z.enum(['beginner', 'intermediate', 'expert']).optional().default('intermediate'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  detectedRole: z.string().describe('The persona role detected by the AI.'),
  text: z.string().describe('The adapted response following the detected persona\'s rules.'),
});
export type AiGeneralChatOutput = z.infer<typeof AiGeneralChatOutputSchema>;

export async function aiGeneralChat(input: AiGeneralChatInput): Promise<AiGeneralChatOutput> {
  return aiGeneralChatFlow(input);
}

const adaptivePrompt = ai.definePrompt({
  name: 'dreamStackAdaptivePrompt',
  input: { schema: AiGeneralChatInputSchema },
  output: { schema: AiGeneralChatOutputSchema },
  system: DREAMSTACK_AI_CORE_SYSTEM_PROMPT,
  prompt: `User Request: {{{prompt}}}
Skill Context: {{{userSkillLevel}}}

1. Detect if the user is a STUDENT, SOLO USER, TEACHER, or ORGANIZATION based on the context of the request.
2. Respond strictly using the behavior rules and output format defined for that detected persona in the system prompt.
3. Identify the detected role in the 'detectedRole' output field.`,
});

const aiGeneralChatFlow = ai.defineFlow(
  {
    name: 'aiGeneralChatFlow',
    inputSchema: AiGeneralChatInputSchema,
    outputSchema: AiGeneralChatOutputSchema,
  },
  async (input) => {
    const { output } = await adaptivePrompt(input);
    return output || { 
      detectedRole: 'UNKNOWN', 
      text: 'I apologize, but I was unable to process your request with a specific persona. How else can I help you today?' 
    };
  }
);
