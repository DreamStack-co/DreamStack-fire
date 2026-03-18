
'use client';

/**
 * @fileOverview DreamStack Module Registry.
 * The central ledger defining all operational nodes and tools available in the network.
 */

import { 
  BookOpen, Zap, Share2, CodeXml, Search, 
  FileUser, PenTool, BrainCircuit, Sparkles,
  MessageSquare, Layout, Activity
} from "lucide-react";
import { AppModule } from './workspace-service';

export interface ModuleDefinition {
  id: AppModule | string;
  name: string;
  description: string;
  icon: any;
  path: string;
  category: 'core' | 'tool' | 'utility';
  tier: 'basic' | 'pro' | 'elite';
}

export const SYSTEM_MODULES: ModuleDefinition[] = [
  {
    id: 'academy',
    name: 'Academy Lab',
    description: 'AI-driven skill verification and neural XP ledger.',
    icon: BookOpen,
    path: '/learn',
    category: 'core',
    tier: 'basic'
  },
  {
    id: 'forge',
    name: 'Venture Forge',
    description: 'High-stakes mission workspace and tactical AI advisors.',
    icon: Zap,
    path: '/dashboard',
    category: 'core',
    tier: 'pro'
  },
  {
    id: 'signals',
    name: 'Neural Signals',
    description: 'Autonomous Discord, WhatsApp and Social broadcasting.',
    icon: Share2,
    path: '/automations',
    category: 'core',
    tier: 'elite'
  },
  {
    id: 'auditor',
    name: 'Code Intelligence',
    description: 'GitHub repository auditing and architectural reviews.',
    icon: CodeXml,
    path: '/tools/code',
    category: 'tool',
    tier: 'pro'
  },
  {
    id: 'marketplace',
    name: 'Venture Market',
    description: 'Discover and join elite squads building high-impact products.',
    icon: Search,
    path: '/projects',
    category: 'core',
    tier: 'basic'
  },
  {
    id: 'resume',
    name: 'Resume Architect',
    description: 'AI-powered career ledger generation with verified proof integration.',
    icon: FileUser,
    path: '/tools/resume',
    category: 'tool',
    tier: 'basic'
  },
  {
    id: 'content',
    name: 'Content Forge',
    description: 'Generate marketing and strategic content for your ventures.',
    icon: PenTool,
    path: '/tools/content',
    category: 'tool',
    tier: 'pro'
  }
];

export function getEnabledModules(enabledIds: string[]): ModuleDefinition[] {
  return SYSTEM_MODULES.filter(m => enabledIds.includes(m.id as any));
}

export function getModulesByCategory(category: ModuleDefinition['category']): ModuleDefinition[] {
  return SYSTEM_MODULES.filter(m => m.category === category);
}
