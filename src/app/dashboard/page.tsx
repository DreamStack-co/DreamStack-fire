
"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Calendar, Users, Rocket, TrendingUp, Sparkles, UserCircle, Star, ShieldCheck, Zap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from 'react';

export default function Dashboard() {
  const [collabMode, setCollabMode] = useState(false);

  const myProjects = [
    { id: 1, name: "EcoTrack AI", role: "Owner", progress: 65, team: 4, type: "Team Venture" },
    { id: 2, name: "NeuralNote Solo", role: "Solo Architect", progress: 85, team: 1, type: "Solo Pursuit" }
  ];

  const suggestedProjects = [
    { id: 3, name: "HyperLocal Delivery", description: "Drone based delivery for students", tags: ["Backend", "Python"], author: "Alex Chen", elite: true },
    { id: 4, name: "MusicMind", description: "AI music generator based on mood", tags: ["AI", "React"], author: "Sarah J.", elite: false }
  ];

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
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              <Sparkles className="h-5 w-5" />
              Overview
            </Link>
            <Link href="/projects" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <Search className="h-5 w-5" />
              Discover
            </Link>
            <Link href="/profile" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <UserCircle className="h-5 w-5" />
              My Elite Proof
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <TrendingUp className="h-5 w-5" />
              Venture Metrics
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
            <div className="flex items-center gap-3 p-2">
              <div className="relative">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src="https://picsum.photos/seed/elite-builder/40/40" />
                  <AvatarFallback>JM</AvatarFallback>
                </Avatar>
                <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground p-0.5 rounded-full ring-2 ring-card">
                   <Star className="h-3 w-3 fill-primary-foreground" />
                </div>
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-bold truncate">Jason Miller</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Elite Individual</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
                Forge Command <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-none shadow-lg">Elite v2</Badge>
              </h1>
              <p className="text-muted-foreground font-medium">Your solo project "NeuralNote" reached 85% completion. Ready to scale?</p>
            </div>
            <Button asChild className="rounded-full shadow-xl shadow-primary/25 h-12 px-6 font-bold">
              <Link href="/projects/new">
                <Plus className="h-5 w-5 mr-2" /> Launch New Venture
              </Link>
            </Button>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Tabs defaultValue="my-active" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 h-12 bg-muted/50 p-1">
                  <TabsTrigger value="my-active" className="font-bold">Active Ventures</TabsTrigger>
                  <TabsTrigger value="for-me" className="font-bold">Elite Recommendations</TabsTrigger>
                </TabsList>
                
                <TabsContent value="my-active" className="space-y-6 mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {myProjects.map((p) => (
                      <Card key={p.id} className="group hover:shadow-xl transition-all border-none shadow-md bg-card relative overflow-hidden">
                        <div className={`absolute top-0 left-0 h-full w-1 ${p.team > 1 ? 'bg-primary' : 'bg-accent'}`}></div>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <Badge variant="secondary" className="mb-2 font-bold">{p.type}</Badge>
                            <span className="text-[10px] font-black uppercase text-muted-foreground">{p.role}</span>
                          </div>
                          <CardTitle className="group-hover:text-primary transition-colors text-xl font-bold">{p.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="pb-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-muted-foreground">Completion</span>
                            <span className="text-xs font-black text-primary">{p.progress}%</span>
                          </div>
                          <Progress value={p.progress} className="h-2 rounded-full" />
                        </CardContent>
                        <CardFooter className="pt-0 flex justify-between items-center text-xs text-muted-foreground border-t bg-muted/5 px-6 py-4 rounded-b-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                               {[...Array(p.team)].map((_, i) => (
                                 <div key={i} className="h-5 w-5 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[8px] font-bold">
                                   {i === 0 ? 'JM' : '+'}
                                 </div>
                               ))}
                            </div>
                            <span className="font-bold">{p.team === 1 ? 'Solo' : `${p.team} members`}</span>
                          </div>
                          <Button variant="ghost" size="sm" asChild className="h-8 font-bold text-primary hover:bg-primary/10">
                            <Link href={`/workspace/${p.id}`}>Enter Workspace</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="for-me" className="space-y-6 mt-0">
                  {suggestedProjects.map((p) => (
                    <Card key={p.id} className="hover:shadow-xl transition-all border-none shadow-md overflow-hidden group">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between">
                          <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">{p.name}</CardTitle>
                          {p.elite && (
                            <Badge className="bg-primary/10 text-primary border-none font-black text-[10px] flex gap-1 items-center">
                              <Star className="h-3 w-3 fill-primary" /> Elite Featured
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="font-medium">{p.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map(t => <Badge key={t} variant="secondary" className="px-3 py-1 font-bold">{t}</Badge>)}
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between items-center border-t py-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8 border-2 border-primary/20">
                            <AvatarImage src={`https://picsum.photos/seed/${p.author}/32/32`} />
                            <AvatarFallback>{p.author[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                             <span className="text-xs font-bold leading-none">{p.author}</span>
                             <span className="text-[10px] text-muted-foreground">Elite Builder</span>
                          </div>
                        </div>
                        <Button size="sm" variant="default" className="rounded-full px-6 font-bold shadow-lg shadow-primary/10">Request to Collaborate</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-8">
              <Card className="border-none shadow-md bg-gradient-to-br from-card to-muted/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 font-bold">
                    <Calendar className="h-5 w-5 text-primary" /> Next Milestone
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-card rounded-2xl border shadow-sm relative group cursor-pointer hover:border-primary/50 transition-colors">
                    <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Due Tomorrow</p>
                    <h4 className="text-sm font-bold mb-2">Alpha Launch • NeuralNote</h4>
                    <Progress value={85} className="h-1 mb-2" />
                    <p className="text-[10px] text-muted-foreground font-medium">Finalize vector DB embedding logic.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground overflow-hidden relative border-none shadow-2xl">
                <div className="absolute -top-6 -right-6 h-32 w-32 bg-white/10 rounded-full blur-2xl"></div>
                <CardHeader>
                  <CardTitle className="text-xl font-black flex items-center gap-2">
                    <Zap className="h-6 w-6 fill-white" /> Elite Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                  <p className="text-sm font-medium opacity-90 leading-relaxed">
                    You've achieved <strong>Elite v2</strong>. Your solo profile is currently appearing in <strong>24% more searches</strong>.
                  </p>
                  <div className="flex gap-2">
                     <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-3/4"></div>
                     </div>
                  </div>
                  <p className="text-[10px] font-bold opacity-75">1,200 EXP to v3 Master Architect</p>
                  <Button variant="secondary" size="sm" asChild className="w-full rounded-full font-bold h-10 shadow-lg">
                    <Link href="/profile">Enhance My Proof</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-dashed border-2">
                <CardHeader className="text-center">
                  <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Network Pulse</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center pb-8">
                   <div className="flex -space-x-3">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="h-10 w-10 rounded-full border-4 border-background bg-muted flex items-center justify-center overflow-hidden">
                           <AvatarImage src={`https://picsum.photos/seed/face${i}/40/40`} />
                        </div>
                      ))}
                      <div className="h-10 w-10 rounded-full border-4 border-background bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">
                        +82
                      </div>
                   </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
