import { NextResponse } from 'next/server';
import { aiGeneralChat } from '@/ai/flows/ai-general-chat-flow';

/**
 * API Route Handler for /api/ai
 * 
 * Replaces the Express.js implementation with a Next.js App Router handler.
 * Supports POST requests with:
 * {
 *   "prompt": "Your message here",
 *   "provider": "google" | "openai"
 * }
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, provider } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'A valid "prompt" string is required.' },
        { status: 400 }
      );
    }

    // Call the Genkit flow which abstracts the provider logic
    const result = await aiGeneralChat({ 
      prompt, 
      provider: provider || 'google' 
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
