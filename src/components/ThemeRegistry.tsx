
"use client";

import { useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

/**
 * @fileOverview Neural Theme Registry.
 * Injects user-defined workspace branding (colors, radius) globally into the DOM.
 */
export function ThemeRegistry() {
  const { user } = useUser();
  const { firestore } = useFirestore();

  // Fetch base user data to find workspaceId
  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  // Fetch workspace config for theme settings
  const workspaceRef = useMemoFirebase(() => {
    if (!firestore || !userData?.workspaceId) return null;
    return doc(firestore, 'workspaces', userData.workspaceId);
  }, [firestore, userData]);
  const { data: workspace } = useDoc(workspaceRef);

  useEffect(() => {
    if (workspace?.theme) {
      const root = document.documentElement;
      const { primaryColor, borderRadius } = workspace.theme;

      // Inject primary HSL node
      if (primaryColor) {
        root.style.setProperty('--primary', primaryColor);
      }

      // Inject structural hardness (radius)
      if (borderRadius) {
        root.style.setProperty('--radius', borderRadius);
      }
    }
  }, [workspace]);

  return null; // Invisible registry component
}
