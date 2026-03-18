
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, BrainCircuit, Star, Zap, Trophy, ShieldCheck, 
  ArrowLeft, Search, GraduationCap, ChevronRight,
  FileUser, PenTool, CodeXml, Sparkles, Rocket
} from "lucide-react";
import Link from 'next/link';

export default function LearnPage() {
  const [level, setLevel] = useState<'all' | 'beginner' | 'intermediate' | 'expert'>('all');

  const tools = [
    { 
      id: "resume", 
      title: "Resume Architect", 
      desc: "AI-powered career ledger generation with verified proof integration.", 
      icon: FileUser,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      path: "/tools/resume"
    },
    { 
      id: "content", 
      title: "Content Forge", 
      desc: "Generate high-stakes marketing and strategic content for your ventures.", 
      icon: PenTool,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      path: "/tools/content"
    },
    { 
      id: "code", 
      title: "Code Intelligence", 
      desc: "Real-time logic auditing and boilerplate generation for elite builders.", 
      icon: CodeXml,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      path: "/tools/code"
    }
  ];

  const challenges = [
    { id: 1, title: "React Hooks Deep Dive", difficulty: "intermediate", xp: 500, time: "15 min", icon: BrainCircuit },
    { id: 2, title: "Introduction to LLMs", difficulty: "beginner", xp: 250, time: "10 min", icon: BookOpen },
    { id: 3, title: "Next.js 15 Server Actions", difficulty: "expert", xp: 1200, time: "45 min", icon: Zap },
    { id: 4, title: "Tailwind Component Design", difficulty: "beginner", xp: 300, time: "20 min", icon: Star }
  ];

  const filtered = challenges.filter(c => level === 'all' || c.difficulty === level);

  return (
    <div className="min-h-screen bg-[#020202]">
       <header className="px-8 lg:px-12 h-20 flex items-center border-b border-white/[0.05] bg-black/40 backdrop-blur-2xl sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-4 group" href="/dashboard">
          <div className="bg-primary/20 p-2 rounded-xl group-hover:scale-110 transition-transform">
            <ArrowLeft className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white/90">AI Laboratory</span>
        </Link>
        <div className="ml-auto flex items-center gap-6">
           <div className="flex items-center gap-3 bg-white/[0.03] px-5 py-2 rounded-full border border-white/[0.05]">
              <Trophy className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-black tracking-widest text-white/70">12,400 XP</span>
           </div>
        </div>
      </header>

      <main className="container py-20 px-6 max-w-7xl mx-auto space-y-32">
        {/* LABORATORY TOOLS SECTION */}
        <div className="space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tighter flex items-center gap-4 text-white/90">
              <Sparkles className="h-8 w-8 text-primary" /> AI Command Tools
            </h2>
            <p className="text-xl text-muted-foreground font-bold opacity-60 max-w-2xl">
              Specialized generators designed to accelerate the venture building process for elite individuals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {tools.map((tool) => (
              <Card key={tool.id} className="glass-card border-none rounded-[3rem] p-4 group hover:scale-[1.03] transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <tool.icon className="h-24 w-24" />
                </div>
                <CardHeader className="p-10 pb-6">
                  <div className={`h-16 w-16 rounded-[1.5rem] ${tool.bg} flex items-center justify-center mb-8 shadow-2xl transition-all group-hover:scale-110`}>
                    <tool.icon className={`h-8 w-8 ${tool.color}`} />
                  </div>
                  <CardTitle className="text-2xl font-black text-white group-hover:text-primary transition-colors">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-10 pt-0">
                  <p className="text-muted-foreground font-bold text-lg leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
                    {tool.desc}
                  </p>
                </CardContent>
                <CardFooter className="p-10 pt-0">
                  <Button asChild className="w-full h-14 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-xl shadow-primary/10 hover:shadow-primary/30 transition-all">
                    <Link href={tool.path}>Launch Protocol</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* CHALLENGES SECTION */}
        <div className="space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12">
             <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter text-white/90">Identity Upgrade</h2>
                <p className="text-xl text-muted-foreground font-bold opacity-60 max-w-2xl">
                   Verify your expertise through AI-driven challenges to unlock higher mission tiers.
                </p>
             </div>
             <div className="flex gap-2 p-1.5 bg-white/[0.02] rounded-[1.5rem] border border-white/[0.05] backdrop-blur-xl">
                {['all', 'beginner', 'intermediate', 'expert'].map((lvl) => (
                  <Button 
                    key={lvl}
                    variant={level === lvl ? 'secondary' : 'ghost'} 
                    size="sm" 
                    className="rounded-[1.25rem] font-black text-[10px] uppercase tracking-widest h-10 px-6 transition-all" 
                    onClick={() => setLevel(lvl as any)}
                  >
                    {lvl === 'intermediate' ? 'Mid' : lvl}
                  </Button>
                ))}
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {filtered.map(c => (
               <Card key={c.id} className="glass-card border-none rounded-[2.5rem] group cursor-pointer overflow-hidden flex flex-col hover:bg-white/[0.05] transition-all duration-500">
                  <CardHeader className="p-8 pb-4">
                     <div className="h-14 w-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-6">
                        <c.icon className="h-7 w-7" />
                     </div>
                     <CardTitle className="text-xl font-black leading-tight text-white/90 group-hover:text-primary transition-colors">{c.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 flex-1 space-y-6">
                     <div className="flex justify-between items-center">
                        <Badge variant="outline" className="font-black text-[10px] uppercase tracking-widest border-white/10 text-muted-foreground">{c.difficulty}</Badge>
                        <span className="text-[10px] font-black text-muted-foreground opacity-40 uppercase tracking-widest">{c.time}</span>
                     </div>
                     <div className="flex items-center gap-3 text-primary font-black text-xs uppercase tracking-widest">
                        <Trophy className="h-4 w-4" /> {c.xp} XP
                     </div>
                  </CardContent>
                  <CardFooter className="p-8 pt-0">
                     <Button asChild variant="outline" className="w-full h-12 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] border-white/10 bg-white/[0.02] group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                        <Link href={`/verify-skill/${c.title.split(' ')[0]}`}>Initialize Test</Link>
                     </Button>
                  </CardFooter>
               </Card>
             ))}
          </div>
        </div>

        {/* CERTIFICATION PROMPT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <Card className="border-none bg-primary text-primary-foreground p-16 rounded-[4rem] shadow-2xl overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-16 opacity-10 group-hover:scale-110 transition-transform duration-700">
                 <GraduationCap className="h-64 w-64" />
              </div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-5xl font-black tracking-tighter">Elite <br />Certification</h2>
                <p className="text-xl font-bold opacity-80 leading-relaxed max-w-md">
                   Pass the "Senior Architect" audit to receive your permanent on-chain certificate and priority access to $1,000+ high-stakes bounties.
                </p>
                <Button variant="secondary" size="lg" className="rounded-full px-12 h-16 font-black text-lg shadow-2xl hover:scale-105 active:scale-95 transition-all">Request Architecture Audit</Button>
              </div>
           </Card>
           
           <div className="space-y-10 pl-4">
              <h3 className="text-3xl font-black text-white/90">The Forge Protocol</h3>
              <div className="space-y-6">
                 {[
                   { icon: ShieldCheck, title: "Verified Expertise", desc: "Every completed challenge is recorded on your AI-audited proof ledger." },
                   { icon: Zap, title: "Instant Evolution", desc: "Unlock professional tiers that increase your visibility to institutional partners." }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-6 p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] shadow-xl hover:bg-white/[0.04] transition-all">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                         <h4 className="font-black text-xl text-white/90">{item.title}</h4>
                         <p className="text-muted-foreground font-bold leading-relaxed opacity-60">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
