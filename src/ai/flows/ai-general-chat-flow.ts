'use server';
/**
 * @fileOverview The adaptive DreamStack AI assistant flow.
 * Detects user role and adapts behavior dynamically.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { 
  DREAMSTACK_AI_CORE_SYSTEM_PROMPT,
  STUDENT_PROMPT,
  SOLO_PROMPT,
  TEACHER_PROMPT,
  ORG_PROMPT
} from '@/ai/constants';

const AiGeneralChatInputSchema = z.object({
  prompt: z.string().describe('The user\'s request or query.'),
  userRole: z.enum(['student', 'solo', 'teacher', 'org', 'unknown']).optional().default('unknown'),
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
  prompt: `User Context:
Role Preference: {{{userRole}}}
Skill Context: {{{userSkillLevel}}}

User Request: {{{prompt}}}

INSTRUCTIONS:
1. If Role Preference is not 'unknown', strictly follow the rules for that role:
   - student: ${STUDENT_PROMPT}
   - solo: ${SOLO_PROMPT}
   - teacher: ${TEACHER_PROMPT}
   - org: ${ORG_PROMPT}
2. If Role Preference is 'unknown', detect the most appropriate role from the request.
3. Respond strictly using the behavior rules and output format for the final selected role.
4. Identify the final role in the 'detectedRole' output field.`,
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
