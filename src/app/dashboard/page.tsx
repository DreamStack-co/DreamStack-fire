"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, Search, Calendar, Users, TrendingUp, Sparkles, Star, ShieldCheck, Zap, 
  BookOpen, Layers, CircleDollarSign, LayoutDashboard, ChevronRight, Trophy, Plus,
  User, Bell, Command
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from 'react';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';

export default function Dashboard() {
  const [collabMode, setCollabMode] = useState(false);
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

  const suggestedBounties = [
    { id: "b1", title: "Smart Contract Audit", reward: "$1,200", difficulty: "expert", company: "CyberShield" },
    { id: "b2", title: "React Performance Audit", reward: "$450", difficulty: "intermediate", company: "DevStack" }
  ];

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Sparkles className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* 1. SIDEBAR (Left) */}
      <aside className="hidden lg:flex flex-col w-72 border-r bg-card shrink-0">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3 font-black text-2xl tracking-tighter">
            <Rocket className="h-8 w-8 text-primary" />
            <span>DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-2xl font-black transition-all">
            <LayoutDashboard className="h-5 w-5" />
            Overview
          </Link>
          <Link href="/learn" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-2xl font-bold transition-colors">
            <BookOpen className="h-5 w-5" />
            Learn
          </Link>
          <Link href="/projects" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-2xl font-bold transition-colors">
            <Layers className="h-5 w-5" />
            Build
          </Link>
          <Link href="/workspace/solo" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-2xl font-bold transition-colors">
            <Sparkles className="h-5 w-5" />
            Solo
          </Link>
          <Link href="/earn" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-2xl font-bold transition-colors">
            <CircleDollarSign className="h-5 w-5" />
            Earn
          </Link>
        </nav>
        
        <div className="p-6 border-t mt-auto">
          <div className="p-4 bg-muted/40 rounded-2xl mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Collab Mode</span>
              <Switch id="collab-mode" checked={collabMode} onCheckedChange={setCollabMode} />
            </div>
            <p className="text-[10px] font-medium text-muted-foreground">
              {collabMode ? 'Open to team invites' : 'Private Solo active'}
            </p>
          </div>
          <Link href="/profile" className="flex items-center gap-4 p-3 hover:bg-muted transition-colors rounded-2xl group border border-transparent hover:border-border">
            <Avatar className="h-10 w-10 border-2 border-primary/20 group-hover:border-primary transition-colors">
              <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/48/48`} />
              <AvatarFallback className="font-bold">{user?.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black truncate">{user?.email?.split('@')[0] || 'Builder'}</span>
              <Badge className="w-fit text-[8px] font-black uppercase px-2 py-0 h-4 bg-accent text-accent-foreground">Individual</Badge>
            </div>
          </Link>
        </div>
      </aside>

      {/* 2. MAIN CONTENT (Center) */}
      <main className="flex-1 flex flex-col overflow-hidden bg-secondary/10">
        <header className="h-20 bg-card border-b px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-muted rounded-xl md:hidden">
              <Command className="h-5 w-5 text-muted-foreground" />
            </div>
            <h1 className="text-xl font-black tracking-tight">Command Hub</h1>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="rounded-full">
               <Bell className="h-5 w-5 text-muted-foreground" />
             </Button>
             <Button asChild className="rounded-full font-black px-6 shadow-lg shadow-primary/20">
                <Link href="/projects/new">
                   <Plus className="h-4 w-4 mr-2" /> Launch
                </Link>
             </Button>
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-8 md:p-12 max-w-5xl mx-auto space-y-12">
            <div className="space-y-1">
              <h2 className="text-4xl font-black tracking-tight flex items-center gap-3">
                Welcome back, {user?.email?.split('@')[0] || 'Builder'}
              </h2>
              <p className="text-muted-foreground font-bold text-lg">You have {projects?.length || 0} active ventures in development.</p>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="grid w-fit grid-cols-2 mb-8 h-12 bg-muted/50 p-1.5 rounded-xl border">
                <TabsTrigger value="active" className="font-black px-8 rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-md">Active Ventures</TabsTrigger>
                <TabsTrigger value="recommended" className="font-black px-8 rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-md">Elite Matches</TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {isProjectsLoading ? (
                    <div className="col-span-full py-20 text-center">
                      <Sparkles className="h-10 w-10 text-primary mx-auto animate-spin mb-4" />
                      <p className="font-bold text-muted-foreground">Synchronizing Forge...</p>
                    </div>
                  ) : projects && projects.length > 0 ? (
                    projects.map((p) => (
                      <Card key={p.id} className="group hover:shadow-2xl transition-all border-none shadow-xl bg-card relative overflow-hidden rounded-[2rem]">
                        <div className={`absolute top-0 left-0 h-full w-2 ${p.projectType === 'collaborative' ? 'bg-primary' : 'bg-accent'}`}></div>
                        <CardHeader className="pb-4 p-8">
                          <div className="flex justify-between items-start mb-4">
                            <Badge variant="secondary" className="font-black uppercase tracking-tighter text-[10px] px-3">{p.status}</Badge>
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                              {p.projectType === 'solo' ? <User className="h-3 w-3" /> : <Users className="h-3 w-3" />}
                              {p.projectType}
                            </div>
                          </div>
                          <CardTitle className="group-hover:text-primary transition-colors text-2xl font-black leading-tight">{p.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="px-8 pb-8">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-black text-muted-foreground uppercase">Progress</span>
                            <span className="text-xs font-black text-primary">{p.progressPercentage || 0}%</span>
                          </div>
                          <Progress value={p.progressPercentage || 0} className="h-2 rounded-full bg-muted/50" />
                        </CardContent>
                        <CardFooter className="pt-0 flex justify-between items-center bg-muted/10 p-6 px-8 rounded-b-[2rem] border-t">
                          <Button variant="default" size="sm" asChild className="h-10 w-full rounded-xl font-black shadow-lg shadow-primary/20">
                            <Link href={`/workspace/${p.id}`}>Enter Command</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <Card className="col-span-full p-20 text-center border-dashed border-4 border-muted/50 rounded-[3rem] bg-muted/5">
                      <Rocket className="h-16 w-16 text-muted-foreground/30 mx-auto mb-6" />
                      <h3 className="text-2xl font-black mb-2">No Ventures Active</h3>
                      <p className="text-muted-foreground mb-8 font-bold max-w-sm mx-auto">You haven't launched any solo or collaborative ventures yet.</p>
                      <Button asChild size="lg" className="rounded-full px-12 font-black h-14 shadow-xl">
                        <Link href="/projects/new">Launch First Venture</Link>
                      </Button>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="recommended" className="outline-none">
                 <Card className="border-dashed border-4 border-muted/50 rounded-[3rem] p-20 bg-muted/5 text-center">
                    <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-6" />
                    <h3 className="text-2xl font-black mb-2">Matching Engines Warming Up</h3>
                    <p className="text-muted-foreground font-bold max-w-sm mx-auto mb-8">We'll find new elite squads that match your verified expertise.</p>
                    <Button variant="outline" asChild className="rounded-full border-2 font-black px-12 h-14">
                      <Link href="/projects">Explore Market</Link>
                    </Button>
                 </Card>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </main>

      {/* 3. OPTIONAL RIGHT PANEL (Right) */}
      <aside className="hidden xl:flex flex-col w-96 border-l bg-card">
        <div className="p-8 border-b bg-muted/10">
           <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Venture Stats</h3>
        </div>
        <ScrollArea className="flex-1 p-8">
           <div className="space-y-10">
              <Card className="border-none shadow-xl bg-gradient-to-br from-card to-muted/20 rounded-[2rem] overflow-hidden">
                <CardHeader className="p-6">
                  <CardTitle className="text-lg font-black flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl text-primary">
                      <CircleDollarSign className="h-5 w-5" />
                    </div> 
                    Earn Pulse
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6 pt-0">
                  {suggestedBounties.map(b => (
                    <div key={b.id} className="p-4 bg-card rounded-2xl border shadow-sm group cursor-pointer hover:border-primary transition-all">
                      <div className="flex justify-between items-start mb-2">
                         <Badge variant="outline" className="text-[8px] font-black text-primary uppercase tracking-widest border-primary/20">{b.difficulty}</Badge>
                         <span className="text-md font-black text-green-600">{b.reward}</span>
                      </div>
                      <h4 className="text-sm font-black mb-1 group-hover:text-primary transition-colors">{b.title}</h4>
                      <p className="text-[10px] text-muted-foreground font-bold">{b.company}</p>
                    </div>
                  ))}
                  <Button variant="ghost" asChild className="w-full font-black text-xs text-primary hover:bg-primary/5 h-10 rounded-xl">
                    <Link href="/earn">Browse All Ops <ChevronRight className="h-4 w-4 ml-1" /></Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground border-none shadow-2xl rounded-[2rem] overflow-hidden relative">
                <div className="absolute -top-10 -right-10 h-32 w-32 bg-white/10 rounded-full blur-3xl"></div>
                <CardHeader className="p-6">
                  <CardTitle className="text-xl font-black flex items-center gap-2">
                    <Trophy className="h-6 w-6" /> Trust Tier
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 p-6 pt-0">
                  <div className="flex justify-between items-end mb-1">
                     <div className="flex flex-col">
                        <span className="text-[8px] font-black uppercase opacity-70">Reputation</span>
                        <span className="text-4xl font-black tracking-tighter">842</span>
                     </div>
                     <Badge className="bg-white/20 text-white border-none font-bold text-[10px]">+12 / wk</Badge>
                  </div>
                  <Progress value={84} className="h-1.5 bg-white/20" />
                  <div className="flex justify-between text-[8px] font-black uppercase tracking-tight opacity-70">
                    <span>Rank: #420</span>
                    <span>98.4% Quality</span>
                  </div>
                  <Button variant="secondary" asChild className="w-full rounded-xl font-black h-12 shadow-xl text-primary">
                    <Link href="/profile">View Portfolio</Link>
                  </Button>
                </CardContent>
              </Card>

              <div className="pt-8 border-t">
                 <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-6">Recent Activity</h4>
                 <div className="space-y-6">
                    <div className="flex gap-4">
                       <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                          <Zap className="h-4 w-4" />
                       </div>
                       <div className="space-y-0.5">
                          <p className="text-xs font-black">Proof Verified</p>
                          <p className="text-[10px] text-muted-foreground font-bold">NeuralNote API audit complete.</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 shrink-0">
                          <TrendingUp className="h-4 w-4" />
                       </div>
                       <div className="space-y-0.5">
                          <p className="text-xs font-black">XP Gained</p>
                          <p className="text-[10px] text-muted-foreground font-bold">Earned 500 XP for React challenge.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </ScrollArea>
      </aside>
    </div>
  );
}
