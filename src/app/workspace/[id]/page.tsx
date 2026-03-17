"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, MessageSquare, CheckCircle2, Paperclip, Send, Users, Layout, Settings,
  Sparkles, Calendar, ChevronRight, User, Zap, Star, BrainCircuit, TrendingUp,
  Loader2, ArrowLeft, PenTool, Type, Lightbulb, Target, Coins, BarChart3, Command
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { aiSoloAdvisor, type AiSoloAdvisorOutput } from "@/ai/flows/ai-solo-advisor-flow";
import { aiContentCreator, type AiContentCreatorOutput } from "@/ai/flows/ai-content-creator-flow";
import { aiStartupStrategist, type AiStartupStrategistOutput } from "@/ai/flows/ai-startup-strategist-flow";
import { toast } from "@/hooks/use-toast";
import { useFirestore, useUser, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, serverTimestamp, addDoc, updateDoc } from 'firebase/firestore';

export default function Workspace() {
  const { id: projectId } = useParams();
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [message, setMessage] = useState("");
  const [isAdvising, setIsAdvising] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<AiSoloAdvisorOutput | null>(null);

  const projectRef = useMemoFirebase(() => {
    if (!firestore || !projectId) return null;
    return doc(firestore, 'projects', projectId as string);
  }, [firestore, projectId]);
  const { data: project, isLoading: isProjectLoading } = useDoc(projectRef);

  const tasksRef = useMemoFirebase(() => {
    if (!firestore || !projectId) return null;
    return query(collection(firestore, 'projects', projectId as string, 'tasks'), orderBy('createdAt', 'asc'));
  }, [firestore, projectId]);
  const { data: tasks } = useCollection(tasksRef);

  const messagesRef = useMemoFirebase(() => {
    if (!firestore || !projectId) return null;
    return query(collection(firestore, 'projects', projectId as string, 'messages'), orderBy('timestamp', 'asc'));
  }, [firestore, projectId]);
  const { data: messages } = useCollection(messagesRef);

  const handleSendMessage = async () => {
    if (!message.trim() || !user || !firestore || !projectId || !project) return;
    const msgData = {
      content: message,
      senderId: user.uid,
      timestamp: serverTimestamp(),
      projectId: projectId as string,
      projectMembers: project.projectMembers || {}
    };
    addDoc(collection(firestore, 'projects', projectId as string, 'messages'), msgData);
    setMessage("");
  };

  const handleGetAdvice = async () => {
    if (!project) return;
    setIsAdvising(true);
    try {
      const advice = await aiSoloAdvisor({
        projectTitle: project.title,
        projectDescription: project.description,
        currentTasks: tasks?.filter(t => t.status !== 'Done').map(t => t.title) || [],
        completedTasks: tasks?.filter(t => t.status === 'Done').map(t => t.title) || []
      });
      setAiAdvice(advice);
      toast({ title: "Analysis Complete", description: "AI Co-Architect has finished its strategic review." });
    } finally {
      setIsAdvising(false);
    }
  };

  if (isProjectLoading) return <div className="h-screen flex items-center justify-center bg-background"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>;

  return (
    <div className="flex h-screen bg-[#020202] overflow-hidden">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-8">
          <Link href="/dashboard" className="flex items-center gap-4 font-black text-xl tracking-tighter group">
            <div className="bg-primary rounded-xl p-2 group-hover:scale-110 transition-transform"><Rocket className="h-5 w-5 text-white" /></div>
            <span className="truncate">{project?.title}</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Button variant="ghost" className="w-full justify-start gap-5 h-14 rounded-[1.25rem] font-black text-primary bg-primary/10 hover:bg-primary/20 hover:text-primary transition-all">
            <Layout className="h-5 w-5" /> Command
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-5 h-14 rounded-[1.25rem] font-bold text-muted-foreground hover:bg-white/[0.03] hover:text-white transition-all">
            <BrainCircuit className="h-5 w-5" /> Co-Architect
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-5 h-14 rounded-[1.25rem] font-bold text-muted-foreground hover:bg-white/[0.03] hover:text-white transition-all">
            <PenTool className="h-5 w-5" /> Laboratory
          </Button>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col bg-black/20 overflow-hidden">
        <header className="h-20 border-b border-white/[0.05] bg-black/20 px-10 flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center gap-6">
             <Link href="/dashboard" className="p-2.5 hover:bg-white/[0.05] rounded-full transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
             <h2 className="text-2xl font-black tracking-tighter">{project?.title}</h2>
          </div>
          <Button variant="outline" className="rounded-full border-primary/40 bg-primary/5 text-primary font-black px-8 h-12 shadow-lg shadow-primary/5 hover:bg-primary/10 transition-all" onClick={handleGetAdvice} disabled={isAdvising}>
            {isAdvising ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-3" />} Strategic Audit
          </Button>
        </header>

        <Tabs defaultValue="chat" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-10 bg-black/20 border-b border-white/[0.05]">
            <TabsList className="bg-transparent h-16 gap-10">
              <TabsTrigger value="chat" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[11px] uppercase tracking-[0.3em]">Command Stream</TabsTrigger>
              <TabsTrigger value="advisor" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[11px] uppercase tracking-[0.3em]">Architecture AI</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0 outline-none overflow-hidden">
            <ScrollArea className="flex-1 p-10">
              <div className="max-w-4xl mx-auto space-y-12 pb-16">
                {messages?.map((msg) => (
                  <div key={msg.id} className={`flex gap-6 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="h-12 w-12 border border-white/[0.08] shadow-2xl">
                      <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/48/48`} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className={`p-8 rounded-[2.5rem] shadow-2xl max-w-[75%] leading-relaxed font-bold text-lg ${msg.senderId === user?.uid ? 'bg-primary text-white' : 'glass-card'}`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="p-10 bg-black/40 border-t border-white/[0.05] backdrop-blur-2xl">
              <div className="max-w-4xl mx-auto flex gap-6">
                <Input 
                  className="h-18 rounded-[2.5rem] bg-white/[0.03] border-white/[0.08] px-10 text-xl font-bold focus-visible:ring-primary/20 backdrop-blur-xl" 
                  placeholder="Transmit signal to squad..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button className="h-18 w-18 rounded-full shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all" onClick={handleSendMessage}>
                  <Send className="h-7 w-7" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="advisor" className="flex-1 m-0 p-0 overflow-y-auto">
            <div className="p-16 max-w-5xl mx-auto space-y-16">
               {!aiAdvice && (
                 <div className="py-40 text-center glass-card rounded-[4rem] border-dashed border-2">
                    <BrainCircuit className="h-24 w-24 text-primary mx-auto opacity-10 mb-10" />
                    <h3 className="text-4xl font-black mb-6">Strategic Intelligence Hub</h3>
                    <p className="text-muted-foreground font-bold text-xl mb-12 max-w-lg mx-auto opacity-70">Analyze your current project trajectory and receive actionable architecture advice from DreamStack AI.</p>
                    <Button size="lg" className="rounded-full px-16 h-20 font-black text-xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all" onClick={handleGetAdvice} disabled={isAdvising}>
                      {isAdvising ? <Loader2 className="h-6 w-6 animate-spin mr-4" /> : <Sparkles className="h-6 w-6 mr-4" />} Initiate Strategic Audit
                    </Button>
                 </div>
               )}
               {aiAdvice && (
                 <div className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <Card className="glass-card rounded-[3.5rem] p-12 border-none">
                       <h4 className="text-[11px] font-black uppercase text-primary tracking-[0.4em] mb-8">Progress Assessment</h4>
                       <p className="text-3xl font-bold italic leading-relaxed opacity-90">"{aiAdvice.progressAssessment}"</p>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <Card className="glass-card rounded-[3.5rem] p-12 border-none space-y-10">
                          <h4 className="text-[11px] font-black uppercase text-accent tracking-[0.4em] flex items-center gap-4">
                             <Star className="h-5 w-5" /> Suggested Features
                          </h4>
                          <div className="space-y-6">
                             {aiAdvice.suggestedFeatures.map((f, i) => (
                               <div key={i} className="flex gap-6 items-start font-bold text-lg opacity-80">
                                  <div className="h-3 w-3 rounded-full bg-accent mt-2 shrink-0 shadow-[0_0_10px_rgba(var(--accent),0.5)]" /> {f}
                               </div>
                             ))}
                          </div>
                       </Card>
                       <Card className="glass-card rounded-[3.5rem] p-12 border-none space-y-10">
                          <h4 className="text-[11px] font-black uppercase text-primary tracking-[0.4em] flex items-center gap-4">
                             <TrendingUp className="h-5 w-5" /> Tactical Steps
                          </h4>
                          <div className="space-y-6">
                             {aiAdvice.nextSteps.map((s, i) => (
                               <div key={i} className="flex gap-6 items-start font-bold text-lg opacity-80">
                                  <div className="h-3 w-3 rounded-full bg-primary mt-2 shrink-0 shadow-[0_0_10px_rgba(var(--primary),0.5)]" /> {s}
                               </div>
                             ))}
                          </div>
                       </Card>
                    </div>
                 </div>
               )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* RIGHT PANEL */}
      <aside className="command-panel-right">
        <div className="p-10 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Venture Ledger</h3>
        </div>
        <ScrollArea className="flex-1 p-10">
          <div className="space-y-16">
            <div className="space-y-8">
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Active Tasks</h4>
              <div className="space-y-6">
                {tasks?.map(task => (
                  <div key={task.id} className="flex gap-5 group">
                    <div className={`mt-2 h-4 w-4 rounded-full border-2 shrink-0 transition-all ${task.status === 'Done' ? 'bg-primary border-primary shadow-[0_0_15px_rgba(var(--primary),0.6)]' : 'border-white/20'}`} />
                    <div className="space-y-1 overflow-hidden">
                      <p className={`text-sm font-black truncate ${task.status === 'Done' ? 'text-muted-foreground/40 line-through' : ''}`}>{task.title}</p>
                      <span className="text-[9px] uppercase font-black opacity-20 tracking-widest">{task.assignedRole}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-10 border-t border-white/[0.05]">
               <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-8">Metadata Pulse</h4>
               <div className="space-y-6">
                  <div className="glass-card p-6 rounded-[1.5rem] space-y-2 border-none">
                     <span className="text-[9px] font-black uppercase opacity-30 tracking-widest">Architect</span>
                     <p className="text-sm font-black flex items-center gap-2">
                       <BrainCircuit className="h-4 w-4 text-primary" /> DreamStack v2.5
                     </p>
                  </div>
                  <div className="glass-card p-6 rounded-[1.5rem] space-y-2 border-none">
                     <span className="text-[9px] font-black uppercase opacity-30 tracking-widest">Network</span>
                     <p className="text-sm font-black text-emerald-400">Stable Node</p>
                  </div>
               </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}