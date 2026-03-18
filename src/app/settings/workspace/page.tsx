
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
  ArrowUp, ArrowDown, GripVertical, BrainCircuit, Activity, BarChart3,
  Maximize2, Minimize2, Eye, EyeOff, Boxes, Layers
} from "lucide-react";
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { updateWorkspaceTheme, toggleWorkspaceModule, updateLayoutOrder, updateWidgetConfig, type AppModule, DEFAULT_WIDGETS } from '@/lib/workspace-service';
import { SYSTEM_MODULES } from '@/lib/module-registry';
import { toast } from '@/hooks/use-toast';

export default function WorkspaceBuilder() {
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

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

  const coreModules = SYSTEM_MODULES.filter(m => m.category === 'core');
  
  const availableWidgets = [
    { id: 'ai-advisor', name: 'Neural Advisor', desc: 'Real-time strategic advice on your dashboard.', icon: BrainCircuit },
    { id: 'notes', name: 'Neural Notepad', desc: 'Persistent mission-critical scratchpad.', icon: Sparkles },
    { id: 'reputation', name: 'Reputation Pulse', desc: 'Dynamic score and network status tracking.', icon: Zap },
    { id: 'activity', name: 'Protocol Log', desc: 'Mission history and synchronization logs.', icon: Activity },
  ];

  const handleToggleModule = async (moduleId: string, enabled: boolean) => {
    if (!firestore || !workspace?.id) return;
    setIsUpdating(moduleId);
    try {
      await toggleWorkspaceModule(firestore, workspace.id, moduleId as AppModule, enabled);
      toast({ title: enabled ? "Module Synchronized" : "Module Offline", description: `${moduleId.toUpperCase()} node updated.` });
    } finally {
      setIsUpdating(null);
    }
  };

  const handleUpdateWidget = async (widgetId: string, updates: any) => {
    if (!firestore || !workspace?.id) return;
    setIsUpdating(widgetId);
    try {
      await updateWidgetConfig(firestore, workspace.id, widgetId, updates);
      toast({ title: "Node Reconfigured", description: `Widget settings established.` });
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
    toast({ title: "Priority Reconfigured", description: "Dashboard section order has been updated." });
  };

  const handleUpdateTheme = async (updates: any) => {
    if (!firestore || !workspace?.id) return;
    try {
      await updateWorkspaceTheme(firestore, workspace.id, updates);
      toast({ title: "Visual Identity Minted", description: "Workspace protocols updated." });
    } catch (e) {
      toast({ variant: "destructive", title: "Update Failed" });
    }
  };

  if (isLoading || !workspace) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#020202]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const layoutOrder = workspace.layoutConfig?.order || ['missions', 'academy', 'signals'];
  const activeWidgets = workspace.layoutConfig?.widgets || DEFAULT_WIDGETS;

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
               Forge OS Builder
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">Identity Architecture v4.5.0</p>
           </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-3 bg-primary/10 px-5 py-2 rounded-full border border-primary/20">
              <ShieldCheck className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Architect Verified</span>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-20 px-8 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* LEFT: THEME ENGINE & VISUAL PROTOCOL */}
        <div className="lg:col-span-1 space-y-16">
           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-[0.2em]">
                 <Palette className="h-5 w-5 text-primary" /> Visual Protocol
              </h3>
              <Card className="glass-card border-none rounded-[3rem] p-10 space-y-12">
                 <div className="space-y-6">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Accent Neural Node</Label>
                    <div className="flex flex-wrap gap-4">
                       {[
                         { name: 'Elite Violet', color: '250 76% 55%' },
                         { name: 'Neural Emerald', color: '160 84% 39%' },
                         { name: 'Command Amber', color: '38 92% 50%' },
                         { name: 'Deep Crimson', color: '0 72% 51%' },
                         { name: 'Solar Sky', color: '199 89% 48%' },
                         { name: 'Pure White', color: '0 0% 100%' }
                       ].map((c) => (
                         <button
                           key={c.color}
                           onClick={() => handleUpdateTheme({ primaryColor: c.color })}
                           className={`h-14 w-14 rounded-2xl border-4 transition-all hover:scale-110 shadow-2xl ${workspace.theme.primaryColor === c.color ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                           style={{ backgroundColor: `hsl(${c.color})` }}
                           title={c.name}
                         />
                       ))}
                    </div>
                 </div>

                 <div className="space-y-6 pt-6 border-t border-white/5">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Structural Hardness</Label>
                    <div className="flex gap-3">
                       {[
                         { label: 'Tactical', value: '0rem' },
                         { label: 'Standard', value: '1rem' },
                         { label: 'Elite', value: '2rem' },
                         { label: 'Organic', value: '3.5rem' }
                       ].map((r) => (
                         <Button
                           key={r.value}
                           variant="outline"
                           className={`flex-1 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest border-white/10 ${workspace.theme.borderRadius === r.value ? 'bg-primary text-white border-primary' : 'bg-white/5'}`}
                           onClick={() => handleUpdateTheme({ borderRadius: r.value })}
                         >
                           {r.label}
                         </Button>
                       ))}
                    </div>
                 </div>

                 <div className="space-y-4 pt-6 border-t border-white/5">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Workspace ID</Label>
                    <Input 
                      defaultValue={workspace.name} 
                      className="h-14 rounded-2xl bg-white/5 border-white/10 font-bold px-6 focus-visible:ring-primary/20 text-white/90" 
                      onBlur={(e) => handleUpdateTheme({ name: e.target.value })}
                    />
                 </div>
              </Card>
           </section>

           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-[0.2em]">
                 <Boxes className="h-5 w-5 text-primary" /> Command Widgets
              </h3>
              <div className="space-y-6">
                 {availableWidgets.map((w) => {
                   const config = activeWidgets.find(aw => aw.id === w.id);
                   const isEnabled = config?.enabled ?? false;
                   const size = config?.size ?? 'sm';

                   return (
                     <Card key={w.id} className={`glass-card border-none rounded-[2.5rem] p-8 flex flex-col gap-8 group transition-all duration-500 ${!isEnabled ? 'opacity-30 grayscale' : 'hover:bg-white/[0.05]'}`}>
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-6">
                              <div className={`h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center transition-all ${isEnabled ? 'text-primary' : 'text-muted-foreground'}`}>
                                 <w.icon className="h-6 w-6" />
                              </div>
                              <div className="space-y-1">
                                 <h4 className="font-black text-sm text-white/90">{w.name}</h4>
                                 <p className="text-[10px] font-bold text-muted-foreground opacity-50">{w.desc}</p>
                              </div>
                           </div>
                           <Switch 
                             checked={isEnabled} 
                             onCheckedChange={(val) => handleUpdateWidget(w.id, { enabled: val })}
                           />
                        </div>
                        
                        {isEnabled && (
                          <div className="flex items-center justify-between pt-6 border-t border-white/5">
                             <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Widget Span</span>
                             <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                                {(['sm', 'md', 'lg'] as const).map((s) => (
                                  <button
                                    key={s}
                                    onClick={() => handleUpdateWidget(w.id, { size: s })}
                                    className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${size === s ? 'bg-primary text-white shadow-lg' : 'text-muted-foreground hover:text-white'}`}
                                  >
                                    {s}
                                  </button>
                                ))}
                             </div>
                          </div>
                        )}
                     </Card>
                   );
                 })}
              </div>
           </section>
        </div>

        {/* RIGHT: COMMAND LAYOUT & MODULE LEDGER */}
        <div className="lg:col-span-2 space-y-16">
           <section className="space-y-8">
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-[0.2em]">
                 <Layers className="h-5 w-5 text-primary" /> Command Architecture
              </h3>
              <div className="space-y-6">
                 {layoutOrder.map((section, index) => (
                   <Card key={section} className="glass-card border-none rounded-[2.5rem] p-10 flex items-center justify-between group group hover:bg-white/[0.05] transition-all">
                      <div className="flex items-center gap-8">
                         <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center text-muted-foreground/20 group-hover:text-primary transition-colors">
                            <GripVertical className="h-6 w-6" />
                         </div>
                         <div>
                            <h4 className="text-2xl font-black text-white/95 uppercase tracking-tighter">{section}</h4>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-40">Priority Level {layoutOrder.length - index}</p>
                         </div>
                      </div>
                      <div className="flex gap-4">
                         <Button 
                           variant="ghost" 
                           size="icon" 
                           className="h-12 w-12 rounded-2xl hover:bg-white/10" 
                           disabled={index === 0}
                           onClick={() => handleMoveSection(index, 'up')}
                         >
                            <ArrowUp className="h-5 w-5" />
                         </Button>
                         <Button 
                           variant="ghost" 
                           size="icon" 
                           className="h-12 w-12 rounded-2xl hover:bg-white/10" 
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
              <h3 className="text-xl font-black text-white/90 flex items-center gap-4 uppercase tracking-[0.2em]">
                 <Box className="h-5 w-5 text-primary" /> Specialized Modules
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {coreModules.map((mod) => {
                   const isEnabled = workspace.enabledModules?.includes(mod.id as any);
                   const isSyncing = isUpdating === mod.id;

                   return (
                     <Card key={mod.id} className={`glass-card border-none rounded-[3.5rem] p-10 flex flex-col justify-between group transition-all duration-700 ${!isEnabled ? 'opacity-30 grayscale' : 'hover:bg-white/[0.05]'}`}>
                        <div className="space-y-10">
                           <div className="flex justify-between items-start">
                              <div className={`h-16 w-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center transition-all ${isEnabled ? 'text-primary shadow-[0_0_40px_rgba(83,54,226,0.3)]' : 'text-muted-foreground'}`}>
                                 <mod.icon className="h-8 w-8" />
                              </div>
                              <Switch 
                                checked={isEnabled} 
                                onCheckedChange={(val) => handleToggleModule(mod.id as string, val)}
                                disabled={isSyncing}
                              />
                           </div>
                           <div className="space-y-3">
                              <h4 className="text-2xl font-black text-white/95">{mod.name}</h4>
                              <p className="text-sm font-bold text-muted-foreground opacity-60 leading-relaxed line-clamp-3">{mod.description}</p>
                           </div>
                        </div>
                        <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                           <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                              {isSyncing ? 'Synchronizing...' : (isEnabled ? 'Module Active' : 'Offline Node')}
                           </span>
                           {isEnabled && <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.6)]" />}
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
