
'use client';

/**
 * @fileOverview Forge OS Workspace Management Service.
 * Handles modular feature toggles and dynamic UI customization.
 */

import { Firestore, doc, setDoc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';

export type AppModule = 'academy' | 'forge' | 'signals' | 'auditor' | 'marketplace';

export interface WorkspaceConfig {
  id?: string;
  ownerId: string;
  name: string;
  slug: string;
  theme: {
    primaryColor: string; // HSL format e.g. "250 76% 55%"
    logoUrl?: string;
    borderRadius?: string;
  };
  enabledModules: AppModule[];
}

/**
 * Initializes a new customizable workspace for a builder.
 */
export async function initializeWorkspace(db: Firestore, userId: string, name: string) {
  const workspaceId = `ws_${userId.slice(0, 8)}`;
  const workspaceRef = doc(db, 'workspaces', workspaceId);
  
  const config: WorkspaceConfig = {
    ownerId: userId,
    name: name,
    slug: name.toLowerCase().replace(/\s+/g, '-'),
    theme: {
      primaryColor: "250 76% 55%", // Default Elite Violet
      borderRadius: "2rem"
    },
    enabledModules: ['academy', 'forge', 'signals'] // Default starter pack
  };

  await setDoc(workspaceRef, {
    ...config,
    createdAt: serverTimestamp()
  });

  // Link user to workspace
  await updateDoc(doc(db, 'users', userId), { workspaceId });

  return workspaceId;
}

/**
 * Toggles a modular feature within the workspace.
 */
export async function toggleWorkspaceModule(db: Firestore, workspaceId: string, module: AppModule, enabled: boolean) {
  const workspaceRef = doc(db, 'workspaces', workspaceId);
  const snap = await getDoc(workspaceRef);
  if (!snap.exists()) return;

  const data = snap.data() as WorkspaceConfig;
  let modules = [...(data.enabledModules || [])];

  if (enabled && !modules.includes(module)) {
    modules.push(module);
  } else if (!enabled) {
    modules = modules.filter(m => m !== module);
  }

  await updateDoc(workspaceRef, { enabledModules: modules });
}

/**
 * Updates the workspace visual identity (Shopify-style).
 */
export async function updateWorkspaceTheme(db: Firestore, workspaceId: string, theme: Partial<WorkspaceConfig['theme']>) {
  const workspaceRef = doc(db, 'workspaces', workspaceId);
  await updateDoc(workspaceRef, {
    [`theme.${Object.keys(theme)[0]}`]: Object.values(theme)[0]
  });
}
