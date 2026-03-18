
'use server';
/**
 * @fileOverview Neural Social Forge Content Generator.
 * Crafts platform-specific narratives for high-impact social broadcasting.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiSocialBroadcastInputSchema = z.object({
  projectTitle: z.string().describe('The title of the venture.'),
  projectDescription: z.string().describe('The core vision and scope.'),
  platform: z.enum(['twitter', 'linkedin', 'instagram']).describe('The target social platform.'),
  recentProgress: z.string().describe('Details of the latest accomplishments or milestones.'),
  tone: z.enum(['professional', 'visionary', 'technical', 'hype']).default('visionary'),
});
export type AiSocialBroadcastInput = z.infer<typeof AiSocialBroadcastInputSchema>;

const AiSocialBroadcastOutputSchema = z.object({
  content: z.string().describe('The generated post content body.'),
  suggestedHashtags: z.array(z.string()).describe('List of trending or relevant hashtags.'),
  visualPrompt: z.string().describe('A text prompt for an image generator relevant to the post.'),
});
export type AiSocialBroadcastOutput = z.infer<typeof AiSocialBroadcastOutputSchema>;

export async function aiSocialBroadcast(input: AiSocialBroadcastInput): Promise<AiSocialBroadcastOutput> {
  return aiSocialBroadcastFlow(input);
}

const socialPrompt = ai.definePrompt({
  name: 'aiSocialBroadcastPrompt',
  input: { schema: AiSocialBroadcastInputSchema },
  output: { schema: AiSocialBroadcastOutputSchema },
  prompt: `You are the DreamStack Neural Social Forge, an expert in high-stakes venture communication.
Your goal is to craft a high-impact social media post for the venture: "{{{projectTitle}}}".

Platform Context:
- Platform: {{{platform}}}
- Tone: {{{tone}}}
- Venture Description: {{{projectDescription}}}
- Recent Milestones: {{{recentProgress}}}

INSTRUCTIONS:
1. If Platform is 'twitter' (X): Be punchy, use short sentences, focus on a "thread-starter" or "burst" vibe. Maximum 280 characters.
2. If Platform is 'linkedin': Be professional, visionary, and focus on the business impact or leadership aspect. Use clear paragraphs.
3. If Platform is 'instagram': Focus on the "Behind the Scenes" or "Aesthetic Progress" angle. Use engaging language that would fit a caption under a high-fidelity visual.
4. Provide a "Visual Prompt" that describes an elite, futuristic image representing this post.
5. Suggest 3-5 high-impact hashtags.

Format the output clearly.`,
});

const aiSocialBroadcastFlow = ai.defineFlow(
  {
    name: 'aiSocialBroadcastFlow',
    inputSchema: AiSocialBroadcastInputSchema,
    outputSchema: AiSocialBroadcastOutputSchema,
  },
  async (input) => {
    const { output } = await socialPrompt(input);
    return output!;
  }
);
