import { NextResponse } from 'next/server';
import { aiGeneralChat } from '@/ai/flows/ai-general-chat-flow';
import { initializeFirebase } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';

/**
 * API Route Handler for /api/ai
 * Supports adaptive persona-based AI requests with full profile context.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, userId } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'A valid "prompt" string is required.' },
        { status: 400 }
      );
    }

    let userContext: any = {
      userRole: 'unknown',
      userSkillLevel: 'intermediate',
      userBio: '',
      userSkills: [],
      enabledModules: []
    };

    // If userId is provided, fetch tactical context from Firestore
    if (userId) {
      const { firestore } = initializeFirebase();
      
      const [userSnap, profileSnap] = await Promise.all([
        getDoc(doc(firestore, 'users', userId)),
        getDoc(doc(firestore, 'profiles', userId))
      ]);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        userContext.userRole = userData.role === 'mentor' ? 'teacher' : (userData.userType === 'institution' ? 'org' : (userData.userType === 'student' ? 'student' : 'solo'));
        
        // Fetch workspace for enabled modules
        if (userData.workspaceId) {
          const workspaceSnap = await getDoc(doc(firestore, 'workspaces', userData.workspaceId));
          if (workspaceSnap.exists()) {
            userContext.enabledModules = workspaceSnap.data().enabledModules || [];
          }
        }
      }

      if (profileSnap.exists()) {
        const profileData = profileSnap.data();
        userContext.userBio = profileData.bio || '';
        userContext.userSkills = profileData.skills || [];
      }
    }

    // Call the adaptive flow with full tactical context
    const result = await aiGeneralChat({ 
      prompt, 
      ...userContext
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[Neural AI Route] Error:", error);
    return NextResponse.json(
      { error: error.message || 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
