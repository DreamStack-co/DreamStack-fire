
'use client';

/**
 * @fileOverview Elite Automation Protocol Service for DreamStack.
 * Manages the Trigger-Action ledger and execution signals.
 */

import { Firestore, collection, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';

export type TriggerType = 'task_completed' | 'project_launched' | 'skill_verified';
export type ActionType = 'discord_notify' | 'whatsapp_signal' | 'social_broadcast';

export interface AutomationTrigger {
  type: TriggerType;
  config?: any;
}

export interface AutomationAction {
  type: ActionType;
  config?: any;
}

export interface AutomationWorkflow {
  id?: string;
  name: string;
  trigger: AutomationTrigger;
  action: AutomationAction;
  isActive: boolean;
  createdAt?: any;
}

/**
 * Mints a new automation workflow on the user's private ledger.
 */
export async function createAutomation(db: Firestore, userId: string, workflow: Omit<AutomationWorkflow, 'id'>) {
  const automationsRef = collection(db, 'users', userId, 'automations');
  const newDocRef = doc(automationsRef);
  
  const payload = {
    ...workflow,
    createdAt: serverTimestamp()
  };

  try {
    await setDoc(newDocRef, payload);
    return { success: true, id: newDocRef.id };
  } catch (error) {
    console.error("[Automation Engine] Failed to mint workflow:", error);
    throw error;
  }
}

/**
 * Toggles the operational status of an automation node.
 */
export async function toggleAutomation(db: Firestore, userId: string, automationId: string, status: boolean) {
  const automationRef = doc(db, 'users', userId, 'automations', automationId);
  try {
    await setDoc(automationRef, { isActive: status }, { merge: true });
    return { success: true };
  } catch (error) {
    console.error("[Automation Engine] Status toggle failed:", error);
    throw error;
  }
}

/**
 * Terminates an automation workflow.
 */
export async function deleteAutomation(db: Firestore, userId: string, automationId: string) {
  const automationRef = doc(db, 'users', userId, 'automations', automationId);
  try {
    await deleteDoc(automationRef);
    return { success: true };
  } catch (error) {
    console.error("[Automation Engine] Termination failed:", error);
    throw error;
  }
}
