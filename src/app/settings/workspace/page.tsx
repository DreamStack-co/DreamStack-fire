
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, Palette, Layout, Box, Check, Sparkles, 
  Settings2, Loader2, Globe, ShieldCheck, Zap, Rocket,
  BookOpen, Share2, Search, CodeXml, MessageCircle,
  ArrowUp, ArrowDown, GripVertical
} from "lucide-react";
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { updateWorkspaceTheme, toggleWorkspaceModule, updateLayoutOrder, toggleWidget, type AppModule } from '@/lib/workspace-service';
import { toast } from '@/hooks/use-toast';

export default function WorkspaceCustomizer() {
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  // Get user's workspace context
  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  const workspaceRef = useMemoFirebase(() => {
    if (!firestore || !userData?.workspaceId) return null;
    return doc(firestore, 'workspaces', userData.workspaceId);
  }, [firestore, userData]);
  const { data: workspace, isLoading } = useDoc(workspaceRef);

  const modules = [
    { id: 'academy', name: 'Academy Lab', desc: 'AI-driven skill verification & XP ledger.', icon: BookOpen },
    { id: 'forge', name: 'Venture Forge', desc: 'High-stakes mission workspace & advisors.', icon: Zap },
    { id: 'signals', name: 'Neural Signals', desc: 'Discord, WhatsApp & Social automation.', icon: Share2 },
    { id: 'auditor', name: 'Code Intelligence', desc: 'GitHub repo auditing & security reviews.', icon: CodeXml },
    { id: 'marketplace', name: 'Venture Market', desc: 'Discover and join elite squads.', icon: Search },
  ];

  const widgets = [
    { id: 'ai-advisor', name: 'Neural Advisor', desc: 'Real-time strategic advice on your dashboard.', icon: BrainCircuit },
    { id: 'task-pulse', name: 'Mission Pulse', desc: 'Dynamic task progress and timeline status.', icon: Activity },
    { id: 'network-stats', name: 'Network Analytics', desc: 'Deep metrics on signal strength and impact.', icon: BarChart3 },
  ];

  const handleToggleModule = async (moduleId: AppModule, enabled: boolean) => {
    if (!firestore || !workspace?.id) return;
    setIsUpdating(moduleId);
    try {
      await toggleWorkspaceModule(firestore, workspace.id, moduleId, enabled);
      toast({ title: enabled ? "Module Synchronized" : "Module Offline", description: `${moduleId.toUpperCase()} node updated.` });
    } finally {
      setIsUpdating(null);
    }
  };

  const handleToggleWidget = async (widgetId: string, enabled: boolean) => {
    if (!firestore || !workspace?.id) return;
    setIsUpdating(widgetId);
    try {
      await toggleWidget(firestore, workspace.id, widgetId, enabled);
      toast({ title: enabled ? "Widget Active" : "Widget Suspended", description: `${widgetId.toUpperCase()} has been updated.` });
    } finally {
      setIsUpdating(null);
    }
  };

  const handleMoveSection = async (index: number, direction: 'up' | 'down') => {
    if (!firestore || !workspace?.id || !workspace.layoutConfig?.order) return;
    const newOrder = [...workspace.layoutConfig.order];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (newIndex < 0 || newIndex >= newOrder.length) return;
    
    [newOrder[index], newOrder[newIndex]] = [newOrder[newIndex], newOrder[index]];
    await updateLayoutOrder(firestore, workspace.id, newOrder);
    toast({ title: "Layout Reconfigured", description: "Dashboard section priority has been updated." });
  };

  const handleUpdateColor = async (color: string) => {
    if (!firestore || !workspace?.id) return;
    try {
      await updateWorkspaceTheme(firestore, workspace.id, { primaryColor: color });
      toast({ title: "Visual Identity Minted", description: "Workspace branding has been synchronized." });
    } catch (e) {
      toast({ variant: "destructive", title: "Update Failed" });
    }
  };

  if (isLoading || !workspace) {
    return <div className="h-screen flex items-center justify-center bg-background"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>;
  }

  const layoutOrder = workspace.layoutConfig?.order || ['missions', 'academy', 'signals'];

  return (
    <div className="min-h-screen bg-[#020202]">
      {/* ELITE HEADER */}
      <header className="h-24 border-b border-white/[0.05] bg-black/40 backdrop-blur-3xl px-10 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
           <Link href="/dashboard" className="p-3 hover:bg-white/[0.05] rounded-full transition-all text-muted-foreground hover:text-white border border-transparent hover:border-white/10 group">
             <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
           </Link>
           <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tighter text-white/95 flex items-center gap-4">
               Workspace Architect
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">Forge OS v3.5.0 - Architect Pro</p>
           </div>
        </div>
        <div className="flex items-center gap-4">
           <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="h-3 w-3 mr-2" /> System Architect Mode
           </Badge>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-20 px-8 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* LEFT: VISUAL IDENTITY & WIDGETS */}
        <div className="lg:col-span-1 space-y-16">
           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-widest">
                 <Palette className="h-5 w-5 text-primary" /> Visual Identity
              </h3>
              <Card className="glass-card border-none rounded-[3rem] p-10 space-y-10">
                 <div className="space-y-6">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Primary Accent Node</Label>
                    <div className="flex flex-wrap gap-4">
                       {[
                         { name: 'Elite Violet', color: '250 76% 55%' },
                         { name: 'Neural Emerald', color: '160 84% 39%' },
                         { name: 'Command Amber', color: '38 92% 50%' },
                         { name: 'Deep Crimson', color: '0 72% 51%' },
                         { name: 'Solar Sky', color: '199 89% 48%' }
                       ].map((c) => (
                         <button
                           key={c.color}
                           onClick={() => handleUpdateColor(c.color)}
                           className={`h-14 w-14 rounded-2xl border-4 transition-all hover:scale-110 shadow-xl ${workspace.theme.primaryColor === c.color ? 'border-white' : 'border-transparent'}`}
                           style={{ backgroundColor: `hsl(${c.color})` }}
                           title={c.name}
                         />
                       ))}
                    </div>
                 </div>
                 <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Workspace Name</Label>
                    <Input defaultValue={workspace.name} className="h-14 rounded-xl bg-white/5 border-white/10 font-bold px-6" />
                 </div>
              </Card>
           </section>

           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-widest">
                 <Command className="h-5 w-5 text-primary" /> Active Widgets
              </h3>
              <div className="space-y-6">
                 {widgets.map((w) => (
                   <Card key={w.id} className="glass-card border-none rounded-3xl p-8 flex items-center justify-between group">
                      <div className="flex items-center gap-6">
                         <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                            <w.icon className="h-6 w-6" />
                         </div>
                         <div className="space-y-1">
                            <h4 className="font-black text-sm text-white/90">{w.name}</h4>
                            <p className="text-[10px] font-bold text-muted-foreground opacity-50">{w.desc}</p>
                         </div>
                      </div>
                      <Switch 
                        checked={workspace.layoutConfig?.widgets?.includes(w.id)} 
                        onCheckedChange={(val) => handleToggleWidget(w.id, val)}
                      />
                   </Card>
                 ))}
              </div>
           </section>
        </div>

        {/* RIGHT: LAYOUT & MODULE COMMAND */}
        <div className="lg:col-span-2 space-y-16">
           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-widest">
                 <Layout className="h-5 w-5 text-primary" /> Dashboard Architecture
              </h3>
              <div className="space-y-6">
                 {layoutOrder.map((section, index) => (
                   <Card key={section} className="glass-card border-none rounded-[2.5rem] p-10 flex items-center justify-between group animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-center gap-8">
                         <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center">
                            <GripVertical className="h-6 w-6 text-muted-foreground opacity-20" />
                         </div>
                         <div>
                            <h4 className="text-2xl font-black text-white/95 uppercase tracking-tighter">{section}</h4>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-40">Priority Node #{index + 1}</p>
                         </div>
                      </div>
                      <div className="flex gap-4">
                         <Button 
                           variant="ghost" 
                           size="icon" 
                           className="h-12 w-12 rounded-xl hover:bg-white/10" 
                           disabled={index === 0}
                           onClick={() => handleMoveSection(index, 'up')}
                         >
                            <ArrowUp className="h-5 w-5" />
                         </Button>
                         <Button 
                           variant="ghost" 
                           size="icon" 
                           className="h-12 w-12 rounded-xl hover:bg-white/10" 
                           disabled={index === layoutOrder.length - 1}
                           onClick={() => handleMoveSection(index, 'down')}
                         >
                            <ArrowDown className="h-5 w-5" />
                         </Button>
                      </div>
                   </Card>
                 ))}
              </div>
           </section>

           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-widest">
                 <Box className="h-5 w-5 text-primary" /> Feature Modules
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {modules.map((mod) => {
                   const isEnabled = workspace.enabledModules?.includes(mod.id as AppModule);
                   const isSyncing = isUpdating === mod.id;

                   return (
                     <Card key={mod.id} className={`glass-card border-none rounded-[3.5rem] p-10 flex flex-col justify-between group transition-all duration-700 ${!isEnabled ? 'opacity-40 grayscale' : 'hover:bg-white/[0.05]'}`}>
                        <div className="space-y-8">
                           <div className="flex justify-between items-start">
                              <div className={`h-16 w-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center transition-all ${isEnabled ? 'text-primary shadow-[0_0_30px_rgba(83,54,226,0.3)]' : 'text-muted-foreground'}`}>
                                 <mod.icon className="h-8 w-8" />
                              </div>
                              <Switch 
                                checked={isEnabled} 
                                onCheckedChange={(val) => handleToggleModule(mod.id as AppModule, val)}
                                disabled={isSyncing}
                              />
                           </div>
                           <div className="space-y-3">
                              <h4 className="text-2xl font-black text-white/95">{mod.name}</h4>
                              <p className="text-sm font-bold text-muted-foreground opacity-60 leading-relaxed">{mod.desc}</p>
                           </div>
                        </div>
                        <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                           <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                              {isSyncing ? 'Syncing Ledger...' : (isEnabled ? 'Operational' : 'Node Offline')}
                           </span>
                           {isEnabled && <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}
                        </div>
                     </Card>
                   );
                 })}
              </div>
           </section>
        </div>
      </main>
    </div>
  );
}
