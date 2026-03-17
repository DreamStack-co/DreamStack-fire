"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, Sparkles, BookOpen, Layers, CircleDollarSign, LayoutDashboard, 
  ChevronRight, Trophy, Plus, Bell, Command, Settings, Star, TrendingUp, Zap
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';

export default function Dashboard() {
  const { firestore } = useFirestore();
  const { user, isUserLoading } = useUser();

  const userProjectsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'projects'),
      where(`projectMembers.${user.uid}`, '!=', null),
      orderBy('createdAt', 'desc')
    );
  }, [firestore, user]);
  const { data: projects, isLoading: isProjectsLoading } = useCollection(userProjectsQuery);

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Sparkles className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* 1. ELITE SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-10">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="bg-primary rounded-2xl p-2 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter">DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-5 space-y-3 mt-4">
          <Link href="/dashboard" className="flex items-center gap-5 px-6 py-4.5 bg-primary/10 text-primary rounded-[1.5rem] font-black transition-all">
            <LayoutDashboard className="h-5 w-5" /> Hub
          </Link>
          <Link href="/learn" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <BookOpen className="h-5 w-5" /> Academy
          </Link>
          <Link href="/projects" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <Layers className="h-5 w-5" /> Market
          </Link>
          <Link href="/earn" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <CircleDollarSign className="h-5 w-5" /> Forge
          </Link>
          <Link href="/settings" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <Settings className="h-5 w-5" /> Config
          </Link>
        </nav>
        
        <div className="p-8 border-t border-white/[0.05]">
          <Link href="/profile" className="flex items-center gap-5 p-5 hover:bg-white/[0.03] transition-all rounded-[2rem] group border border-transparent hover:border-white/[0.05]">
            <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary transition-all rounded-2xl">
              <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/48/48`} />
              <AvatarFallback className="font-black">U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black truncate">{user?.email?.split('@')[0] || 'Builder'}</span>
              <Badge variant="outline" className="w-fit text-[8px] font-black uppercase px-2 py-0 h-4 border-primary/30 text-primary bg-primary/5">Elite v2.5</Badge>
            </div>
          </Link>
        </div>
      </aside>

      {/* 2. COMMAND CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden bg-black/10">
        <header className="h-24 bg-black/20 border-b border-white/[0.05] px-12 flex items-center justify-between backdrop-blur-2xl">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-4">
               <Command className="h-6 w-6 text-primary" /> Command Hub
            </h1>
          </div>
          <div className="flex items-center gap-6">
             <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/[0.05] transition-colors h-12 w-12">
               <Bell className="h-6 w-6 text-muted-foreground" />
             </Button>
             <Button asChild className="rounded-full font-black px-10 h-12 shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm">
                <Link href="/projects/new">
                   <Plus className="h-4 w-4 mr-3" /> New Venture
                </Link>
             </Button>
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-12 md:p-20 max-w-6xl mx-auto space-y-20">
            <div className="space-y-6">
              <h2 className="text-7xl font-black tracking-tighter leading-none">Welcome, <br /><span className="gradient-text">{user?.email?.split('@')[0] || 'Builder'}</span></h2>
              <p className="text-muted-foreground font-bold text-3xl opacity-60">Architecting your next {projects?.length || 0} missions.</p>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="bg-white/[0.02] h-18 p-2 rounded-[2rem] border border-white/[0.05] gap-2 mb-16 backdrop-blur-3xl">
                <TabsTrigger value="active" className="font-black px-16 rounded-[1.75rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-xs uppercase tracking-widest">Active Ventures</TabsTrigger>
                <TabsTrigger value="matches" className="font-black px-16 rounded-[1.75rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-xs uppercase tracking-widest">Squad Matches</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {isProjectsLoading ? (
                    <div className="col-span-full py-40 text-center">
                      <Sparkles className="h-20 w-20 text-primary mx-auto animate-spin mb-8" />
                      <p className="font-black text-muted-foreground text-2xl">Synchronizing Hub...</p>
                    </div>
                  ) : projects && projects.length > 0 ? (
                    projects.map((p) => (
                      <Card key={p.id} className="glass-card hover:bg-white/[0.06] transition-all duration-500 overflow-hidden rounded-[3.5rem] group border-none">
                        <CardHeader className="p-12 pb-8">
                          <div className="flex justify-between items-start mb-10">
                            <Badge className="bg-primary/20 text-primary border-none font-black uppercase tracking-[0.3em] text-[10px] px-5 py-2 rounded-full">
                              {p.status}
                            </Badge>
                            <span className="text-[10px] font-black opacity-30 uppercase tracking-[0.4em]">{p.projectType}</span>
                          </div>
                          <CardTitle className="text-4xl font-black leading-tight group-hover:text-primary transition-colors">{p.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-12 pt-4">
                          <div className="space-y-6">
                            <div className="flex items-center justify-between text-[11px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                              <span>Venture Completion</span>
                              <span className="text-primary font-bold">{p.progressPercentage || 0}%</span>
                            </div>
                            <Progress value={p.progressPercentage || 0} className="h-2.5 bg-white/5 rounded-full" />
                          </div>
                        </CardContent>
                        <CardFooter className="p-12 bg-white/[0.02] border-t border-white/[0.05]">
                          <Button asChild className="w-full h-16 rounded-[1.75rem] font-black text-sm shadow-2xl shadow-primary/10 group-hover:shadow-primary/30 transition-all">
                            <Link href={`/workspace/${p.id}`}>Enter Workspace</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-48 text-center glass-card rounded-[4.5rem] border-dashed border-2">
                      <Rocket className="h-24 w-24 text-muted-foreground/10 mx-auto mb-10" />
                      <h3 className="text-4xl font-black mb-6">Marketplace Idle</h3>
                      <p className="text-muted-foreground font-bold text-xl mb-14 max-w-sm mx-auto opacity-60">Initialize your first venture to begin the journey.</p>
                      <Button asChild size="lg" className="rounded-full px-20 h-20 font-black text-2xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                        <Link href="/projects/new">Initialize Mission</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </main>

      {/* 3. STATUS PULSE */}
      <aside className="command-panel-right">
        <div className="p-12 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[11px] uppercase tracking-[0.5em] text-muted-foreground">Reputation Pulse</h3>
        </div>
        <ScrollArea className="flex-1 p-12">
          <div className="space-y-20">
            {/* XP METRICS */}
            <Card className="glass-card rounded-[3.5rem] p-12 space-y-12 border-none shadow-none relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Trophy className="h-32 w-32" />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-4 text-primary">
                  <Trophy className="h-7 w-7" />
                  <span className="text-[11px] font-black uppercase tracking-[0.3em]">Network Score</span>
                </div>
                <div className="text-7xl font-black tracking-tighter">842</div>
                <Progress value={84} className="h-2.5 bg-white/5" />
              </div>
              
              <div className="grid grid-cols-2 gap-6 relative z-10">
                <div className="p-7 rounded-[2rem] bg-white/[0.03] border border-white/[0.05] hover:bg-white/5 transition-colors">
                  <span className="text-[10px] font-black uppercase text-muted-foreground block mb-3 opacity-50 tracking-widest">XP DELTA</span>
                  <span className="text-3xl font-black text-emerald-400">+1.2k</span>
                </div>
                <div className="p-7 rounded-[2rem] bg-white/[0.03] border border-white/[0.05] hover:bg-white/5 transition-colors">
                  <span className="text-[10px] font-black uppercase text-muted-foreground block mb-3 opacity-50 tracking-widest">OPS LIVE</span>
                  <span className="text-3xl font-black text-blue-400">{projects?.length || 0}</span>
                </div>
              </div>
            </Card>

            {/* SIGNALS */}
            <div className="space-y-12">
              <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-4">
                <TrendingUp className="h-6 w-6" /> Network Signals
              </h4>
              <div className="space-y-10">
                {[
                  { icon: Zap, title: "Identity Verified", desc: "Audit Complete", time: "2h ago", color: "text-purple-400" },
                  { icon: Star, title: "Badge Minted", desc: "Elite Architect", time: "5h ago", color: "text-yellow-400" }
                ].map((act, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className={`h-14 w-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0 ${act.color} group-hover:scale-110 group-hover:glow-primary transition-all duration-500`}>
                      <act.icon className="h-7 w-7" />
                    </div>
                    <div className="space-y-2 overflow-hidden">
                      <p className="text-xl font-black truncate">{act.title}</p>
                      <p className="text-sm text-muted-foreground font-bold truncate opacity-50">{act.desc}</p>
                      <span className="text-[10px] uppercase font-black opacity-20 tracking-[0.2em]">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full h-20 rounded-[2.5rem] border-white/[0.1] bg-white/[0.02] hover:bg-white/[0.06] font-black text-xs uppercase tracking-[0.3em] transition-all" asChild>
              <Link href="/profile">
                Detailed Intelligence <ChevronRight className="h-4 w-4 ml-4" />
              </Link>
            </Button>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}
