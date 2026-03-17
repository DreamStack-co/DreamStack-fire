"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, Sparkles, BookOpen, Layers, CircleDollarSign, LayoutDashboard, 
  ChevronRight, Trophy, Plus, User, Bell, Command, Settings, Star, TrendingUp, Zap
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
      {/* 1. SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/[0.05] bg-black/40 backdrop-blur-2xl shrink-0">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-primary rounded-xl p-1.5 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter">DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link href="/dashboard" className="flex items-center gap-4 px-5 py-4 bg-primary/10 text-primary rounded-[1.25rem] font-black transition-all">
            <LayoutDashboard className="h-5 w-5" /> Overview
          </Link>
          <Link href="/learn" className="flex items-center gap-4 px-5 py-4 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.25rem] font-bold transition-all">
            <BookOpen className="h-5 w-5" /> Learn
          </Link>
          <Link href="/projects" className="flex items-center gap-4 px-5 py-4 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.25rem] font-bold transition-all">
            <Layers className="h-5 w-5" /> Build
          </Link>
          <Link href="/earn" className="flex items-center gap-4 px-5 py-4 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.25rem] font-bold transition-all">
            <CircleDollarSign className="h-5 w-5" /> Earn
          </Link>
          <Link href="/settings" className="flex items-center gap-4 px-5 py-4 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.25rem] font-bold transition-all">
            <Settings className="h-5 w-5" /> Settings
          </Link>
        </nav>
        
        <div className="p-6 border-t border-white/[0.05]">
          <Link href="/profile" className="flex items-center gap-4 p-4 hover:bg-white/[0.03] transition-all rounded-[1.5rem] border border-transparent hover:border-white/[0.05] group">
            <Avatar className="h-11 w-11 border-2 border-primary/20 group-hover:border-primary transition-all">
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

      {/* 2. MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden bg-black/10">
        <header className="h-20 bg-black/20 border-b border-white/[0.05] px-8 flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black tracking-tight flex items-center gap-3">
               <Command className="h-5 w-5 text-primary" /> Command Hub
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/[0.05] transition-colors">
               <Bell className="h-5 w-5 text-muted-foreground" />
             </Button>
             <Button asChild className="rounded-full font-black px-8 shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all">
                <Link href="/projects/new">
                   <Plus className="h-4 w-4 mr-2" /> New Venture
                </Link>
             </Button>
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-10 md:p-16 max-w-6xl mx-auto space-y-16">
            <div className="space-y-4">
              <h2 className="text-6xl font-black tracking-tighter leading-none">Welcome, <span className="gradient-text">{user?.email?.split('@')[0] || 'Builder'}</span></h2>
              <p className="text-muted-foreground font-bold text-2xl opacity-70">Architecting your next {projects?.length || 0} missions.</p>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="bg-white/[0.02] h-16 p-1.5 rounded-[1.5rem] border border-white/[0.05] gap-1 mb-12 backdrop-blur-xl">
                <TabsTrigger value="active" className="font-black px-12 rounded-[1.25rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/20 transition-all h-full">Active Ventures</TabsTrigger>
                <TabsTrigger value="matches" className="font-black px-12 rounded-[1.25rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/20 transition-all h-full">Squad Matches</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {isProjectsLoading ? (
                    <div className="col-span-full py-32 text-center">
                      <Sparkles className="h-16 w-16 text-primary mx-auto animate-spin mb-6" />
                      <p className="font-black text-muted-foreground text-xl">Synchronizing Forge...</p>
                    </div>
                  ) : projects && projects.length > 0 ? (
                    projects.map((p) => (
                      <Card key={p.id} className="glass-card hover:bg-white/[0.06] transition-all duration-500 overflow-hidden rounded-[2.5rem] group border-none">
                        <CardHeader className="p-10 pb-6">
                          <div className="flex justify-between items-start mb-8">
                            <Badge className="bg-primary/20 text-primary border-none font-black uppercase tracking-[0.2em] text-[10px] px-4 py-1.5 rounded-full">
                              {p.status}
                            </Badge>
                            <span className="text-[10px] font-black opacity-30 uppercase tracking-[0.3em]">{p.projectType}</span>
                          </div>
                          <CardTitle className="text-4xl font-black leading-tight group-hover:text-primary transition-colors">{p.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-10 pt-4">
                          <div className="space-y-5">
                            <div className="flex items-center justify-between text-[11px] font-black uppercase text-muted-foreground tracking-widest">
                              <span>Mission Progress</span>
                              <span className="text-primary font-bold">{p.progressPercentage || 0}%</span>
                            </div>
                            <Progress value={p.progressPercentage || 0} className="h-2 bg-white/5" />
                          </div>
                        </CardContent>
                        <CardFooter className="p-10 bg-white/[0.02] border-t border-white/[0.05]">
                          <Button asChild className="w-full h-14 rounded-[1.25rem] font-black text-sm shadow-2xl shadow-primary/10 group-hover:shadow-primary/30 transition-all">
                            <Link href={`/workspace/${p.id}`}>Enter Command</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-40 text-center glass-card rounded-[4rem] border-dashed border-2">
                      <Rocket className="h-20 w-20 text-muted-foreground/10 mx-auto mb-8" />
                      <h3 className="text-3xl font-black mb-4">The Forge is Empty</h3>
                      <p className="text-muted-foreground font-bold text-lg mb-12 max-w-sm mx-auto opacity-70">Initialize your first venture to begin the journey.</p>
                      <Button asChild size="lg" className="rounded-full px-16 h-18 font-black text-xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                        <Link href="/projects/new">Initialize First Mission</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </main>

      {/* 3. RIGHT PANEL */}
      <aside className="command-panel-right">
        <div className="p-10 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Venture Pulse</h3>
        </div>
        <ScrollArea className="flex-1 p-10">
          <div className="space-y-16">
            {/* STATS CARD */}
            <Card className="glass-card rounded-[3rem] p-10 space-y-10 border-none shadow-none">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <Trophy className="h-6 w-6" />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em]">Reputation Score</span>
                </div>
                <div className="text-6xl font-black tracking-tighter">842</div>
                <Progress value={84} className="h-2 bg-white/5" />
              </div>
              
              <div className="grid grid-cols-2 gap-5">
                <div className="p-6 rounded-[1.5rem] bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-[9px] font-black uppercase text-muted-foreground block mb-2 opacity-50">XP Gained</span>
                  <span className="text-2xl font-black text-emerald-400">+1.2k</span>
                </div>
                <div className="p-6 rounded-[1.5rem] bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-[9px] font-black uppercase text-muted-foreground block mb-2 opacity-50">Active Ops</span>
                  <span className="text-2xl font-black text-blue-400">{projects?.length || 0}</span>
                </div>
              </div>
            </Card>

            {/* RECENT ACTIVITY */}
            <div className="space-y-10">
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-3">
                <TrendingUp className="h-5 w-5" /> Recent Signals
              </h4>
              <div className="space-y-8">
                {[
                  { icon: Zap, title: "Proof Verified", desc: "Architecture Audit", time: "2h ago", color: "text-purple-400" },
                  { icon: Star, title: "Badge Earned", desc: "Elite Builder v2", time: "5h ago", color: "text-yellow-400" }
                ].map((act, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className={`h-12 w-12 rounded-[1rem] bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0 ${act.color} group-hover:scale-110 transition-transform`}>
                      <act.icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-1 overflow-hidden">
                      <p className="text-base font-black truncate">{act.title}</p>
                      <p className="text-xs text-muted-foreground font-bold truncate opacity-60">{act.desc}</p>
                      <span className="text-[9px] uppercase font-black opacity-20 tracking-widest">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full h-16 rounded-[2rem] border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] font-black text-xs uppercase tracking-[0.2em] transition-all" asChild>
              <Link href="/profile">
                Detailed Analytics <ChevronRight className="h-4 w-4 ml-3" />
              </Link>
            </Button>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}