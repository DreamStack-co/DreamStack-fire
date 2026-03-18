'use server';
/**
 * @fileOverview The adaptive DreamStack AI assistant flow.
 * Detects user role and adapts behavior dynamically based on profile context.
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
  userBio: z.string().optional().describe('The user\'s professional bio for context.'),
  userSkills: z.array(z.string()).optional().describe('List of user skills.'),
  enabledModules: z.array(z.string()).optional().describe('List of modules currently active in the user\'s workspace.'),
});
export type AiGeneralChatInput = z.infer<typeof AiGeneralChatInputSchema>;

const AiGeneralChatOutputSchema = z.object({
  detectedRole: z.string().describe('The persona role detected by the AI.'),
  text: z.string().describe('The adapted response following the detected persona\'s rules.'),
  toolRecommendation: z.string().optional().describe('A suggested system module for the user.'),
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
  prompt: `
### USER CONTEXT:
Role Preference: {{{userRole}}}
Skill Context: {{{userSkillLevel}}}
Bio Signal: {{{userBio}}}
Expertise Ledger: {{#each userSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Active Network Nodes: {{#each enabledModules}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

### MISSION REQUEST:
{{{prompt}}}

### PROTOCOL INSTRUCTIONS:
1. Analyze the 'Bio Signal' and 'Expertise Ledger' to ground your response in the builder's reality.
2. If Role Preference is 'unknown', detect the most appropriate role (student, solo, teacher, org).
3. Strictly follow the behavior and formatting rules for that role.
4. If the request mentions a need that aligns with an 'Active Network Node', explain how to use it.
5. If the request mentions a need that aligns with a node the user DOES NOT have active, suggest they enable it in 'Forge OS'.
6. Identify the final role in 'detectedRole'.
7. Provide any specific module suggestions in 'toolRecommendation'.`,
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
