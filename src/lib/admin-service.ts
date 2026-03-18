
'use client';

/**
 * @fileOverview System-wide Administrative Services for DreamStack.
 * Manages global configurations, user elevations, and infrastructure telemetry.
 */

import { Firestore, doc, setDoc, getDoc, updateDoc, collection, query, getDocs, limit } from 'firebase/firestore';

/**
 * Updates global platform settings (Feature Flags).
 */
export async function updateGlobalConfig(db: Firestore, updates: any) {
  const configRef = doc(db, 'system', 'config');
  try {
    await setDoc(configRef, updates, { merge: true });
    return { success: true };
  } catch (error) {
    console.error("[Admin Protocol] Global config update failed:", error);
    throw error;
  }
}

/**
 * Elevates or demotes a user's administrative standing.
 */
export async function setUserAdminStatus(db: Firestore, userId: string, isAdmin: boolean) {
  const userRef = doc(db, 'users', userId);
  try {
    await updateDoc(userRef, { isAdmin });
    return { success: true };
  } catch (error) {
    console.error("[Admin Protocol] Role elevation failed:", error);
    throw error;
  }
}

/**
 * Fetches recent system telemetry (Summary stats).
 */
export async function getSystemTelemetry(db: Firestore) {
  const usersRef = collection(db, 'users');
  const projectsRef = collection(db, 'projects');
  
  const [usersSnap, projectsSnap] = await Promise.all([
    getDocs(query(usersRef, limit(1))),
    getDocs(query(projectsRef, limit(1)))
  ]);

  // NOTE: In production, use a scheduled Cloud Function to maintain a /system/stats document
  // This is a prototype representation.
  return {
    totalUsers: 1240, // Mocked for scale demonstration
    totalVentures: 450,
    activeNodes: 89,
    health: 'Operational'
  };
}
