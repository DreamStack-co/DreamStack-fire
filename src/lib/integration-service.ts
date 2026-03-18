
'use client';

/**
 * @fileOverview Universal Integration Protocol Service for DreamStack.
 * Manages handshakes, state persistence, and configuration for third-party nodes.
 */

import { Firestore, collection, doc, setDoc, query, where, getDocs, serverTimestamp, deleteDoc } from 'firebase/firestore';

export type IntegrationProvider = 'discord' | 'github' | 'whatsapp' | 'slack' | 'linkedin' | 'twitter';

export interface IntegrationConfig {
  webhookUrl?: string;
  accessToken?: string;
  phoneNumber?: string;
  channelId?: string;
  [key: string]: any;
}

export interface UserIntegration {
  id?: string;
  provider: IntegrationProvider;
  status: 'connected' | 'disconnected' | 'error';
  config: IntegrationConfig;
  updatedAt: any;
}

/**
 * Connects or updates a third-party integration for a user.
 */
export async function syncIntegration(db: Firestore, userId: string, provider: IntegrationProvider, config: IntegrationConfig) {
  const integrationId = `${provider}_node`;
  const integrationRef = doc(db, 'users', userId, 'integrations', integrationId);

  const payload: UserIntegration = {
    provider,
    status: 'connected',
    config,
    updatedAt: serverTimestamp()
  };

  try {
    await setDoc(integrationRef, payload, { merge: true });
    console.log(`[Integration Hub] Node "${provider}" synchronized for user ${userId}.`);
    return { success: true, integrationId };
  } catch (error) {
    console.error(`[Integration Hub] Failed to sync node "${provider}":`, error);
    throw error;
  }
}

/**
 * Disconnects and removes an integration node.
 */
export async function disconnectIntegration(db: Firestore, userId: string, provider: IntegrationProvider) {
  const integrationId = `${provider}_node`;
  const integrationRef = doc(db, 'users', userId, 'integrations', integrationId);

  try {
    await deleteDoc(integrationRef);
    console.log(`[Integration Hub] Node "${provider}" terminated for user ${userId}.`);
    return { success: true };
  } catch (error) {
    console.error(`[Integration Hub] Termination failed for node "${provider}":`, error);
    throw error;
  }
}

/**
 * Fetches all active integration nodes for a user.
 */
export async function getActiveIntegrations(db: Firestore, userId: string): Promise<UserIntegration[]> {
  const integrationsRef = collection(db, 'users', userId, 'integrations');
  const snapshot = await getDocs(integrationsRef);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as UserIntegration));
}
