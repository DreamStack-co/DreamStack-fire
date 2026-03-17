
"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, Search, Calendar, Users, TrendingUp, Sparkles, Star, ShieldCheck, Zap, 
  BookOpen, Layers, CircleDollarSign, LayoutDashboard, ChevronRight, Trophy, Plus
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from 'react';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export default function Dashboard() {
  const [collabMode, setCollabMode] = useState(false);
  const { firestore } = useFirestore();
  const { user, isUserLoading } = useUser();

  // 1. Fetch User's Projects
  const userProjectsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'projects'),
      where(`projectMembers.${user.uid}`, '!=', null)
    );
  }, [firestore, user]);
  const { data: projects, isLoading: isProjectsLoading } = useCollection(userProjectsQuery);

  const suggestedBounties = [
    { id: "b1", title: "API Documentation Audit", reward: "$150", difficulty: "beginner", company: "DevStream" },
    { id: "b2", title: "React Performance Refactor", reward: "$500", difficulty: "advanced", company: "ScaleAI" }
  ];

  if (isUserLoading) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r bg-card shrink-0">
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Rocket className="h-6 w-6 text-primary" />
              <span>DreamStack</span>
            </Link>
          </div>
          <nav className="flex-1 px-4 space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium transition-all">
              <LayoutDashboard className="h-5 w-5" />
              Overview
            </Link>
            <Link href="/learn" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <BookOpen className="h-5 w-5" />
              Learn
            </Link>
            <Link href="/projects" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <Layers className="h-5 w-5" />
              Build
            </Link>
            <Link href="/workspace/solo" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <Sparkles className="h-5 w-5" />
              Solo
            </Link>
            <Link href="/earn" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <CircleDollarSign className="h-5 w-5" />
              Earn
            </Link>
          </nav>
          
          <div className="p-4 border-t mt-auto">
            <div className="flex items-center gap-3 p-2 bg-muted/20 rounded-xl mb-4">
              <div className="space-y-1">
                 <p className="text-[10px] font-bold text-muted-foreground uppercase">Collaboration Mode</p>
                 <div className="flex items-center gap-2">
                    <Switch id="collab-mode" checked={collabMode} onCheckedChange={setCollabMode} />
                    <Label htmlFor="collab-mode" className="text-xs">{collabMode ? 'Open' : 'Solo'}</Label>
                 </div>
              </div>
            </div>
            <Link href="/profile" className="flex items-center gap-3 p-2 hover:bg-muted transition-colors rounded-xl">
              <div className="relative">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/40/40`} />
                  <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground p-0.5 rounded-full ring-2 ring-card">
                   <Star className="h-3 w-3 fill-primary-foreground" />
                </div>
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-bold truncate">{user?.displayName || 'User'}</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Builder</span>
              </div>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
                Command Hub <Badge className="bg-gradient-to-r from-primary to-accent text-white border-none shadow-lg px-3">Elite Tier</Badge>
              </h1>
              <p className="text-muted-foreground font-medium">Welcome back, {user?.displayName || 'Builder'}. What are we launching today?</p>
            </div>
            <div className="flex gap-3">
               <Button variant="outline" asChild className="rounded-full font-bold">
                 <Link href="/earn">View Bounties</Link>
               </Button>
               <Button asChild className="rounded-full shadow-xl shadow-primary/25 h-12 px-6 font-bold">
                 <Link href="/projects/new">
                   <Plus className="h-5 w-5 mr-2" /> New Venture
                 </Link>
               </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 h-12 bg-muted/50 p-1">
                  <TabsTrigger value="active" className="font-bold">Active Ventures</TabsTrigger>
                  <TabsTrigger value="recommended" className="font-bold">Tier Matches</TabsTrigger>
                </TabsList>
                
                <TabsContent value="active" className="space-y-6 mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {isProjectsLoading ? (
                      <p>Loading projects...</p>
                    ) : projects && projects.length > 0 ? (
                      projects.map((p) => (
                        <Card key={p.id} className="group hover:shadow-xl transition-all border-none shadow-md bg-card relative overflow-hidden">
                          <div className={`absolute top-0 left-0 h-full w-1 ${p.projectType === 'collaborative' ? 'bg-primary' : 'bg-accent'}`}></div>
                          <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                              <Badge variant="secondary" className="mb-2 font-bold capitalize">{p.status}</Badge>
                              <span className="text-[10px] font-black uppercase text-muted-foreground">{p.projectType}</span>
                            </div>
                            <CardTitle className="group-hover:text-primary transition-colors text-xl font-bold">{p.title}</CardTitle>
                          </CardHeader>
                          <CardContent className="pb-6">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-bold text-muted-foreground">Venture Progress</span>
                              <span className="text-xs font-black text-primary">{p.progressPercentage}%</span>
                            </div>
                            <Progress value={p.progressPercentage} className="h-2 rounded-full" />
                          </CardContent>
                          <CardFooter className="pt-0 flex justify-between items-center text-xs text-muted-foreground border-t bg-muted/5 px-6 py-4 rounded-b-lg">
                            <div className="flex items-center gap-3">
                              <Users className="h-4 w-4" />
                              <span className="font-bold">{p.projectType === 'solo' ? 'Solo' : 'Team'}</span>
                            </div>
                            <Button variant="ghost" size="sm" asChild className="h-8 font-bold text-primary hover:bg-primary/10">
                              <Link href={`/workspace/${p.id}`}>Enter Forge</Link>
                            </Button>
                          </CardFooter>
                        </Card>
                      ))
                    ) : (
                      <Card className="col-span-full p-12 text-center border-dashed border-2">
                        <p className="text-muted-foreground mb-4">You haven't launched any ventures yet.</p>
                        <Button asChild>
                          <Link href="/projects/new">Launch First Venture</Link>
                        </Button>
                      </Card>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="recommended" className="space-y-6">
                   <Card className="border-dashed border-2">
                      <CardHeader className="text-center">
                         <CardTitle className="text-lg">Elite Matches</CardTitle>
                         <CardDescription>We'll find new projects that match your expertise.</CardDescription>
                      </CardHeader>
                      <CardFooter className="justify-center">
                         <Button variant="outline" asChild className="rounded-full">
                            <Link href="/projects">Explore Matches</Link>
                         </Button>
                      </CardFooter>
                   </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-8">
              <Card className="border-none shadow-md bg-gradient-to-br from-card to-muted/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 font-bold">
                    <CircleDollarSign className="h-5 w-5 text-primary" /> Earn Pulse
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {suggestedBounties.map(b => (
                    <div key={b.id} className="p-4 bg-card rounded-2xl border shadow-sm group cursor-pointer hover:border-primary/50 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                         <p className="text-[10px] font-black text-primary uppercase tracking-widest">{b.difficulty}</p>
                         <span className="text-xs font-bold text-green-600">{b.reward}</span>
                      </div>
                      <h4 className="text-sm font-bold mb-1">{b.title}</h4>
                      <p className="text-[10px] text-muted-foreground font-medium">Issued by {b.company}</p>
                    </div>
                  ))}
                  <Button variant="ghost" asChild className="w-full font-bold text-xs text-primary">
                    <Link href="/earn">View All Earning Ops <ChevronRight className="h-3 w-3 ml-1" /></Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground overflow-hidden relative border-none shadow-2xl">
                <div className="absolute -top-6 -right-6 h-32 w-32 bg-white/10 rounded-full blur-2xl"></div>
                <CardHeader>
                  <CardTitle className="text-xl font-black flex items-center gap-2">
                    <Trophy className="h-6 w-6 fill-white" /> Trust Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  <div className="flex justify-between items-end">
                     <span className="text-4xl font-black">842</span>
                     <span className="text-xs font-bold opacity-80">+12 this week</span>
                  </div>
                  <Progress value={84} className="h-1.5 bg-white/20" />
                  <p className="text-[10px] font-bold opacity-75 uppercase tracking-tighter">Contribution Reliability: 98%</p>
                  <Button variant="secondary" size="sm" asChild className="w-full rounded-full font-bold h-10 shadow-lg">
                    <Link href="/profile">View Contribution Ledger</Link>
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
