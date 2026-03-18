
'use client';

/**
 * @fileOverview Elite Automation Protocol Service for DreamStack.
 * Manages the Trigger-Action ledger and execution signals.
 */

import { Firestore, collection, doc, setDoc, deleteDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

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

  return setDoc(newDocRef, payload)
    .catch(async (error) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: newDocRef.path,
        operation: 'create',
        requestResourceData: payload,
      }));
      throw error;
    });
}

/**
 * Toggles the operational status of an automation node.
 */
export async function toggleAutomation(db: Firestore, userId: string, automationId: string, status: boolean) {
  const automationRef = doc(db, 'users', userId, 'automations', automationId);
  return updateDoc(automationRef, { isActive: status })
    .catch(async (error) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: automationRef.path,
        operation: 'update',
        requestResourceData: { isActive: status },
      }));
      throw error;
    });
}

/**
 * Terminates an automation workflow.
 */
export async function deleteAutomation(db: Firestore, userId: string, automationId: string) {
  const automationRef = doc(db, 'users', userId, 'automations', automationId);
  return deleteDoc(automationRef)
    .catch(async (error) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: automationRef.path,
        operation: 'delete',
      }));
      throw error;
    });
}
