
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, BrainCircuit, Star, Zap, Trophy, ShieldCheck, 
  ArrowLeft, Search, GraduationCap, ChevronRight 
} from "lucide-react";
import Link from 'next/link';

export default function LearnPage() {
  const [level, setLevel] = useState<'all' | 'beginner' | 'intermediate' | 'expert'>('all');

  const challenges = [
    { id: 1, title: "React Hooks Deep Dive", difficulty: "intermediate", xp: 500, time: "15 min", icon: BrainCircuit },
    { id: 2, title: "Introduction to LLMs", difficulty: "beginner", xp: 250, time: "10 min", icon: BookOpen },
    { id: 3, title: "Next.js 15 Server Actions", difficulty: "expert", xp: 1200, time: "45 min", icon: Zap },
    { id: 4, title: "Tailwind Component Design", difficulty: "beginner", xp: 300, time: "20 min", icon: Star }
  ];

  const filtered = challenges.filter(c => level === 'all' || c.difficulty === level);

  return (
    <div className="min-h-screen bg-slate-50">
       <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/dashboard">
          <ArrowLeft className="h-5 w-5 text-muted-foreground" />
          <span className="text-lg font-bold">Learning Path</span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
           <div className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full border">
              <Trophy className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-black">12,400 XP</span>
           </div>
        </div>
      </header>

      <main className="container py-12 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
           <div className="space-y-4">
              <h1 className="text-5xl font-black tracking-tight">Upgrade Your <span className="text-primary italic">Identity.</span></h1>
              <p className="text-xl text-muted-foreground font-medium max-w-xl">
                 Take AI-driven challenges to verify your skills and unlock higher earning opportunities.
              </p>
           </div>
           <div className="flex gap-2 p-1 bg-muted rounded-2xl border-2">
              <Button variant={level === 'all' ? 'secondary' : 'ghost'} size="sm" className="rounded-xl font-bold" onClick={() => setLevel('all')}>All</Button>
              <Button variant={level === 'beginner' ? 'secondary' : 'ghost'} size="sm" className="rounded-xl font-bold" onClick={() => setLevel('beginner')}>Beginner</Button>
              <Button variant={level === 'intermediate' ? 'secondary' : 'ghost'} size="sm" className="rounded-xl font-bold" onClick={() => setLevel('intermediate')}>Mid</Button>
              <Button variant={level === 'expert' ? 'secondary' : 'ghost'} size="sm" className="rounded-xl font-bold" onClick={() => setLevel('expert')}>Expert</Button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {filtered.map(c => (
             <Card key={c.id} className="border-none shadow-md hover:shadow-xl transition-all group cursor-pointer overflow-hidden flex flex-col">
                <CardHeader className="p-6 pb-2">
                   <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-4">
                      <c.icon className="h-6 w-6" />
                   </div>
                   <CardTitle className="text-lg font-black leading-tight group-hover:text-primary transition-colors">{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-6 flex-1">
                   <div className="flex justify-between items-center mb-4">
                      <Badge variant="secondary" className="font-bold capitalize">{c.difficulty}</Badge>
                      <span className="text-xs font-bold text-muted-foreground">{c.time}</span>
                   </div>
                   <div className="flex items-center gap-2 text-primary font-black text-sm">
                      <Trophy className="h-4 w-4" /> {c.xp} XP
                   </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                   <Button asChild variant="outline" className="w-full rounded-xl font-bold border-2 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                      <Link href={`/verify-skill/${c.title.split(' ')[0]}`}>Start Test</Link>
                   </Button>
                </CardFooter>
             </Card>
           ))}
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <Card className="border-none bg-primary text-primary-foreground p-10 rounded-[3rem] shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-10 opacity-10">
                 <GraduationCap className="h-48 w-48" />
              </div>
              <h2 className="text-4xl font-black mb-6 relative z-10">Elite Certification</h2>
              <p className="text-lg font-medium opacity-90 mb-8 relative z-10">
                 Pass the "Senior Architect" challenge to receive your permanent on-chain certificate and priority access to $1,000+ bounties.
              </p>
              <Button variant="secondary" size="lg" className="rounded-full px-10 h-14 font-black text-lg shadow-xl relative z-10">Request Audit</Button>
           </Card>
           <div className="space-y-6">
              <h3 className="text-2xl font-black">Why Learn on DreamStack?</h3>
              <div className="space-y-4">
                 <div className="flex gap-4 p-4 rounded-2xl bg-white border shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
                    <div>
                       <h4 className="font-bold">Verified Expertise</h4>
                       <p className="text-sm text-muted-foreground">Every challenge completed adds to your AI-audited proof ledger.</p>
                    </div>
                 </div>
                 <div className="flex gap-4 p-4 rounded-2xl bg-white border shadow-sm">
                    <Zap className="h-6 w-6 text-primary shrink-0" />
                    <div>
                       <h4 className="font-bold">Instant Level Up</h4>
                       <p className="text-sm text-muted-foreground">Unlock professional tiers that increase your visibility to institutional partners.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
