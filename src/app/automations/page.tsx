
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Zap, Plus, ArrowLeft, Trash2, Settings2, Play, Pause, 
  MessageCircle, Phone, Github, Share2, Rocket, BrainCircuit,
  Command, Loader2, Sparkles, ChevronRight, Activity, ShieldCheck
} from "lucide-react";
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { createAutomation, toggleAutomation, deleteAutomation, type TriggerType, type ActionType } from '@/lib/automation-service';
import { toast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AutomationHub() {
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [isCreating, setIsCreating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newName, setNewName] = useState("");
  const [trigger, setTrigger] = useState<TriggerType>("task_completed");
  const [action, setAction] = useState<ActionType>("discord_notify");

  const automationsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'automations'), orderBy('createdAt', 'desc'));
  }, [firestore, user]);
  const { data: automations, isLoading } = useCollection(automationsQuery);

  const handleCreate = async () => {
    if (!firestore || !user || !newName) return;
    setIsCreating(true);
    try {
      await createAutomation(firestore, user.uid, {
        name: newName,
        trigger: { type: trigger },
        action: { type: action },
        isActive: true
      });
      toast({ title: "Workflow Initialized", description: "New neural automation has been minted." });
      setIsModalOpen(false);
      setNewName("");
    } catch (e) {
      toast({ variant: "destructive", title: "Minting Failed", description: "Could not authorize automation creation." });
    } finally {
      setIsCreating(false);
    }
  };

  const handleToggle = async (id: string, status: boolean) => {
    if (!firestore || !user) return;
    try {
      await toggleAutomation(firestore, user.uid, id, status);
      toast({ title: status ? "Node Activated" : "Node Suspended", description: `Automation flow is now ${status ? 'online' : 'offline'}.` });
    } catch (e) {
      toast({ variant: "destructive", title: "Status Update Failed" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !user) return;
    try {
      await deleteAutomation(firestore, user.uid, id);
      toast({ title: "Node Terminated", description: "Automation workflow has been removed from the ledger." });
    } catch (e) {
      toast({ variant: "destructive", title: "Termination Failed" });
    }
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'discord_notify': return MessageCircle;
      case 'whatsapp_signal': return Phone;
      case 'social_broadcast': return Share2;
      case 'task_completed': return ShieldCheck;
      case 'project_launched': return Rocket;
      default: return Zap;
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
               Automation Hub
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">Neural Protocol Engine v1.2.0</p>
           </div>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button className="h-14 px-10 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] gap-4 shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              <Plus className="h-5 w-5" /> Initialize Flow
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 text-white rounded-[3.5rem] p-12 max-w-xl">
            <DialogHeader className="space-y-4">
              <DialogTitle className="text-4xl font-black">Blueprint Protocol</DialogTitle>
              <DialogDescription className="text-lg font-bold opacity-60">Architect a new Trigger-Action sequence.</DialogDescription>
            </DialogHeader>
            <div className="space-y-8 py-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-3">Workflow Name</label>
                <Input 
                  placeholder="e.g. Discord Launch Signal" 
                  className="h-16 rounded-2xl bg-white/5 border-white/10 font-bold px-6 text-lg focus-visible:ring-primary/20"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-3">When This Triggers</label>
                  <Select value={trigger} onValueChange={(v: any) => setTrigger(v)}>
                    <SelectTrigger className="h-16 rounded-2xl bg-white/5 border-white/10 font-bold text-xs uppercase tracking-widest">
                      <SelectValue placeholder="Trigger" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-950 border-white/10 text-white">
                      <SelectItem value="task_completed" className="font-bold">Task Done</SelectItem>
                      <SelectItem value="project_launched" className="font-bold">Mission Launch</SelectItem>
                      <SelectItem value="skill_verified" className="font-bold">Skill Verified</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-3">Perform This Action</label>
                  <Select value={action} onValueChange={(v: any) => setAction(v)}>
                    <SelectTrigger className="h-16 rounded-2xl bg-white/5 border-white/10 font-bold text-xs uppercase tracking-widest">
                      <SelectValue placeholder="Action" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-950 border-white/10 text-white">
                      <SelectItem value="discord_notify" className="font-bold">Discord Msg</SelectItem>
                      <SelectItem value="whatsapp_signal" className="font-bold">WhatsApp Burst</SelectItem>
                      <SelectItem value="social_broadcast" className="font-bold">Social Post</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button 
                className="w-full h-20 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/30"
                onClick={handleCreate}
                disabled={isCreating || !newName}
              >
                {isCreating ? <Loader2 className="h-6 w-6 animate-spin" /> : "Authorize Automation"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <main className="max-w-7xl mx-auto py-20 px-8 space-y-24">
        <section className="relative p-16 rounded-[4rem] bg-white/[0.01] border border-white/[0.05] overflow-hidden group">
           <div className="absolute top-0 right-0 p-16 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <BrainCircuit className="h-64 w-64" />
           </div>
           <div className="relative z-10 space-y-6 max-w-2xl">
              <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary text-[10px] font-black tracking-widest uppercase mb-4">
                 <Zap className="h-3 w-3 mr-2 fill-primary" /> Active Logic Layer
              </Badge>
              <h1 className="text-6xl font-black tracking-tighter text-white/95">Neural Workflows.</h1>
              <p className="text-2xl text-muted-foreground font-bold opacity-60 leading-relaxed">
                 Scale your venture’s public presence and team synchronization with automated neural triggers.
              </p>
           </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {isLoading ? (
            <div className="col-span-full py-48 text-center glass-card rounded-[4rem] border-dashed">
               <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto opacity-20" />
            </div>
          ) : automations && automations.length > 0 ? (
            automations.map((flow) => {
              const TriggerIcon = getIcon(flow.trigger.type);
              const ActionIcon = getIcon(flow.action.type);

              return (
                <Card key={flow.id} className={`glass-card border-none rounded-[3.5rem] p-10 flex flex-col justify-between group transition-all duration-700 ${!flow.isActive ? 'opacity-40 grayscale' : 'hover:bg-white/[0.05]'}`}>
                  <div className="space-y-10">
                    <div className="flex justify-between items-start">
                       <div className={`h-14 w-14 rounded-2xl ${flow.isActive ? 'bg-primary/10 text-primary' : 'bg-white/5 text-muted-foreground'} flex items-center justify-center shadow-xl`}>
                          <Zap className="h-6 w-6 fill-current" />
                       </div>
                       <Switch 
                         checked={flow.isActive} 
                         onCheckedChange={(val) => handleToggle(flow.id, val)}
                         className="data-[state=checked]:bg-primary"
                       />
                    </div>
                    <div className="space-y-3">
                       <h3 className="text-3xl font-black text-white/95 truncate">{flow.name}</h3>
                       <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-40">Node ID: #{flow.id.slice(-4)}</p>
                    </div>

                    <div className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 group-hover:border-white/10 transition-colors">
                       <div className="flex flex-col items-center gap-2">
                          <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center">
                             <TriggerIcon className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <span className="text-[8px] font-black uppercase tracking-widest opacity-40">Trigger</span>
                       </div>
                       <ChevronRight className="h-5 w-5 text-muted-foreground/20" />
                       <div className="flex flex-col items-center gap-2">
                          <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
                             <ActionIcon className="h-5 w-5 text-primary" />
                          </div>
                          <span className="text-[8px] font-black uppercase tracking-widest text-primary">Action</span>
                       </div>
                       <div className="flex-1 text-right">
                          <p className="text-[10px] font-black uppercase tracking-widest text-white/80">Synchronized</p>
                          <p className="text-[8px] font-bold text-muted-foreground opacity-40">Live Sync</p>
                       </div>
                    </div>
                  </div>

                  <div className="mt-12 flex items-center justify-between pt-8 border-t border-white/5">
                     <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${flow.isActive ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                          {flow.isActive ? 'Flow Active' : 'Node Offline'}
                        </span>
                     </div>
                     <Button 
                       variant="ghost" 
                       size="icon" 
                       className="h-10 w-10 rounded-full hover:bg-destructive/10 hover:text-destructive transition-colors"
                       onClick={() => handleDelete(flow.id)}
                     >
                        <Trash2 className="h-4 w-4" />
                     </Button>
                  </div>
                </Card>
              );
            })
          ) : (
            <div className="col-span-full py-64 text-center glass-card rounded-[5rem] border-dashed border-2 border-white/10">
              <Command className="h-32 w-32 text-muted-foreground/10 mx-auto mb-14" />
              <h3 className="text-5xl font-black mb-10 text-white/90">No Operational Flows</h3>
              <p className="text-xl text-muted-foreground font-bold mb-16 opacity-40">Scale your mission by architecting your first trigger sequence.</p>
              <Button onClick={() => setIsModalOpen(true)} className="rounded-full px-24 h-24 font-black text-3xl shadow-[0_30px_80px_-15px_rgba(83,54,226,0.5)] transition-all">
                Initialize First Node
              </Button>
            </div>
          )}
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <Card className="border-none bg-primary text-primary-foreground p-16 rounded-[4rem] shadow-2xl overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-16 opacity-10 group-hover:scale-110 transition-transform duration-700">
                 <Zap className="h-64 w-64 fill-white" />
              </div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-5xl font-black tracking-tighter">Scale Your <br />Neural Impact</h2>
                <p className="text-xl font-bold opacity-80 leading-relaxed max-w-md">
                   Automations allow you to spend less time on signals and more time on builds. Integrate Discord, WhatsApp, and Social Forge into one autonomous flow.
                </p>
                <Button variant="secondary" size="lg" className="rounded-full px-12 h-16 font-black text-lg shadow-2xl hover:scale-105 transition-all">View Protocol Docs</Button>
              </div>
           </Card>
           
           <div className="space-y-10 pl-4">
              <h3 className="text-3xl font-black text-white/90">Engine Telemetry</h3>
              <div className="space-y-6">
                 {[
                   { icon: Activity, title: "Real-time Pulse", desc: "Every triggered node is recorded on your venture's private history ledger." },
                   { icon: ShieldCheck, title: "End-to-End Encryption", desc: "All webhook payloads and API signals are transmitted over high-stakes secure nodes." }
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
