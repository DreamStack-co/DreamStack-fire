
'use client';

/**
 * @fileOverview Forge OS Workspace Management Service.
 * Handles modular feature toggles, layout reordering, and dynamic UI customization.
 */

import { Firestore, doc, setDoc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';

export type AppModule = 'academy' | 'forge' | 'signals' | 'auditor' | 'marketplace';

export interface DashboardWidgetConfig {
  id: string;
  size: 'sm' | 'md' | 'lg';
  enabled: boolean;
}

export interface WorkspaceConfig {
  id?: string;
  ownerId: string;
  name: string;
  slug: string;
  theme: {
    primaryColor: string; // HSL format e.g. "250 76% 55%"
    logoUrl?: string;
    borderRadius?: string;
    mode?: 'dark' | 'light';
  };
  enabledModules: AppModule[];
  layoutConfig: {
    order: string[]; // ['missions', 'academy', 'analytics', 'signals']
    widgets: DashboardWidgetConfig[];
  };
}

export const DEFAULT_WIDGETS: DashboardWidgetConfig[] = [
  { id: 'ai-advisor', size: 'md', enabled: true },
  { id: 'reputation', size: 'sm', enabled: true },
  { id: 'notes', size: 'md', enabled: true },
  { id: 'activity', size: 'md', enabled: true },
];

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
      borderRadius: "2rem",
      mode: 'dark'
    },
    enabledModules: ['academy', 'forge', 'signals'], // Default starter pack
    layoutConfig: {
      order: ['missions', 'academy', 'signals'],
      widgets: DEFAULT_WIDGETS
    }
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
  const updates: any = {};
  Object.entries(theme).forEach(([key, value]) => {
    updates[`theme.${key}`] = value;
  });
  await updateDoc(workspaceRef, updates);
}

/**
 * Updates the order of dashboard sections.
 */
export async function updateLayoutOrder(db: Firestore, workspaceId: string, newOrder: string[]) {
  const workspaceRef = doc(db, 'workspaces', workspaceId);
  await updateDoc(workspaceRef, { 'layoutConfig.order': newOrder });
}

/**
 * Updates a specific widget configuration (size, enabled status).
 */
export async function updateWidgetConfig(db: Firestore, workspaceId: string, widgetId: string, updates: Partial<Omit<DashboardWidgetConfig, 'id'>>) {
  const workspaceRef = doc(db, 'workspaces', workspaceId);
  const snap = await getDoc(workspaceRef);
  if (!snap.exists()) return;

  const data = snap.data() as WorkspaceConfig;
  const widgets = [...(data.layoutConfig?.widgets || DEFAULT_WIDGETS)];
  const index = widgets.findIndex(w => w.id === widgetId);

  if (index !== -1) {
    widgets[index] = { ...widgets[index], ...updates };
  } else {
    // If not found, add it
    widgets.push({ id: widgetId, size: 'sm', enabled: true, ...updates });
  }

  await updateDoc(workspaceRef, { 'layoutConfig.widgets': widgets });
}

/**
 * Toggles a dashboard widget.
 */
export async function toggleWidget(db: Firestore, workspaceId: string, widgetId: string, enabled: boolean) {
  return updateWidgetConfig(db, workspaceId, widgetId, { enabled });
}
