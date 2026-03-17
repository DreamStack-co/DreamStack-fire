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
    <div className="flex h-screen bg-[#050505] overflow-hidden">
      {/* 1. SIDEBAR (Left) */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/5 bg-black/40 backdrop-blur-xl shrink-0">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3 font-black text-2xl tracking-tighter">
            <Rocket className="h-8 w-8 text-primary" />
            <span>DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-2xl font-black transition-all">
            <LayoutDashboard className="h-5 w-5" /> Overview
          </Link>
          <Link href="/learn" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-white/5 hover:text-white rounded-2xl font-bold transition-all">
            <BookOpen className="h-5 w-5" /> Learn
          </Link>
          <Link href="/projects" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-white/5 hover:text-white rounded-2xl font-bold transition-all">
            <Layers className="h-5 w-5" /> Build
          </Link>
          <Link href="/earn" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-white/5 hover:text-white rounded-2xl font-bold transition-all">
            <CircleDollarSign className="h-5 w-5" /> Earn
          </Link>
        </nav>
        
        <div className="p-6 border-t border-white/5 mt-auto">
          <Link href="/profile" className="flex items-center gap-4 p-4 hover:bg-white/5 transition-all rounded-3xl group border border-transparent hover:border-white/10">
            <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary transition-colors">
              <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/48/48`} />
              <AvatarFallback className="font-bold">U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black truncate">{user?.email?.split('@')[0] || 'Builder'}</span>
              <Badge variant="outline" className="w-fit text-[8px] font-black uppercase px-2 py-0 h-4 border-primary/30 text-primary bg-primary/5">Elite Tier</Badge>
            </div>
          </Link>
        </div>
      </aside>

      {/* 2. MAIN CONTENT (Center) */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-black/20 border-b border-white/5 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black tracking-tight flex items-center gap-3">
               <Command className="h-5 w-5 text-primary" /> Command Hub
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/5">
               <Bell className="h-5 w-5 text-muted-foreground" />
             </Button>
             <Button asChild className="rounded-full font-black px-6 shadow-xl shadow-primary/20">
                <Link href="/projects/new">
                   <Plus className="h-4 w-4 mr-2" /> New Venture
                </Link>
             </Button>
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-8 md:p-12 max-w-5xl mx-auto space-y-12">
            <div className="space-y-2">
              <h2 className="text-5xl font-black tracking-tighter">Welcome, <span className="gradient-text">{user?.email?.split('@')[0] || 'Builder'}</span></h2>
              <p className="text-muted-foreground font-bold text-xl">You have {projects?.length || 0} active missions in progress.</p>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="bg-white/5 h-14 p-1 rounded-2xl border border-white/10 gap-1 mb-10">
                <TabsTrigger value="active" className="font-black px-10 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white transition-all h-full">My Ventures</TabsTrigger>
                <TabsTrigger value="matches" className="font-black px-10 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white transition-all h-full">Squad Matches</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {isProjectsLoading ? (
                    <div className="col-span-full py-20 text-center">
                      <Sparkles className="h-12 w-12 text-primary mx-auto animate-spin mb-4" />
                      <p className="font-bold text-muted-foreground">Synchronizing Forge...</p>
                    </div>
                  ) : projects && projects.length > 0 ? (
                    projects.map((p) => (
                      <Card key={p.id} className="glass-card hover:bg-white/[0.08] transition-all duration-500 overflow-hidden rounded-[2.5rem] group border-none shadow-2xl">
                        <CardHeader className="p-8 pb-4">
                          <div className="flex justify-between items-start mb-6">
                            <Badge className="bg-primary/20 text-primary border-none font-black uppercase tracking-widest text-[10px] px-3">
                              {p.status}
                            </Badge>
                            <span className="text-[10px] font-black opacity-20 uppercase tracking-[0.2em]">{p.projectType}</span>
                          </div>
                          <CardTitle className="text-3xl font-black leading-tight group-hover:text-primary transition-colors">{p.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 pt-4">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between text-[10px] font-black uppercase text-muted-foreground">
                              <span>Mission Progress</span>
                              <span className="text-primary">{p.progressPercentage || 0}%</span>
                            </div>
                            <Progress value={p.progressPercentage || 0} className="h-1.5 bg-white/5" />
                          </div>
                        </CardContent>
                        <CardFooter className="p-8 bg-white/5 border-t border-white/5">
                          <Button asChild className="w-full h-12 rounded-2xl font-black text-sm shadow-xl shadow-primary/20">
                            <Link href={`/workspace/${p.id}`}>Enter Command</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-32 text-center glass-card rounded-[3rem] border-dashed border-2 border-white/10">
                      <Rocket className="h-16 w-16 text-muted-foreground/20 mx-auto mb-6" />
                      <h3 className="text-2xl font-black mb-2">The Forge is Empty</h3>
                      <p className="text-muted-foreground font-bold mb-10 max-w-sm mx-auto">Launch your first solo venture or join a squad to begin your journey.</p>
                      <Button asChild size="lg" className="rounded-full px-12 h-16 font-black text-lg shadow-2xl shadow-primary/30">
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

      {/* 3. RIGHT PANEL (Status) */}
      <aside className="hidden xl:flex flex-col w-96 border-l border-white/5 bg-black/20 shrink-0">
        <div className="p-8 border-b border-white/5 bg-white/5">
          <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Venture Pulse</h3>
        </div>
        <ScrollArea className="flex-1 p-8">
          <div className="space-y-12">
            {/* STATS CARD */}
            <Card className="glass-card rounded-[2.5rem] border-none shadow-2xl p-8 space-y-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <Trophy className="h-5 w-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Reputation Score</span>
                </div>
                <div className="text-5xl font-black tracking-tighter">842</div>
                <Progress value={84} className="h-1.5 bg-white/5" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-[8px] font-black uppercase text-muted-foreground block mb-1">XP Gained</span>
                  <span className="text-xl font-black text-emerald-400">+1.2k</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <span className="text-[8px] font-black uppercase text-muted-foreground block mb-1">Squads</span>
                  <span className="text-xl font-black text-blue-400">03</span>
                </div>
              </div>
            </Card>

            {/* RECENT ACTIVITY */}
            <div className="space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> Recent Signal
              </h4>
              <div className="space-y-6">
                {[
                  { icon: Zap, title: "Proof Verified", desc: "React API Refactor", time: "2h ago", color: "text-purple-400" },
                  { icon: Star, title: "Badge Earned", desc: "Elite Architect", time: "5h ago", color: "text-yellow-400" }
                ].map((act, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className={`h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 ${act.color}`}>
                      <act.icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1 overflow-hidden">
                      <p className="text-sm font-black truncate">{act.title}</p>
                      <p className="text-[10px] text-muted-foreground font-bold truncate">{act.desc}</p>
                      <span className="text-[8px] uppercase font-black opacity-30">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full h-14 rounded-3xl border-white/10 bg-white/5 hover:bg-white/10 font-black text-xs uppercase tracking-widest">
              View Detailed Analytics <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}