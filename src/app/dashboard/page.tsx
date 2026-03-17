"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, Search, Calendar, Users, TrendingUp, Sparkles, Star, ShieldCheck, Zap, 
  BookOpen, Layers, CircleDollarSign, LayoutDashboard, ChevronRight, Trophy, Plus,
  User
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from 'react';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';

export default function Dashboard() {
  const [collabMode, setCollabMode] = useState(false);
  const { firestore } = useFirestore();
  const { user, isUserLoading } = useUser();

  // 1. Fetch User's Projects in Real-Time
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
    <div className="min-h-screen bg-background">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-72 border-r bg-card shrink-0">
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
                <span className="text-[10px] font-black uppercase text-muted-foreground">Collaboration Mode</span>
                <Switch id="collab-mode" checked={collabMode} onCheckedChange={setCollabMode} />
              </div>
              <p className="text-[10px] font-medium text-muted-foreground">
                {collabMode ? 'Open to team invites' : 'Private Solo mode active'}
              </p>
            </div>
            <Link href="/profile" className="flex items-center gap-4 p-3 hover:bg-muted transition-colors rounded-2xl group border border-transparent hover:border-border">
              <div className="relative">
                <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary transition-colors">
                  <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/48/48`} />
                  <AvatarFallback className="font-bold">{user?.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                </Avatar>
                <div className="absolute -top-1 -right-1 bg-primary p-1 rounded-full ring-2 ring-card shadow-lg">
                   <Star className="h-3 w-3 fill-white text-white" />
                </div>
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-black truncate">{user?.email?.split('@')[0] || 'Builder'}</span>
                <Badge className="w-fit text-[8px] font-black uppercase px-2 py-0 h-4 bg-accent text-accent-foreground">Individual</Badge>
              </div>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-12">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="space-y-1">
              <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
                Command Hub <Badge className="bg-gradient-to-r from-primary to-accent text-white border-none shadow-xl px-4 py-1 font-black">Elite v2</Badge>
              </h1>
              <p className="text-muted-foreground font-bold text-lg">What are we launching today, {user?.email?.split('@')[0] || 'Builder'}?</p>
            </div>
            <div className="flex gap-4">
               <Button variant="outline" asChild className="rounded-full font-black border-2 h-14 px-8">
                 <Link href="/earn">Earn Portal</Link>
               </Button>
               <Button asChild className="rounded-full shadow-2xl shadow-primary/30 h-16 px-10 font-black text-lg hover:scale-105 transition-all">
                 <Link href="/projects/new">
                   <Plus className="h-6 w-6 mr-2" /> Launch Venture
                 </Link>
               </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            <div className="xl:col-span-2 space-y-10">
              <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-fit grid-cols-2 mb-8 h-14 bg-muted/50 p-1.5 rounded-2xl border">
                  <TabsTrigger value="active" className="font-black px-10 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-lg">Active Ventures</TabsTrigger>
                  <TabsTrigger value="recommended" className="font-black px-10 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-lg">Elite Matches</TabsTrigger>
                </TabsList>
                
                <TabsContent value="active" className="space-y-8 mt-0 outline-none">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
                              <span className="text-xs font-black text-muted-foreground uppercase">Launch Progress</span>
                              <span className="text-xs font-black text-primary">{p.progressPercentage || 0}%</span>
                            </div>
                            <Progress value={p.progressPercentage || 0} className="h-3 rounded-full bg-muted/50" />
                          </CardContent>
                          <CardFooter className="pt-0 flex justify-between items-center bg-muted/10 p-6 px-8 rounded-b-[2rem] border-t">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span className="text-[10px] font-bold text-muted-foreground">Live Workspace</span>
                            </div>
                            <Button variant="default" size="sm" asChild className="h-10 rounded-xl font-black px-6 shadow-lg shadow-primary/20">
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

                <TabsContent value="recommended" className="space-y-8 outline-none">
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

            <div className="space-y-10">
              <Card className="border-none shadow-2xl bg-gradient-to-br from-card to-muted/20 rounded-[2.5rem] overflow-hidden">
                <CardHeader className="p-8">
                  <CardTitle className="text-xl font-black flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl text-primary">
                      <CircleDollarSign className="h-6 w-6" />
                    </div> 
                    Earn Pulse
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 p-8 pt-0">
                  {suggestedBounties.map(b => (
                    <div key={b.id} className="p-5 bg-card rounded-3xl border shadow-sm group cursor-pointer hover:border-primary transition-all hover:scale-[1.02]">
                      <div className="flex justify-between items-start mb-3">
                         <Badge variant="outline" className="text-[10px] font-black text-primary uppercase tracking-widest border-primary/20">{b.difficulty}</Badge>
                         <span className="text-lg font-black text-green-600">{b.reward}</span>
                      </div>
                      <h4 className="text-md font-black mb-1 group-hover:text-primary transition-colors">{b.title}</h4>
                      <p className="text-xs text-muted-foreground font-bold">Issued by {b.company}</p>
                    </div>
                  ))}
                  <Button variant="ghost" asChild className="w-full font-black text-sm text-primary hover:bg-primary/5 h-12 rounded-xl">
                    <Link href="/earn">Browse All Earning Ops <ChevronRight className="h-4 w-4 ml-1" /></Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground overflow-hidden relative border-none shadow-[0_32px_64px_-16px_rgba(var(--primary),0.4)] rounded-[2.5rem]">
                <div className="absolute -top-10 -right-10 h-40 w-40 bg-white/10 rounded-full blur-3xl"></div>
                <CardHeader className="p-8">
                  <CardTitle className="text-2xl font-black flex items-center gap-3">
                    <Trophy className="h-8 w-8 fill-white text-primary" /> Trust Tier
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 p-8 pt-0 relative z-10">
                  <div className="flex justify-between items-end mb-2">
                     <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase opacity-70">Reputation Pulse</span>
                        <span className="text-5xl font-black tracking-tighter">842</span>
                     </div>
                     <Badge className="bg-white/20 text-white border-none font-bold text-xs">+12 / wk</Badge>
                  </div>
                  <Progress value={84} className="h-2 bg-white/20" />
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-tight opacity-70">
                    <span>Contribution: 98.4%</span>
                    <span>Rank: #420</span>
                  </div>
                  <Button variant="secondary" size="lg" asChild className="w-full rounded-2xl font-black h-14 shadow-2xl text-primary">
                    <Link href="/profile">View Ledger</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}