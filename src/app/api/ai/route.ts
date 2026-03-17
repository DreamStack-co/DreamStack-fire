import { NextResponse } from 'next/server';
import { aiGeneralChat } from '@/ai/flows/ai-general-chat-flow';

/**
 * API Route Handler for /api/ai
 * Supports POST requests with a JSON body containing a "prompt" field.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'A valid "prompt" string is required in the request body.' },
        { status: 400 }
      );
    }

    const result = await aiGeneralChat({ prompt });
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
