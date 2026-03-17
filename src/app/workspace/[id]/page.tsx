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
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function Workspace() {
  const { id: projectId } = useParams();
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [message, setMessage] = useState("");
  const [isAdvising, setIsAdvising] = useState(false);
  const [isCreatingContent, setIsCreatingContent] = useState(false);
  const [isStrategizing, setIsStrategizing] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<AiSoloAdvisorOutput | null>(null);
  const [generatedContent, setGeneratedContent] = useState<AiContentCreatorOutput | null>(null);
  const [strategy, setStrategy] = useState<AiStartupStrategistOutput | null>(null);
  
  const [contentTopic, setContentTopic] = useState("");
  const [contentTone, setContentTone] = useState<'formal' | 'casual' | 'marketing'>('marketing');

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
    <div className="flex h-screen bg-[#050505] overflow-hidden">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/5 bg-black/40 backdrop-blur-xl shrink-0">
        <div className="p-8">
          <Link href="/dashboard" className="flex items-center gap-3 font-black text-xl tracking-tighter">
            <div className="bg-primary rounded-xl p-1.5"><Rocket className="h-5 w-5 text-white" /></div>
            <span className="truncate">{project?.title}</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-4 h-12 rounded-2xl font-black text-primary bg-primary/10 hover:bg-primary/20 hover:text-primary">
            <Layout className="h-5 w-5" /> Hub
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-4 h-12 rounded-2xl font-bold text-muted-foreground hover:bg-white/5 hover:text-white">
            <BrainCircuit className="h-5 w-5" /> Advisor
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-4 h-12 rounded-2xl font-bold text-muted-foreground hover:bg-white/5 hover:text-white">
            <PenTool className="h-5 w-5" /> Lab
          </Button>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col bg-black/20 overflow-hidden">
        <header className="h-20 border-b border-white/5 bg-black/20 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-full"><ArrowLeft className="h-5 w-5" /></Link>
             <h2 className="text-xl font-black">{project?.title}</h2>
          </div>
          <Button variant="outline" className="rounded-full border-primary/30 bg-primary/5 text-primary font-black px-6" onClick={handleGetAdvice} disabled={isAdvising}>
            {isAdvising ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />} Get Strategic Advice
          </Button>
        </header>

        <Tabs defaultValue="chat" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-8 bg-black/20 border-b border-white/5">
            <TabsList className="bg-transparent h-14 gap-8">
              <TabsTrigger value="chat" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 border-primary rounded-none font-black px-0 text-xs uppercase tracking-widest">Communications</TabsTrigger>
              <TabsTrigger value="advisor" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 border-primary rounded-none font-black px-0 text-xs uppercase tracking-widest">AI Co-Architect</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0 outline-none overflow-hidden">
            <ScrollArea className="flex-1 p-8">
              <div className="max-w-4xl mx-auto space-y-12 pb-10">
                {messages?.map((msg) => (
                  <div key={msg.id} className={`flex gap-6 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="h-12 w-12 border border-white/10 shadow-xl">
                      <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/48/48`} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className={`p-6 rounded-[2rem] shadow-2xl max-w-[80%] leading-relaxed font-medium ${msg.senderId === user?.uid ? 'bg-primary text-white' : 'glass-card'}`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="p-8 bg-black/40 border-t border-white/5">
              <div className="max-w-4xl mx-auto flex gap-4">
                <Input 
                  className="h-16 rounded-[2.5rem] bg-white/5 border-white/10 px-8 text-lg font-bold focus-visible:ring-primary/20" 
                  placeholder="Transmit signal..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button className="h-16 w-16 rounded-full shadow-2xl shadow-primary/30" onClick={handleSendMessage}>
                  <Send className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="advisor" className="flex-1 m-0 p-0 overflow-y-auto">
            <div className="p-12 max-w-4xl mx-auto space-y-12">
               {!aiAdvice && (
                 <div className="py-32 text-center glass-card rounded-[4rem] border-dashed border-2 border-white/10">
                    <BrainCircuit className="h-20 w-20 text-primary mx-auto opacity-20 mb-8" />
                    <h3 className="text-3xl font-black mb-4">Strategic Intelligence</h3>
                    <p className="text-muted-foreground font-medium mb-10 max-w-md mx-auto">Analyze your current project trajectory and receive actionable architecture advice from DreamStack AI.</p>
                    <Button size="lg" className="rounded-full px-12 h-16 font-black text-lg" onClick={handleGetAdvice} disabled={isAdvising}>
                      {isAdvising ? <Loader2 className="h-5 w-5 animate-spin mr-3" /> : <Sparkles className="h-5 w-5 mr-3" />} Initiate Strategic Audit
                    </Button>
                 </div>
               )}
               {aiAdvice && (
                 <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <Card className="glass-card rounded-[3rem] p-10 border-none">
                       <h4 className="text-[10px] font-black uppercase text-primary tracking-[0.3em] mb-6">Progress Assessment</h4>
                       <p className="text-2xl font-bold italic leading-relaxed">"{aiAdvice.progressAssessment}"</p>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <Card className="glass-card rounded-[3rem] p-10 border-none space-y-8">
                          <h4 className="text-[10px] font-black uppercase text-accent tracking-[0.3em] flex items-center gap-3">
                             <Star className="h-4 w-4" /> Suggested Features
                          </h4>
                          <div className="space-y-4">
                             {aiAdvice.suggestedFeatures.map((f, i) => (
                               <div key={i} className="flex gap-4 items-start font-bold text-sm">
                                  <div className="h-2 w-2 rounded-full bg-accent mt-1.5 shrink-0" /> {f}
                               </div>
                             ))}
                          </div>
                       </Card>
                       <Card className="glass-card rounded-[3rem] p-10 border-none space-y-8">
                          <h4 className="text-[10px] font-black uppercase text-primary tracking-[0.3em] flex items-center gap-3">
                             <TrendingUp className="h-4 w-4" /> Next Steps
                          </h4>
                          <div className="space-y-4">
                             {aiAdvice.nextSteps.map((s, i) => (
                               <div key={i} className="flex gap-4 items-start font-bold text-sm">
                                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" /> {s}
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
      <aside className="hidden xl:flex flex-col w-80 border-l border-white/5 bg-black/20 shrink-0">
        <div className="p-8 border-b border-white/5 bg-white/5">
          <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Command Ledger</h3>
        </div>
        <ScrollArea className="flex-1 p-8">
          <div className="space-y-12">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active Tasks</h4>
              <div className="space-y-4">
                {tasks?.map(task => (
                  <div key={task.id} className="flex gap-4 group">
                    <div className={`mt-1.5 h-3 w-3 rounded-full border-2 shrink-0 ${task.status === 'Done' ? 'bg-primary border-primary shadow-lg shadow-primary/50' : 'border-white/20'}`} />
                    <div className="space-y-1 overflow-hidden">
                      <p className={`text-xs font-black truncate ${task.status === 'Done' ? 'text-muted-foreground line-through' : ''}`}>{task.title}</p>
                      <span className="text-[8px] uppercase font-black opacity-20">{task.assignedRole}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-8 border-t border-white/5">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-6">Project Metadata</h4>
               <div className="space-y-4">
                  <div className="glass-card p-4 rounded-2xl space-y-1">
                     <span className="text-[8px] font-black uppercase opacity-40">Status</span>
                     <p className="text-xs font-bold text-primary">{project?.status}</p>
                  </div>
                  <div className="glass-card p-4 rounded-2xl space-y-1">
                     <span className="text-[8px] font-black uppercase opacity-40">Architect</span>
                     <p className="text-xs font-bold">DreamStack AI v2</p>
                  </div>
               </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}