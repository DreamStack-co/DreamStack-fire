
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  CircleDollarSign, Search, Filter, Briefcase, Zap, Star, ShieldCheck, 
  ArrowLeft, LayoutDashboard, CircleHelp, HandCoins 
} from "lucide-react";
import Link from 'next/link';

export default function EarnPage() {
  const [filter, setFilter] = useState<'all' | 'micro' | 'bounty' | 'sponsored'>('all');

  const opportunities = [
    { id: 1, title: "Next.js UI Component Audit", reward: "$50", type: "micro-task", difficulty: "beginner", company: "StudioFlow", icon: Zap },
    { id: 2, title: "Auth Pipeline Security Refactor", reward: "$1,200", type: "bounty", difficulty: "advanced", company: "CyberShield", icon: ShieldCheck },
    { id: 3, title: "AI Model Fine-tuning Task", reward: "$450", type: "sponsored", difficulty: "intermediate", company: "NexusAI", icon: Star },
    { id: 4, title: "Logo Design System", reward: "$250", type: "bounty", difficulty: "intermediate", company: "BrandIQ", icon: HandCoins }
  ];

  const filtered = opportunities.filter(o => filter === 'all' || o.type === filter);

  return (
    <div className="min-h-screen bg-secondary/30">
       <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/dashboard">
          <ArrowLeft className="h-5 w-5 text-muted-foreground" />
          <span className="text-lg font-bold">Earn Center</span>
        </Link>
        <nav className="ml-auto flex gap-4 items-center">
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button asChild variant="secondary" size="sm" className="rounded-full">
            <Link href="/profile">My Earnings</Link>
          </Button>
        </nav>
      </header>

      <main className="container py-12 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col gap-8 mb-12">
           <div className="space-y-4">
              <h1 className="text-5xl font-black tracking-tight flex items-center gap-3">
                 Monetize Your <span className="text-primary italic">Proof.</span>
              </h1>
              <p className="text-xl text-muted-foreground font-medium max-w-2xl">
                 From micro-tasks to high-stakes bounties. Complete work, build reputation, and get paid instantly.
              </p>
           </div>

           <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                 <Input className="h-14 pl-12 rounded-2xl border-2 text-lg" placeholder="Search bounties, companies, or tech..." />
              </div>
              <div className="flex gap-2">
                 <Button 
                   variant={filter === 'all' ? 'default' : 'outline'} 
                   className="h-14 px-6 rounded-2xl font-bold"
                   onClick={() => setFilter('all')}
                 >
                   All Ops
                 </Button>
                 <Button 
                   variant={filter === 'micro' ? 'default' : 'outline'} 
                   className="h-14 px-6 rounded-2xl font-bold"
                   onClick={() => setFilter('micro')}
                 >
                   Micro
                 </Button>
                 <Button 
                   variant={filter === 'bounty' ? 'default' : 'outline'} 
                   className="h-14 px-6 rounded-2xl font-bold"
                   onClick={() => setFilter('bounty')}
                 >
                   Bounties
                 </Button>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {filtered.map(op => (
             <Card key={op.id} className="border-none shadow-lg hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 group-hover:bg-primary transition-colors"></div>
                <CardHeader className="p-6">
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                         <op.icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline" className="font-bold capitalize">{op.difficulty}</Badge>
                   </div>
                   <CardTitle className="text-xl font-black leading-tight group-hover:text-primary transition-colors">{op.title}</CardTitle>
                   <CardDescription className="font-bold text-primary flex items-center gap-1">
                      Issued by {op.company}
                   </CardDescription>
                </CardHeader>
                <CardContent className="px-6 flex-1">
                   <div className="p-4 bg-muted/50 rounded-2xl border flex items-center justify-between">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-black uppercase text-muted-foreground">Reward</span>
                         <span className="text-xl font-black text-foreground">{op.reward}</span>
                      </div>
                      <div className="flex flex-col text-right">
                         <span className="text-[10px] font-black uppercase text-muted-foreground">Type</span>
                         <span className="text-xs font-bold capitalize">{op.type}</span>
                      </div>
                   </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                   <Button className="w-full h-12 rounded-xl font-bold shadow-lg shadow-primary/20">Claim Bounty</Button>
                </CardFooter>
             </Card>
           ))}
        </div>

        <div className="mt-20 p-12 bg-card border-2 border-dashed rounded-[3rem] text-center max-w-4xl mx-auto">
           <div className="h-16 w-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CircleHelp className="h-8 w-8 text-muted-foreground" />
           </div>
           <h2 className="text-3xl font-black mb-4">Want to issue a Bounty?</h2>
           <p className="text-muted-foreground font-medium mb-8">
              Hire from our pool of AI-verified elite builders. Scale your project faster with targeted micro-tasks.
           </p>
           <Button variant="outline" size="lg" className="rounded-full px-12 border-2 font-bold h-14">Become an Issuer</Button>
        </div>
      </main>
    </div>
  );
}
