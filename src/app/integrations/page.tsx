
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, Github, MessageCircle, Phone, Slack, 
  Linkedin, Twitter, Globe, Zap, ShieldCheck, 
  Unlink, Link2, Loader2, Command, Activity, Cpu
} from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { syncIntegration, disconnectIntegration, type IntegrationProvider } from '@/lib/integration-service';
import { toast } from '@/hooks/use-toast';

export default function IntegrationsPage() {
  const { user } = useUser();
  const { firestore } = useFirestore();
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  const integrationsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'integrations');
  }, [firestore, user]);
  const { data: activeIntegrations, isLoading } = useCollection(integrationsQuery);

  const availableIntegrations = [
    { id: 'github', icon: Github, label: 'GitHub', desc: 'Codebase auditing and architectural review.', color: 'text-white', bg: 'bg-white/10' },
    { id: 'discord', icon: MessageCircle, label: 'Discord', desc: 'Neural signal broadcasting via Webhooks.', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
    { id: 'whatsapp', icon: Phone, label: 'WhatsApp', desc: 'Mobile mission audits and tactical bursts.', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { id: 'slack', icon: Slack, label: 'Slack', desc: 'Enterprise-grade mission synchronization.', color: 'text-pink-400', bg: 'bg-pink-400/10' },
    { id: 'linkedin', icon: Linkedin, label: 'LinkedIn', desc: 'Professional venture broadcasting.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'twitter', icon: Twitter, label: 'X (Twitter)', desc: 'High-velocity market signals.', color: 'text-sky-400', bg: 'bg-sky-400/10' },
  ];

  const handleToggleIntegration = async (provider: IntegrationProvider, isConnected: boolean) => {
    if (!firestore || !user) return;
    setIsSyncing(provider);
    try {
      if (isConnected) {
        await disconnectIntegration(firestore, user.uid, provider);
        toast({ title: "Node Terminated", description: `The ${provider} handshake has been removed.` });
      } else {
        const mockConfig = { status: 'active', timestamp: Date.now() };
        await syncIntegration(firestore, user.uid, provider, mockConfig);
        toast({ title: "Node Synchronized", description: `Elite connection to ${provider} is now active.` });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Handshake Failed", description: "Could not establish network node connection." });
    } finally {
      setIsSyncing(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202]">
      {/* ELITE HEADER */}
      <header className="h-24 border-b border-white/[0.05] px-10 flex items-center justify-between backdrop-blur-3xl sticky top-0 bg-black/40 z-50">
        <div className="flex items-center gap-8">
           <Link href="/dashboard" className="p-3 hover:bg-white/[0.05] rounded-full transition-all text-muted-foreground hover:text-white border border-transparent hover:border-white/10 group">
             <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
           </Link>
           <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tighter text-white/90 flex items-center gap-4">
               Integration Hub
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">Neural Network v2.1.0</p>
           </div>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3 bg-white/[0.03] px-5 py-2 rounded-full border border-white/[0.05]">
              <Activity className="h-4 w-4 text-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/70">System Online</span>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-20 px-8 space-y-24">
        {/* HERO SECTION */}
        <section className="relative p-16 rounded-[4rem] bg-white/[0.01] border border-white/[0.05] overflow-hidden group">
           <div className="absolute top-0 right-0 p-16 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <Globe className="h-64 w-64" />
           </div>
           <div className="relative z-10 space-y-6 max-w-2xl">
              <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary text-[10px] font-black tracking-widest uppercase mb-4">
                 <Zap className="h-3 w-3 mr-2 fill-primary" /> Active Logic Layer
              </Badge>
              <h1 className="text-6xl font-black tracking-tighter text-white/95">Network Extensions.</h1>
              <p className="text-2xl text-muted-foreground font-bold opacity-60 leading-relaxed">
                 Expand your venture’s intelligence by connecting third-party specialized nodes to the DreamStack core.
              </p>
           </div>
        </section>

        {/* INTEGRATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {isLoading ? (
            <div className="col-span-full py-48 text-center glass-card rounded-[4rem] border-dashed">
               <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto opacity-20" />
            </div>
          ) : (
            availableIntegrations.map((int) => {
              const isConnected = activeIntegrations?.some(ai => ai.provider === int.id);
              const isBusy = isSyncing === int.id;

              return (
                <Card key={int.id} className={`glass-card border-none rounded-[3.5rem] p-10 flex flex-col justify-between group transition-all duration-700 ${isConnected ? 'bg-primary/[0.03] border-primary/20 shadow-[0_0_50px_rgba(83,54,226,0.1)]' : 'hover:bg-white/[0.05]'}`}>
                  <div className="space-y-10">
                    <div className="flex justify-between items-start">
                       <div className={`h-16 w-16 rounded-[1.5rem] ${int.bg} flex items-center justify-center ${int.color} group-hover:scale-110 transition-transform shadow-2xl`}>
                          <int.icon className="h-8 w-8" />
                       </div>
                       <Badge variant="outline" className={`font-black uppercase text-[9px] tracking-widest px-4 py-1.5 rounded-full border-white/10 ${isConnected ? 'text-primary border-primary/40 bg-primary/5' : 'text-muted-foreground opacity-40'}`}>
                          {isConnected ? 'Node Active' : 'Offline'}
                       </Badge>
                    </div>
                    
                    <div className="space-y-3">
                       <h3 className="text-3xl font-black text-white/95">{int.label}</h3>
                       <p className="text-lg font-bold text-muted-foreground opacity-60 leading-relaxed line-clamp-2">
                         {int.desc}
                       </p>
                    </div>

                    <div className="flex items-center gap-4 py-4 border-y border-white/[0.05]">
                       <div className="h-2 w-2 rounded-full bg-primary/40" />
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-40">Security Handshake Enabled</span>
                    </div>
                  </div>

                  <CardFooter className="p-0 mt-12 pt-8">
                    <Button 
                      variant={isConnected ? "outline" : "default"}
                      className={`w-full h-16 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl transition-all ${isConnected ? 'border-destructive/20 text-destructive hover:bg-destructive/10' : 'bg-primary shadow-primary/30 hover:scale-[1.03] active:scale-95'}`}
                      onClick={() => handleToggleIntegration(int.id as IntegrationProvider, !!isConnected)}
                      disabled={isBusy}
                    >
                      {isBusy ? <Loader2 className="h-5 w-5 animate-spin" /> : (isConnected ? <><Unlink className="h-4 w-4 mr-3" /> Terminate Node</> : <><Link2 className="h-4 w-4 mr-3" /> Initialize Handshake</>)}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })
          )}
        </div>

        {/* SYSTEM STATUS PANEL */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <Card className="border-none bg-primary text-primary-foreground p-16 rounded-[4rem] shadow-2xl overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-16 opacity-10 group-hover:scale-110 transition-transform duration-700">
                 <Cpu className="h-64 w-64 fill-white" />
              </div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-5xl font-black tracking-tighter">Unified <br />Signal Pulse</h2>
                <p className="text-xl font-bold opacity-80 leading-relaxed max-w-md">
                   Every linked node increases your venture’s intelligence throughput. Automate mission alerts and tactical broadcasts across the network.
                </p>
                <Button variant="secondary" size="lg" className="rounded-full px-12 h-16 font-black text-lg shadow-2xl hover:scale-105 transition-all">View Protocol Docs</Button>
              </div>
           </Card>
           
           <div className="space-y-10 pl-4">
              <h3 className="text-3xl font-black text-white/90">Infrastructure Telemetry</h3>
              <div className="space-y-6">
                 {[
                   { icon: ShieldCheck, title: "Owner-Encrypted Keys", desc: "All API signals and webhook payloads are stored on your private, isolated ledger node." },
                   { icon: Activity, title: "Real-time Sync", desc: "Status indicators reflect the actual operational state of the network handshake." }
                 ].map((item, i) => (
                   <div key={i} className="flex gap-6 p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] shadow-xl">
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
        </section>
      </main>
    </div>
  );
}
