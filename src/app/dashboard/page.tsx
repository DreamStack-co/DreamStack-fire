
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Rocket, Sparkles, BookOpen, LayoutDashboard, 
  ChevronRight, Trophy, Plus, Bell, Settings, Star, TrendingUp, Zap,
  History, BrainCircuit, Activity, GraduationCap, School, ShieldCheck,
  Search, BarChart3, PenTool, Command, Cpu, Globe, Share2, Settings2, Box,
  ArrowUp, ArrowDown, GripVertical, Loader2, StickyNote, Send, Copy, RefreshCw
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useFirestore, useUser, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { SYSTEM_MODULES } from '@/lib/module-registry';
import { DashboardWidgetConfig, DEFAULT_WIDGETS } from '@/lib/workspace-service';
import { toast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { firestore } = useFirestore();
  const { user, isUserLoading } = useUser();

  // User and Workspace state
  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  const profileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'profiles', user.uid);
  }, [firestore, user]);
  const { data: profile } = useDoc(profileRef);

  const workspaceRef = useMemoFirebase(() => {
    if (!firestore || !userData?.workspaceId) return null;
    return doc(firestore, 'workspaces', userData.workspaceId);
  }, [firestore, userData]);
  const { data: workspace } = useDoc(workspaceRef);

  // Notes state
  const noteRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'notes', user.uid);
  }, [firestore, user]);
  const { data: noteData } = useDoc(noteRef);
  const [noteContent, setNoteContent] = useState("");

  useEffect(() => {
    if (noteData) setNoteContent(noteData.content || "");
  }, [noteData]);

  const handleSaveNote = () => {
    if (!noteRef) return;
    setDoc(noteRef, { 
      content: noteContent, 
      userId: user?.uid, 
      updatedAt: serverTimestamp() 
    }, { merge: true });
    toast({ title: "Signal Cached", description: "Notepad persistent on ledger." });
  };

  const userProjectsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'projects'),
      where(`projectMembers.${user.uid}`, '!=', null),
      orderBy('createdAt', 'desc')
    );
  }, [firestore, user]);
  const { data: projects, isLoading: isProjectsLoading } = useCollection(userProjectsQuery);

  if (isUserLoading || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="relative">
           <div className="absolute -inset-8 bg-primary/20 blur-[60px] rounded-full animate-pulse" />
           <Sparkles className="h-16 w-16 text-primary animate-spin relative z-10" />
        </div>
      </div>
    );
  }

  const themeStyles = workspace?.theme ? {
    '--primary': workspace.theme.primaryColor,
    '--radius': workspace.theme.borderRadius || '2rem',
  } as React.CSSProperties : {};

  const isModuleEnabled = (mod: string) => workspace?.enabledModules?.includes(mod as any) ?? true;
  const activeWidgets = workspace?.layoutConfig?.widgets || DEFAULT_WIDGETS;

  const sections: Record<string, React.ReactNode> = {
    missions: (
      <section key="missions" className="space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <h3 className="text-4xl font-black tracking-tight text-white/90 flex items-center gap-4">
              <Rocket className="h-8 w-8 text-primary" /> Active Missions
            </h3>
            <p className="text-xl text-muted-foreground font-bold opacity-60">High-stakes ventures in progress.</p>
          </div>
          {isModuleEnabled('forge') && (
            <Button asChild variant="outline" className="rounded-full border-white/10 hover:bg-white/5 font-black uppercase text-[10px] tracking-widest px-8">
              <Link href="/projects/new">New Mission <Plus className="ml-3 h-4 w-4" /></Link>
            </Button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {isProjectsLoading ? (
            <div className="col-span-full py-24 text-center bg-white/[0.02] rounded-[3rem] border-dashed border border-white/10">
              <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto opacity-20" />
            </div>
          ) : projects && projects.length > 0 ? (
            projects.map((p) => (
              <Card key={p.id} className="glass-card hover:bg-white/[0.06] hover:scale-[1.02] transition-all duration-500 overflow-hidden rounded-[3rem] group border-none">
                <CardHeader className="p-10 pb-6">
                  <Badge className="w-fit bg-primary/20 text-primary border-none font-black uppercase tracking-widest text-[9px] px-4 py-1 mb-6 rounded-full">
                    {p.status}
                  </Badge>
                  <CardTitle className="text-3xl font-black group-hover:text-primary transition-colors">{p.title}</CardTitle>
                </CardHeader>
                <CardFooter className="p-10 pt-0 flex gap-4">
                  <Button asChild className="flex-1 h-14 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">
                    <Link href={`/workspace/${p.id}`}>Enter Hub</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-32 text-center glass-card rounded-[3rem] border-dashed">
              <p className="font-bold text-muted-foreground opacity-40 uppercase tracking-widest text-xs">No Active Missions Found</p>
            </div>
          )}
        </div>
      </section>
    ),
    academy: isModuleEnabled('academy') ? (
      <section key="academy" className="space-y-12">
        <div className="space-y-4">
          <h3 className="text-4xl font-black tracking-tight text-white/90 flex items-center gap-4">
            <BrainCircuit className="h-8 w-8 text-primary" /> Academy Lab
          </h3>
          <p className="text-xl text-muted-foreground font-bold opacity-60">Verified expertise and skill tests.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {['React Architecture', 'Neural Networks', 'Systems Design'].map((skill, i) => (
            <Card key={i} className="glass-card p-10 rounded-[2.5rem] space-y-6 hover:bg-white/[0.05] border-none group cursor-pointer">
              <div className="flex justify-between items-start">
                <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <BookOpen className="h-6 w-6" />
                </div>
                <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest border-white/10 opacity-40">Lv. {i + 1}</Badge>
              </div>
              <h4 className="text-xl font-black text-white/90">{skill}</h4>
              <Button asChild variant="ghost" className="w-full justify-between h-12 rounded-xl hover:bg-primary/10 text-primary font-black text-[10px] uppercase tracking-widest px-6 group-hover:bg-primary group-hover:text-white transition-all">
                <Link href="/learn">Launch Test <ChevronRight className="h-4 w-4" /></Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>
    ) : null,
    signals: isModuleEnabled('signals') ? (
      <section key="signals" className="space-y-12">
        <div className="space-y-4">
          <h3 className="text-4xl font-black tracking-tight text-white/90 flex items-center gap-4">
            <Zap className="h-8 w-8 text-primary" /> Neural Signals
          </h3>
          <p className="text-xl text-muted-foreground font-bold opacity-60">Automated workflows and broadcast logs.</p>
        </div>
        <Card className="glass-card border-none rounded-[3.5rem] p-12 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
            <Share2 className="h-40 w-40" />
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
            <div className="space-y-6 flex-1">
              <h4 className="text-3xl font-black text-white/95">Autonomous Node Network</h4>
              <p className="text-lg font-bold text-muted-foreground opacity-60 leading-relaxed max-w-md">Your venture signals are currently transmitting via 3 active neural nodes.</p>
              <Button asChild className="h-14 px-10 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">
                <Link href="/automations">Manage Automations</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-6 w-full md:w-auto">
              {['Discord', 'WhatsApp', 'Social Forge', 'Slack'].map((node) => (
                <div key={node} className="flex items-center gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-black text-[10px] uppercase tracking-widest text-white/80">{node}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>
    ) : null
  };

  const widgetComponents: Record<string, (config: DashboardWidgetConfig) => React.ReactNode> = {
    'ai-advisor': (config) => (
      <Card key="ai-advisor" className={`glass-card rounded-[3rem] p-12 space-y-10 border-none relative overflow-hidden group ${config.size === 'lg' ? 'col-span-12' : config.size === 'md' ? 'col-span-8' : 'col-span-4'}`}>
        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
           <BrainCircuit className="h-48 w-48" />
        </div>
        <div className="space-y-8 relative z-10">
          <div className="flex items-center gap-5 text-primary">
            <Sparkles className="h-8 w-8 text-primary" />
            <span className="text-[12px] font-black uppercase tracking-[0.4em]">Neural Advisor</span>
          </div>
          <div className="space-y-4">
            <p className="text-2xl font-bold leading-relaxed text-white/90">"Strategic audit complete. Recommend established architectural node scaling for current mission priority."</p>
            <Button variant="ghost" className="p-0 h-auto text-primary font-black text-[10px] uppercase tracking-widest hover:bg-transparent hover:text-primary/80">View Strategy <ChevronRight className="ml-2 h-3 w-3" /></Button>
          </div>
        </div>
      </Card>
    ),
    'reputation': (config) => (
      <Card key="reputation" className={`glass-card rounded-[3rem] p-12 border-none relative overflow-hidden group flex flex-col justify-center ${config.size === 'lg' ? 'col-span-12' : config.size === 'md' ? 'col-span-8' : 'col-span-4'}`}>
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <Trophy className="h-32 w-32" />
        </div>
        <div className="space-y-6 relative z-10">
          <div className="flex items-center gap-5 text-primary">
            <Star className="h-6 w-6 fill-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Reputation Score</span>
          </div>
          <div className="text-7xl font-black tracking-tighter">{userData.reputation || 0}</div>
          <div className="space-y-3 pt-4">
             <Progress value={Math.min((userData.reputation || 0) / 10, 100)} className="h-2 bg-white/5 rounded-full" />
             <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-40">Elite Prospect Status</p>
          </div>
        </div>
      </Card>
    ),
    'notes': (config) => (
      <Card key="notes" className={`glass-card rounded-[3rem] p-12 border-none space-y-8 relative group ${config.size === 'lg' ? 'col-span-12' : config.size === 'md' ? 'col-span-8' : 'col-span-4'}`}>
        <div className="flex items-center justify-between mb-2">
           <div className="flex items-center gap-4 text-primary">
              <StickyNote className="h-6 w-6" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Neural Notepad</span>
           </div>
           <Button variant="ghost" size="sm" onClick={handleSaveNote} className="h-8 px-4 rounded-full font-black text-[10px] uppercase tracking-widest border border-white/5 bg-white/5 hover:bg-white/10 transition-all">Save Signal</Button>
        </div>
        <Textarea 
          placeholder="Capture mission-critical signals here..." 
          className="min-h-[120px] bg-white/[0.02] border-white/5 rounded-2xl p-6 font-bold text-lg focus-visible:ring-primary/20 resize-none text-white/80"
          value={noteContent}
          onChange={(e) => setNoteContent(e.target.value)}
        />
      </Card>
    ),
    'activity': (config) => (
      <Card key="activity" className={`glass-card rounded-[3rem] p-12 border-none space-y-10 relative group ${config.size === 'lg' ? 'col-span-12' : config.size === 'md' ? 'col-span-8' : 'col-span-4'}`}>
        <div className="flex items-center gap-5 text-muted-foreground">
          <History className="h-6 w-6" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Protocol Log</span>
        </div>
        <div className="space-y-8 max-h-[200px] overflow-hidden">
          {[
            { icon: ShieldCheck, title: "Identity Audited", time: "2h ago", color: "text-emerald-400" },
            { icon: Zap, title: "Mission Active", time: "5h ago", color: "text-purple-400" },
            { icon: Globe, title: "Signal Link Enabled", time: "1d ago", color: "text-blue-400" }
          ].map((act, i) => (
            <div key={i} className="flex gap-6 group">
              <div className={`h-10 w-10 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center shrink-0 ${act.color} transition-all duration-500 shadow-xl`}>
                <act.icon className="h-5 w-5" />
              </div>
              <div className="space-y-1 overflow-hidden">
                <p className="text-lg font-black truncate text-white/90">{act.title}</p>
                <span className="text-[9px] uppercase font-black opacity-30 tracking-widest">{act.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    )
  };

  const layoutOrder = workspace?.layoutConfig?.order || ['missions', 'academy', 'signals'];

  return (
    <div className="flex h-screen bg-background overflow-hidden" style={themeStyles}>
      {/* ELITE SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-80 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-12">
          <Link href="/" className="flex items-center gap-5 group">
            <div className="bg-primary rounded-2xl p-3 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
              <Rocket className="h-7 w-7 text-white" />
            </div>
            <span className="font-black text-3xl tracking-tighter">DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-6 space-y-4 mt-8">
          <Link href="/dashboard" className="flex items-center gap-6 px-8 py-5 bg-primary/10 text-primary rounded-[2rem] font-black transition-all border border-primary/10">
            <LayoutDashboard className="h-6 w-6" /> Hub
          </Link>
          
          {SYSTEM_MODULES.filter(m => m.category === 'core' && isModuleEnabled(m.id)).map((module) => (
            <Link 
              key={module.id} 
              href={module.path} 
              className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group"
            >
              <module.icon className="h-6 w-6 group-hover:text-primary transition-colors" /> {module.name.split(' ')[0]}
            </Link>
          ))}

          <Link href="/settings/workspace" className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group">
            <Settings2 className="h-6 w-6 group-hover:rotate-45 transition-transform" /> Forge OS
          </Link>
        </nav>
        
        <div className="p-10 border-t border-white/[0.05]">
          <Link href="/profile" className="flex items-center gap-6 p-6 hover:bg-white/[0.03] transition-all rounded-[2.5rem] group border border-transparent hover:border-white/[0.08]">
            <Avatar className="h-14 w-14 border-2 border-primary/20 group-hover:border-primary transition-all rounded-2xl">
              <AvatarImage src={profile?.avatarUrl || `https://picsum.photos/seed/${user?.uid}/64/64`} />
              <AvatarFallback className="font-black">U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-base font-black truncate text-white/90">{userData.name || 'Builder'}</span>
              <Badge variant="outline" className="w-fit text-[9px] font-black uppercase px-3 py-0.5 h-5 border-primary/30 text-primary bg-primary/5 tracking-widest">{userData.role || 'Elite'}</Badge>
            </div>
          </Link>
        </div>
      </aside>

      {/* MAIN COMMAND CENTER */}
      <main className="flex-1 flex flex-col overflow-hidden bg-black/10">
        <header className="h-28 bg-black/20 border-b border-white/[0.05] px-16 flex items-center justify-between backdrop-blur-2xl">
          <div className="flex-1 flex items-center gap-8">
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-5 text-white/95 shrink-0">
               <Rocket className="h-7 w-7 text-primary" /> {workspace?.name || 'Command Center'}
            </h1>
            <div className="max-w-md w-full relative hidden xl:block">
               <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
               <Input placeholder="Search missions, tools, nodes..." className="h-14 pl-14 bg-white/5 border-white/5 rounded-2xl font-bold focus-visible:ring-primary/20" />
            </div>
          </div>

          <div className="flex items-center gap-8">
             <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/[0.08] transition-colors h-14 w-14 border border-white/5 relative">
               <Bell className="h-7 w-7 text-muted-foreground" />
               <div className="absolute top-4 right-4 h-2 w-2 bg-primary rounded-full animate-pulse" />
             </Button>
             
             {isModuleEnabled('forge') && (
               <Button asChild className="rounded-full font-black px-12 h-14 shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm uppercase tracking-widest">
                 <Link href="/projects/new"><Plus className="h-5 w-5 mr-4" /> New Venture</Link>
               </Button>
             )}
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-16 md:p-24 max-w-[1600px] mx-auto space-y-32">
            <div className="space-y-8">
              <h2 className="text-8xl font-black tracking-tighter leading-[0.85] animate-in fade-in slide-in-from-bottom-10 duration-1000">
                {userData.userType === 'institution' ? 'Oversee,' : 'Architect,'}
                <br /><span className="gradient-text italic">{userData.name || 'Builder'}</span>
              </h2>
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                   <Badge variant="outline" className="px-4 py-1.5 border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-widest">
                      <Box className="h-3 w-3 mr-2 text-primary" /> {workspace?.enabledModules?.length || 0} Modules Active
                   </Badge>
                   <Badge variant="outline" className="px-4 py-1.5 border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-widest">
                      <Zap className="h-3 w-3 mr-2 text-yellow-400" /> Elite Pro Tier
                   </Badge>
                </div>
                <Button asChild variant="ghost" size="sm" className="rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-primary/10 text-primary">
                   <Link href="/settings/workspace"><Settings className="h-4 w-4 mr-3" /> Dashboard Builder</Link>
                </Button>
              </div>
            </div>

            {/* DYNAMIC WIDGET GRID */}
            <div className="grid grid-cols-12 gap-10">
               {activeWidgets.filter(w => w.enabled).map(config => widgetComponents[config.id]?.(config))}
            </div>

            {/* PRIMARY SECTIONS */}
            <div className="space-y-32">
              {layoutOrder.map(sectionKey => sections[sectionKey])}
            </div>
          </div>
        </ScrollArea>
      </main>

      {/* REPUTATION PULSE: RIGHT PANEL (Optional, keeping for layout consistency) */}
      <aside className="command-panel-right">
        <div className="p-14 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[12px] uppercase tracking-[0.6em] text-muted-foreground flex items-center gap-4">
            <Activity className="h-5 w-5 text-primary" /> Identity Pulse
          </h3>
        </div>
        <ScrollArea className="flex-1 p-14">
          <div className="space-y-24">
            <Card className="p-10 rounded-[3rem] bg-primary/5 border border-primary/10 space-y-6">
               <h5 className="font-black text-xs uppercase tracking-widest text-primary">Workspace Management</h5>
               <p className="text-sm font-bold text-muted-foreground leading-relaxed opacity-70">
                 Environment "{workspace?.name || 'Default'}" protocol is active. Customize widgets and sections in builder.
               </p>
               <Button asChild variant="ghost" className="w-full text-primary font-black text-[10px] uppercase tracking-widest hover:bg-primary/10">
                 <Link href="/settings/workspace">Architect Forge OS</Link>
               </Button>
            </Card>
            
            <div className="space-y-12">
               <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground ml-2">System Resources</h4>
               <div className="grid gap-6">
                  {['Compute Node', 'Neural Engine', 'Storage Ledger'].map((res) => (
                    <div key={res} className="p-6 rounded-[1.5rem] bg-white/[0.02] border border-white/5 flex items-center justify-between">
                       <span className="text-sm font-black text-white/60">{res}</span>
                       <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}

function Trophy(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}
