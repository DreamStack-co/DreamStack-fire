"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, MessageSquare, CheckCircle2, Paperclip, Send, Users, Layout, Settings,
  Sparkles, Calendar, ChevronRight, User, Zap, Star, BrainCircuit, TrendingUp,
  Loader2, ArrowLeft, PenTool, Type, Lightbulb, Target, Coins, BarChart3, Command,
  Copy, RefreshCw, Cpu, MoreVertical, Trash2
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { aiSoloAdvisor, type AiSoloAdvisorOutput } from "@/ai/flows/ai-solo-advisor-flow";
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
  const [selectedModel, setSelectedModel] = useState("gemini-flash");
  const scrollRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim() || !user || !firestore || !projectId || !project) return;
    const msgData = {
      content: message,
      senderId: user.uid,
      timestamp: serverTimestamp(),
      projectId: projectId as string,
      projectMembers: project.projectMembers || {},
      model: selectedModel
    };
    addDoc(collection(firestore, 'projects', projectId as string, 'messages'), msgData);
    setMessage("");
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied", description: "Signal content copied to ledger." });
  };

  const handleRegenerate = () => {
    toast({ title: "Regenerating...", description: "AI Co-Architect is recalculating the mission parameters." });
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
      {/* SIDEBAR PROTOCOL */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-8">
          <Link href="/dashboard" className="flex items-center gap-4 font-black text-xl tracking-tighter group">
            <div className="bg-primary rounded-xl p-2 group-hover:scale-110 transition-transform shadow-lg shadow-primary/20"><Rocket className="h-5 w-5 text-white" /></div>
            <span className="truncate text-white/90">{project?.title}</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Button variant="ghost" className="w-full justify-start gap-5 h-14 rounded-[1.25rem] font-black text-primary bg-primary/10 hover:bg-primary/20 hover:text-primary transition-all">
            <Layout className="h-5 w-5" /> Hub
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-5 h-14 rounded-[1.25rem] font-bold text-muted-foreground hover:bg-white/[0.03] hover:text-white transition-all">
            <BrainCircuit className="h-5 w-5" /> Co-Architect
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-5 h-14 rounded-[1.25rem] font-bold text-muted-foreground hover:bg-white/[0.03] hover:text-white transition-all">
            <PenTool className="h-5 w-5" /> Laboratory
          </Button>
        </nav>
      </aside>

      {/* COMMAND CENTER: MAIN CONTENT */}
      <main className="flex-1 flex flex-col bg-black/20 overflow-hidden relative">
        <header className="h-20 border-b border-white/[0.05] bg-black/40 px-10 flex items-center justify-between backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
             <Link href="/dashboard" className="p-2.5 hover:bg-white/[0.05] rounded-full transition-colors text-muted-foreground hover:text-white"><ArrowLeft className="h-5 w-5" /></Link>
             <h2 className="text-2xl font-black tracking-tighter text-white/90">{project?.title}</h2>
          </div>
          <div className="flex items-center gap-4">
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-[180px] h-10 rounded-full border-white/10 bg-white/5 font-bold text-xs">
                <div className="flex items-center gap-2">
                  <Cpu className="h-3.5 w-3.5 text-primary" />
                  <SelectValue placeholder="Model Select" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-zinc-950 border-white/10 text-white">
                <SelectItem value="gemini-flash" className="font-bold">Gemini 2.5 Flash</SelectItem>
                <SelectItem value="gemini-pro" className="font-bold">Gemini 2.5 Pro (Elite)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="rounded-full border-primary/40 bg-primary/5 text-primary font-black px-8 h-10 shadow-lg shadow-primary/5 hover:bg-primary/10 transition-all text-xs" onClick={handleGetAdvice} disabled={isAdvising}>
              {isAdvising ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />} Audit
            </Button>
          </div>
        </header>

        <Tabs defaultValue="chat" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-10 bg-black/20 border-b border-white/[0.05]">
            <TabsList className="bg-transparent h-14 gap-10">
              <TabsTrigger value="chat" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[10px] uppercase tracking-[0.3em] transition-all">Command Stream</TabsTrigger>
              <TabsTrigger value="advisor" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[10px] uppercase tracking-[0.3em] transition-all">Architecture AI</TabsTrigger>
            </TabsList>
          </div>

          {/* CHAT INTERFACE PROTOCOL */}
          <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0 outline-none overflow-hidden relative">
            <ScrollArea className="flex-1 p-8 md:p-12">
              <div className="max-w-4xl mx-auto space-y-12 pb-24">
                {messages && messages.length > 0 ? messages.map((msg, i) => (
                  <div key={msg.id} className={`flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="h-10 w-10 border border-white/[0.08] shadow-2xl shrink-0">
                      <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/48/48`} />
                      <AvatarFallback className="font-black text-[10px]">{msg.senderId === user?.uid ? 'B' : 'AI'}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-3 group max-w-[80%]">
                      <div className={`p-6 md:p-8 rounded-[2rem] shadow-2xl font-bold text-lg leading-relaxed relative ${
                        msg.senderId === user?.uid 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'glass-card text-white/90 rounded-tl-none'
                      }`}>
                        {msg.content}
                        
                        {/* MESSAGE ACTIONS */}
                        <div className={`absolute top-4 ${msg.senderId === user?.uid ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2`}>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 rounded-full bg-black/40 border border-white/10 hover:bg-white/10"
                            onClick={() => handleCopy(msg.content)}
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </Button>
                          {msg.senderId !== user?.uid && (
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 rounded-full bg-black/40 border border-white/10 hover:bg-white/10"
                              onClick={handleRegenerate}
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-40 px-2">
                        {msg.senderId === user?.uid ? 'Builder System' : `${msg.model || 'DreamStack'} AI`} • {msg.timestamp?.toDate ? new Date(msg.timestamp.toDate()).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Syncing...'}
                      </span>
                    </div>
                  </div>
                )) : (
                  <div className="py-40 text-center">
                    <div className="h-20 w-20 bg-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary/5">
                      <MessageSquare className="h-10 w-10 text-primary opacity-40" />
                    </div>
                    <h3 className="text-2xl font-black text-white/90 mb-4">Initialize Signal</h3>
                    <p className="text-muted-foreground font-bold max-w-sm mx-auto opacity-50">Transmitting first signal to the venture ledger. Start architecting your mission now.</p>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* FLOATING COMMAND INPUT */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 bg-gradient-to-t from-[#020202] via-[#020202]/90 to-transparent pointer-events-none">
              <div className="max-w-4xl mx-auto flex gap-4 pointer-events-auto items-end">
                <div className="flex-1 relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2.5rem] blur opacity-0 group-focus-within:opacity-100 transition-all duration-500" />
                  <Input 
                    className="h-16 md:h-18 rounded-[2.5rem] bg-zinc-900/80 border-white/10 px-8 text-lg md:text-xl font-bold focus-visible:ring-primary/40 backdrop-blur-3xl text-white relative border-2" 
                    placeholder="Command AI Co-Architect..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  />
                  <div className="absolute right-4 bottom-4 flex items-center gap-2">
                     <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-muted-foreground hover:text-white hover:bg-white/10">
                        <Paperclip className="h-5 w-5" />
                     </Button>
                  </div>
                </div>
                <Button 
                  className="h-16 w-16 md:h-18 md:w-18 rounded-full shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all bg-primary hover:bg-primary/90" 
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                >
                  <Send className="h-6 w-6 md:h-7 md:w-7" />
                </Button>
              </div>
              <p className="text-center mt-4 text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-30">
                Encrypted Peer-to-AI Protocol v2.5 • Mission Critical Signals Only
              </p>
            </div>
          </TabsContent>

          {/* STRATEGIC ADVISOR PROTOCOL */}
          <TabsContent value="advisor" className="flex-1 m-0 p-0 overflow-y-auto bg-black/40">
            <div className="p-10 md:p-20 max-w-5xl mx-auto space-y-20">
               {!aiAdvice && (
                 <div className="py-40 text-center glass-card rounded-[4rem] border-dashed border-2">
                    <BrainCircuit className="h-24 w-24 text-primary mx-auto opacity-10 mb-10" />
                    <h3 className="text-4xl font-black mb-6 text-white/90">Strategic Hub</h3>
                    <p className="text-muted-foreground font-bold text-xl mb-12 max-w-lg mx-auto opacity-70">Analyze your current project trajectory and receive actionable architecture advice from DreamStack AI.</p>
                    <Button size="lg" className="rounded-full px-16 h-20 font-black text-xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all" onClick={handleGetAdvice} disabled={isAdvising}>
                      {isAdvising ? <Loader2 className="h-6 w-6 animate-spin mr-4" /> : <Sparkles className="h-6 w-6 mr-4" />} Initiate Audit
                    </Button>
                 </div>
               )}
               {aiAdvice && (
                 <div className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <Card className="glass-card rounded-[3.5rem] p-12 border-none">
                       <h4 className="text-[11px] font-black uppercase text-primary tracking-[0.4em] mb-8">Progress Assessment</h4>
                       <p className="text-3xl font-bold italic leading-relaxed text-white/90">"{aiAdvice.progressAssessment}"</p>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <Card className="glass-card rounded-[3.5rem] p-12 border-none space-y-10">
                          <h4 className="text-[11px] font-black uppercase text-accent tracking-[0.4em] flex items-center gap-4">
                             <Star className="h-5 w-5" /> Features
                          </h4>
                          <div className="space-y-6">
                             {aiAdvice.suggestedFeatures.map((f, i) => (
                               <div key={i} className="flex gap-6 items-start font-bold text-lg text-white/80">
                                  <div className="h-3 w-3 rounded-full bg-accent mt-2 shrink-0 shadow-[0_0_10px_rgba(136,165,225,0.5)]" /> {f}
                               </div>
                             ))}
                          </div>
                       </Card>
                       <Card className="glass-card rounded-[3.5rem] p-12 border-none space-y-10">
                          <h4 className="text-[11px] font-black uppercase text-primary tracking-[0.4em] flex items-center gap-4">
                             <TrendingUp className="h-5 w-5" /> Next Steps
                          </h4>
                          <div className="space-y-6">
                             {aiAdvice.nextSteps.map((s, i) => (
                               <div key={i} className="flex gap-6 items-start font-bold text-lg text-white/80">
                                  <div className="h-3 w-3 rounded-full bg-primary mt-2 shrink-0 shadow-[0_0_10px_rgba(83,54,226,0.5)]" /> {s}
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

      {/* STATUS LEDGER: RIGHT PANEL */}
      <aside className="command-panel-right">
        <div className="p-10 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[10px] uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-3">
            <Command className="h-3.5 w-3.5 text-primary" /> Venture Ledger
          </h3>
        </div>
        <ScrollArea className="flex-1 p-10">
          <div className="space-y-16">
            <div className="space-y-10">
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Active Missions</h4>
              <div className="space-y-8">
                {tasks && tasks.length > 0 ? tasks.map(task => (
                  <div key={task.id} className="flex gap-5 group items-start">
                    <div className={`mt-1.5 h-4 w-4 rounded-full border-2 shrink-0 transition-all duration-500 ${task.status === 'Done' ? 'bg-primary border-primary shadow-[0_0_15px_rgba(83,54,226,0.6)]' : 'border-white/20'}`} />
                    <div className="space-y-1 overflow-hidden">
                      <p className={`text-sm font-black truncate transition-colors ${task.status === 'Done' ? 'text-white/20 line-through' : 'text-white/80'}`}>{task.title}</p>
                      <span className="text-[9px] uppercase font-black opacity-20 tracking-widest block">{task.assignedRole}</span>
                    </div>
                  </div>
                )) : (
                  <p className="text-[10px] font-bold text-muted-foreground italic opacity-40">Initializing mission deck...</p>
                )}
              </div>
            </div>
            
            <div className="pt-10 border-t border-white/[0.05]">
               <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-8">System Pulse</h4>
               <div className="space-y-6">
                  <div className="glass-card p-6 rounded-[1.5rem] space-y-2 border-none hover:bg-white/5 transition-colors">
                     <span className="text-[9px] font-black uppercase opacity-30 tracking-widest">Architect Instance</span>
                     <p className="text-sm font-black flex items-center gap-2 text-white/90">
                       <BrainCircuit className="h-4 w-4 text-primary" /> DreamStack v2.5
                     </p>
                  </div>
                  <div className="glass-card p-6 rounded-[1.5rem] space-y-2 border-none hover:bg-white/5 transition-colors">
                     <span className="text-[9px] font-black uppercase opacity-30 tracking-widest">Protocol Signal</span>
                     <p className="text-sm font-black text-emerald-400">Stable Node Locked</p>
                  </div>
               </div>
            </div>

            <Button variant="outline" className="w-full h-14 rounded-2xl border-white/10 bg-white/[0.02] hover:bg-white/[0.06] font-black text-[10px] uppercase tracking-widest transition-all">
               Full Mission Audit
            </Button>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}