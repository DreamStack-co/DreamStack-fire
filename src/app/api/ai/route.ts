import { NextResponse } from 'next/server';
import { aiGeneralChat } from '@/ai/flows/ai-general-chat-flow';

/**
 * API Route Handler for /api/ai
 * Supports adaptive persona-based AI requests.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, skillLevel, role } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'A valid "prompt" string is required.' },
        { status: 400 }
      );
    }

    // Call the adaptive flow which handles role detection internally
    const result = await aiGeneralChat({ 
      prompt, 
      userRole: role || 'unknown',
      userSkillLevel: skillLevel || 'intermediate' 
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
