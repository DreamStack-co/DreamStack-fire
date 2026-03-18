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
  Copy, RefreshCw, Cpu, MoreVertical, Trash2, History, Activity, Share2, Globe, Phone,
  Twitter, Linkedin, Instagram, Share, BarChart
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
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { aiSoloAdvisor, type AiSoloAdvisorOutput } from "@/ai/flows/ai-solo-advisor-flow";
import { aiWhatsappSummary } from "@/ai/flows/ai-whatsapp-summary-flow";
import { aiSocialBroadcast, type AiSocialBroadcastOutput } from "@/ai/flows/ai-social-broadcast-flow";
import { toast } from "@/hooks/use-toast";
import { useFirestore, useUser, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy, serverTimestamp, addDoc, updateDoc } from 'firebase/firestore';
import { sendDiscordNotification } from '@/lib/discord-service';
import { sendWhatsAppSignal } from '@/lib/whatsapp-service';
import { broadcastToSocial, fetchEngagementMetrics, type SocialPlatform } from '@/lib/social-service';

export default function Workspace() {
  const { id: projectId } = useParams();
  const { firestore } = useFirestore();
  const { user } = useUser();
  
  const [message, setMessage] = useState("");
  const [isAdvising, setIsAdvising] = useState(false);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [isSyncingMobile, setIsSyncingMobile] = useState(false);
  const [isForgingSocial, setIsForgingSocial] = useState(false);
  const [isPostingSocial, setIsPostingSocial] = useState(false);
  
  const [aiAdvice, setAiAdvice] = useState<AiSoloAdvisorOutput | null>(null);
  const [socialContent, setSocialContent] = useState<AiSocialBroadcastOutput | null>(null);
  const [selectedModel, setSelectedModel] = useState("gemini-flash");
  const [selectedSocialPlatform, setSelectedSocialPlatform] = useState<SocialPlatform>("linkedin");
  const [webhookInput, setWebhookInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const projectRef = useMemoFirebase(() => {
    if (!firestore || !projectId) return null;
    return doc(firestore, 'projects', projectId as string);
  }, [firestore, projectId]);
  const { data: project, isLoading: isProjectLoading } = useDoc(projectRef);

  const profileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'profiles', user.uid);
  }, [firestore, user]);
  const { data: profile } = useDoc(profileRef);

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

  const handleForgeSocial = async () => {
    if (!project) return;
    setIsForgingSocial(true);
    try {
      const result = await aiSocialBroadcast({
        projectTitle: project.title,
        projectDescription: project.description,
        platform: selectedSocialPlatform,
        recentProgress: tasks?.filter(t => t.status === 'Done').map(t => t.title).join(', ') || "Initializing mission",
        tone: 'visionary'
      });
      setSocialContent(result);
      toast({ title: "Neural Social Post Forged", description: `Content optimized for ${selectedSocialPlatform.toUpperCase()}.` });
    } catch (e) {
      toast({ variant: "destructive", title: "Forge Failed", description: "Could not generate social content." });
    } finally {
      setIsForgingSocial(false);
    }
  };

  const handleBroadcastSocial = async () => {
    if (!socialContent) return;
    setIsPostingSocial(true);
    try {
      await broadcastToSocial({
        platform: selectedSocialPlatform,
        content: socialContent.content,
        hashtags: socialContent.suggestedHashtags
      });
      toast({ title: "Signal Transmitted", description: `Post is now live on ${selectedSocialPlatform.toUpperCase()}.` });
      setSocialContent(null);
    } catch (e) {
      toast({ variant: "destructive", title: "Broadcast Failed", description: "Social network handshake failed." });
    } finally {
      setIsPostingSocial(false);
    }
  };

  const handleBroadcastSignal = async () => {
    if (!project?.discordWebhook && !webhookInput) {
      toast({ variant: "destructive", title: "Missing Protocol", description: "No Discord Webhook configured for this mission." });
      return;
    }

    setIsBroadcasting(true);
    try {
      const summary = aiAdvice 
        ? `Strategic Assessment: ${aiAdvice.progressAssessment}\n\nNext Tactical Steps:\n${aiAdvice.nextSteps.map(s => `- ${s}`).join('\n')}`
        : `Venture "${project?.title}" mission update. Status: ${project?.status}. Total tasks: ${tasks?.length || 0}.`;

      await sendDiscordNotification(project?.discordWebhook || webhookInput, summary, `Neural Broadcast: ${project?.title}`);
      
      if (webhookInput && projectRef) {
        updateDoc(projectRef, { discordWebhook: webhookInput });
      }

      toast({ title: "Signal Broadcasted", description: "Venture status transmitted to Discord." });
    } catch (e) {
      toast({ variant: "destructive", title: "Broadcast Failed", description: "Neural connection to Discord failed." });
    } finally {
      setIsBroadcasting(false);
    }
  };

  const handleWhatsAppSync = async () => {
    if (!profile?.whatsappNumber) {
      toast({ variant: "destructive", title: "Mobile Node Missing", description: "Please link your WhatsApp number in System Configuration." });
      return;
    }

    setIsSyncingMobile(true);
    try {
      const { message: whatsappMsg } = await aiWhatsappSummary({
        projectTitle: project?.title || "Unknown Venture",
        status: project?.status || "Analyzing",
        progress: project?.progressPercentage || 0,
        activeTasks: tasks?.filter(t => t.status !== 'Done').map(t => t.title).slice(0, 3) || [],
        strategicAdvice: aiAdvice?.progressAssessment
      });

      await sendWhatsAppSignal(profile.whatsappNumber, whatsappMsg);
      toast({ title: "Mobile Neural Sync", description: "Mission Audit transmitted to your mobile node." });
    } catch (e) {
      toast({ variant: "destructive", title: "Mobile Sync Failed", description: "Could not establish WhatsApp handshake." });
    } finally {
      setIsSyncingMobile(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Signal Copied", description: "Content has been copied to your local ledger." });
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
      toast({ title: "Architecture Audit Complete", description: "Strategic review has been synchronized." });
    } finally {
      setIsAdvising(false);
    }
  };

  if (isProjectLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-14 w-14 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#020202] overflow-hidden">
      {/* ELITE WORKSPACE SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-80 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-12">
          <Link href="/dashboard" className="flex items-center gap-5 font-black text-2xl tracking-tighter group overflow-hidden">
            <div className="bg-primary rounded-xl p-2.5 group-hover:scale-110 transition-transform shadow-xl shadow-primary/30 shrink-0">
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <span className="truncate text-white/95 uppercase tracking-tighter">{project?.title}</span>
          </Link>
        </div>
        <nav className="flex-1 px-6 space-y-4 mt-8">
          <Button variant="ghost" className="w-full justify-start gap-6 h-16 rounded-[2rem] font-black text-primary bg-primary/10 hover:bg-primary/20 hover:text-primary transition-all border border-primary/10">
            <Layout className="h-6 w-6" /> Mission Hub
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-6 h-16 rounded-[2rem] font-bold text-muted-foreground hover:bg-white/[0.04] hover:text-white transition-all group">
            <BrainCircuit className="h-6 w-6 group-hover:text-primary transition-colors" /> Co-Architect
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-6 h-16 rounded-[2rem] font-bold text-muted-foreground hover:bg-white/[0.04] hover:text-white transition-all group" onClick={handleWhatsAppSync} disabled={isSyncingMobile}>
            <Phone className={`h-6 w-6 ${isSyncingMobile ? 'animate-pulse' : 'group-hover:text-emerald-400'} transition-colors`} /> {isSyncingMobile ? 'Syncing...' : 'Mobile Sync'}
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-6 h-16 rounded-[2rem] font-bold text-muted-foreground hover:bg-white/[0.04] hover:text-white transition-all group">
                <Share2 className="h-6 w-6 group-hover:text-indigo-400 transition-colors" /> Discord Signal
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/10 text-white rounded-[3rem] p-10">
              <DialogHeader>
                <DialogTitle className="text-3xl font-black mb-2">Broadcast Protocol</DialogTitle>
                <DialogDescription className="text-muted-foreground font-bold">
                  Transmit venture status and AI summaries to your linked Discord channel.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Discord Webhook URL</label>
                  <Input 
                    placeholder="https://discord.com/api/webhooks/..." 
                    className="h-14 rounded-2xl bg-white/5 border-white/10 font-bold"
                    value={webhookInput || project?.discordWebhook || ""}
                    onChange={(e) => setWebhookInput(e.target.value)}
                  />
                </div>
                <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-4">
                   <Globe className="h-5 w-5 text-indigo-400 shrink-0 mt-1" />
                   <p className="text-xs font-medium text-muted-foreground leading-relaxed">
                     Broadcasting will send an elite embed featuring your current mission trajectory and AI-audited next steps.
                   </p>
                </div>
              </div>
              <DialogFooter>
                <Button 
                  className="w-full h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-black text-lg shadow-xl shadow-indigo-600/20"
                  onClick={handleBroadcastSignal}
                  disabled={isBroadcasting}
                >
                  {isBroadcasting ? <><Loader2 className="h-5 w-5 animate-spin mr-3" /> Transmitting...</> : "Broadcast Neural Signal"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </nav>
        
        <div className="p-10 border-t border-white/[0.05]">
           <Card className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Reputation Rank</span>
                 <Trophy className="h-4 w-4 text-yellow-500" />
              </div>
              <p className="text-2xl font-black text-white/90">Prospect</p>
           </Card>
        </div>
      </aside>

      {/* CORE COMMAND VIEW */}
      <main className="flex-1 flex flex-col bg-black/20 overflow-hidden relative">
        <header className="h-28 border-b border-white/[0.05] bg-black/40 px-12 flex items-center justify-between backdrop-blur-3xl z-10">
          <div className="flex items-center gap-10">
             <Link href="/dashboard" className="p-3.5 hover:bg-white/[0.08] rounded-full transition-all text-muted-foreground hover:text-white border border-transparent hover:border-white/10 group">
               <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
             </Link>
             <div className="space-y-1">
               <h2 className="text-3xl font-black tracking-tighter text-white/95">{project?.title}</h2>
               <div className="flex items-center gap-4">
                  <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest border-primary/20 text-primary bg-primary/5 px-3">Active Mission</Badge>
                  <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-40">System Node: #0295</span>
               </div>
             </div>
          </div>
          <div className="flex items-center gap-6">
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-56 h-12 rounded-full border-white/10 bg-white/5 font-black text-[10px] uppercase tracking-widest text-white/80">
                <div className="flex items-center gap-3">
                  <Cpu className="h-4 w-4 text-primary" />
                  <SelectValue placeholder="Neural Model" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-zinc-950 border-white/10 text-white">
                <SelectItem value="gemini-flash" className="font-black text-xs uppercase tracking-widest">Flash 2.5</SelectItem>
                <SelectItem value="gemini-pro" className="font-black text-xs uppercase tracking-widest text-primary">Pro 2.5 Elite</SelectItem>
              </SelectContent>
            </Select>
            <Button className="rounded-full bg-primary/10 border-2 border-primary/40 text-primary font-black px-12 h-12 shadow-[0_0_30px_rgba(83,54,226,0.3)] hover:bg-primary hover:text-white transition-all text-[11px] uppercase tracking-[0.2em]" onClick={handleGetAdvice} disabled={isAdvising}>
              {isAdvising ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-3" />} Audit Strategic Pulse
            </Button>
          </div>
        </header>

        <Tabs defaultValue="chat" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-12 bg-black/30 border-b border-white/[0.05]">
            <TabsList className="bg-transparent h-16 gap-16">
              <TabsTrigger value="chat" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[11px] uppercase tracking-[0.4em] transition-all">Command Stream</TabsTrigger>
              <TabsTrigger value="social" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[11px] uppercase tracking-[0.4em] transition-all">Social Forge</TabsTrigger>
              <TabsTrigger value="advisor" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-4 border-primary rounded-none font-black px-0 text-[11px] uppercase tracking-[0.4em] transition-all">Co-Architect Intelligence</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0 outline-none overflow-hidden relative">
            <ScrollArea className="flex-1 p-12 md:p-16">
              <div className="max-w-5xl mx-auto space-y-16 pb-32">
                {messages && messages.length > 0 ? messages.map((msg, i) => (
                  <div key={msg.id} className={`flex gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="h-12 w-12 border-2 border-white/[0.1] shadow-2xl shrink-0 rounded-2xl">
                      <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/64/64`} />
                      <AvatarFallback className="font-black text-xs bg-primary/20 text-primary">{msg.senderId === user?.uid ? 'B' : 'AI'}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-4 group max-w-[85%]">
                      <div className={`p-10 md:p-12 rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] font-bold text-xl leading-relaxed relative border border-transparent ${
                        msg.senderId === user?.uid 
                          ? 'bg-primary text-white rounded-tr-none border-primary/20' 
                          : 'glass-card text-white/95 rounded-tl-none border-white/5'
                      }`}>
                        {msg.content}
                        
                        <div className={`absolute top-6 ${msg.senderId === user?.uid ? '-left-16' : '-right-16'} opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-3`}>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-10 w-10 rounded-full bg-black/60 border border-white/10 hover:bg-white/10 hover:scale-110"
                            onClick={() => handleCopy(msg.content)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-10 w-10 rounded-full bg-black/60 border border-white/10 hover:bg-white/10 hover:scale-110"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-30 px-6">
                        {msg.senderId === user?.uid ? 'Builder Command' : `${msg.model || 'Neural'} Instance`} • {msg.timestamp?.toDate ? new Date(msg.timestamp.toDate()).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Initializing...'}
                      </span>
                    </div>
                  </div>
                )) : (
                  <div className="py-64 text-center">
                    <div className="h-28 w-28 bg-primary/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-12 shadow-[0_0_60px_rgba(83,54,226,0.1)] border border-primary/10">
                      <MessageSquare className="h-12 w-12 text-primary opacity-30" />
                    </div>
                    <h3 className="text-4xl font-black text-white/90 mb-6">Initialize Communication</h3>
                    <p className="text-muted-foreground font-bold text-xl max-w-md mx-auto opacity-40 leading-relaxed">Transmitting the first neural signal to the venture workspace.</p>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            <div className="absolute bottom-0 left-0 w-full p-12 md:p-16 bg-gradient-to-t from-[#020202] via-[#020202]/95 to-transparent pointer-events-none">
              <div className="max-w-5xl mx-auto flex gap-6 pointer-events-auto items-end">
                <div className="flex-1 relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-primary/30 to-accent/30 rounded-[3rem] blur-xl opacity-0 group-focus-within:opacity-100 transition-all duration-700" />
                  <Input 
                    className="h-20 md:h-24 rounded-[3rem] bg-zinc-900/90 border-white/10 px-12 text-xl md:text-2xl font-bold focus-visible:ring-primary/40 backdrop-blur-3xl text-white relative border-2 placeholder:text-muted-foreground/30" 
                    placeholder="Command Neural Co-Architect..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  />
                </div>
                <Button 
                  className="h-20 w-20 md:h-24 md:w-24 rounded-full shadow-[0_20px_60px_-10px_rgba(83,54,226,0.6)] hover:scale-105 active:scale-95 transition-all bg-primary hover:bg-primary/90 flex items-center justify-center shrink-0" 
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                >
                  <Send className="h-8 w-8 md:h-10 md:w-10 fill-white" />
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* SOCIAL FORGE CONTENT */}
          <TabsContent value="social" className="flex-1 m-0 p-0 overflow-y-auto bg-black/40">
             <div className="p-16 md:p-24 max-w-6xl mx-auto space-y-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                   <Card className="glass-card border-none rounded-[4rem] p-16 space-y-12">
                      <h4 className="text-[12px] font-black uppercase text-primary tracking-[0.5em] flex items-center gap-5">
                         <Share className="h-6 w-6" /> Social Signal Parameters
                      </h4>
                      <div className="space-y-10">
                         <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Target Node</label>
                            <div className="grid grid-cols-3 gap-4">
                               {[
                                 { id: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
                                 { id: 'twitter', icon: Twitter, label: 'X (Twitter)' },
                                 { id: 'instagram', icon: Instagram, label: 'Instagram' }
                               ].map(p => (
                                 <button
                                   key={p.id}
                                   onClick={() => setSelectedSocialPlatform(p.id as SocialPlatform)}
                                   className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all ${selectedSocialPlatform === p.id ? 'border-primary bg-primary/10' : 'border-white/5 hover:border-white/20'}`}
                                 >
                                   <p.icon className={`h-6 w-6 ${selectedSocialPlatform === p.id ? 'text-primary' : 'text-muted-foreground'}`} />
                                   <span className="text-[10px] font-black uppercase tracking-widest">{p.label}</span>
                                 </button>
                               ))}
                            </div>
                         </div>
                         <Button 
                           className="w-full h-20 rounded-[2rem] font-black text-lg shadow-xl" 
                           onClick={handleForgeSocial}
                           disabled={isForgingSocial}
                         >
                           {isForgingSocial ? <Loader2 className="h-6 w-6 animate-spin" /> : <><Sparkles className="h-6 w-6 mr-4" /> Forge Neural Content</>}
                         </Button>
                      </div>
                   </Card>

                   <div className="space-y-12">
                      <h4 className="text-[12px] font-black uppercase text-muted-foreground tracking-[0.4em] flex items-center gap-5">
                         <BarChart className="h-6 w-6 text-accent" /> Engagement Pulse
                      </h4>
                      <div className="grid grid-cols-2 gap-8">
                         {[
                           { label: "Signal Strength", value: "84.2%", icon: Zap, color: "text-primary" },
                           { label: "Network Reach", value: "1.2k", icon: Globe, color: "text-accent" }
                         ].map((m, i) => (
                           <Card key={i} className="glass-card border-none rounded-[3rem] p-10 flex flex-col items-center gap-4">
                              <m.icon className={`h-8 w-8 ${m.color}`} />
                              <div className="text-center">
                                 <p className="text-3xl font-black">{m.value}</p>
                                 <p className="text-[10px] font-black uppercase tracking-widest opacity-40">{m.label}</p>
                              </div>
                           </Card>
                         ))}
                      </div>
                   </div>
                </div>

                {socialContent && (
                  <Card className="glass-card border-none rounded-[4rem] p-16 space-y-12 animate-in slide-in-from-bottom-12 duration-1000">
                     <div className="flex justify-between items-start">
                        <div className="space-y-2">
                           <h4 className="text-[11px] font-black uppercase text-primary tracking-[0.5em]">Neural Content Output</h4>
                           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-50">Optimized for {selectedSocialPlatform.toUpperCase()}</p>
                        </div>
                        <Button variant="ghost" className="h-10 w-10 p-0 rounded-full" onClick={() => handleCopy(socialContent.content)}>
                           <Copy className="h-5 w-5" />
                        </Button>
                     </div>
                     
                     <div className="p-12 rounded-[3rem] bg-white/[0.03] border border-white/5 relative group">
                        <p className="text-2xl font-bold leading-relaxed text-white/90 whitespace-pre-wrap">{socialContent.content}</p>
                        <div className="flex flex-wrap gap-4 mt-10">
                           {socialContent.suggestedHashtags.map(h => (
                             <Badge key={h} className="bg-primary/20 text-primary border-none font-black px-4 py-1.5 rounded-full text-xs">{h}</Badge>
                           ))}
                        </div>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="space-y-6">
                           <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Visual Neural Prompt</h5>
                           <p className="text-sm font-medium italic opacity-60 leading-relaxed">"{socialContent.visualPrompt}"</p>
                        </div>
                        <Button 
                          className="h-20 rounded-[2rem] bg-primary text-white font-black text-xl shadow-[0_20px_50px_rgba(var(--primary),0.3)]"
                          onClick={handleBroadcastSocial}
                          disabled={isPostingSocial}
                        >
                          {isPostingSocial ? <Loader2 className="h-6 w-6 animate-spin" /> : <><Share className="h-6 w-6 mr-4" /> Authorize Broadcast</>}
                        </Button>
                     </div>
                  </Card>
                )}
             </div>
          </TabsContent>

          <TabsContent value="advisor" className="flex-1 m-0 p-0 overflow-y-auto bg-black/40">
            <div className="p-16 md:p-24 max-w-6xl mx-auto space-y-24">
               {!aiAdvice && (
                 <div className="py-56 text-center glass-card rounded-[5rem] border-dashed border-2 border-white/10">
                    <BrainCircuit className="h-32 w-32 text-primary mx-auto opacity-10 mb-14" />
                    <h3 className="text-5xl font-black mb-8 text-white/95 leading-tight">Strategic Intelligence Hub</h3>
                    <p className="text-muted-foreground font-bold text-2xl mb-16 max-w-xl mx-auto opacity-40 leading-relaxed">Analyze mission trajectory and receive architecture advice.</p>
                    <Button size="lg" className="rounded-full px-20 h-24 font-black text-2xl shadow-2xl transition-all" onClick={handleGetAdvice} disabled={isAdvising}>
                      {isAdvising ? <Loader2 className="h-8 w-8 animate-spin mr-6" /> : <Sparkles className="h-8 w-8 mr-6" />} Initialize Neural Audit
                    </Button>
                 </div>
               )}
               {aiAdvice && (
                 <div className="space-y-20 animate-in fade-in slide-in-from-bottom-16 duration-1000">
                    <Card className="glass-card rounded-[4rem] p-16 border-none shadow-2xl relative overflow-hidden group">
                       <h4 className="text-[12px] font-black uppercase text-primary tracking-[0.6em] mb-12 flex items-center gap-4">
                          <Activity className="h-5 w-5" /> Progress Assessment
                       </h4>
                       <p className="text-4xl font-bold italic leading-relaxed text-white/95">"{aiAdvice.progressAssessment}"</p>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                       <Card className="glass-card rounded-[4rem] p-16 border-none space-y-12">
                          <h4 className="text-[12px] font-black uppercase text-accent tracking-[0.5em] flex items-center gap-5">
                             <Star className="h-6 w-6 fill-accent" /> Innovation Features
                          </h4>
                          <div className="space-y-8">
                             {aiAdvice.suggestedFeatures.map((f, i) => (
                               <div key={i} className="flex gap-8 items-start font-bold text-xl text-white/80">
                                  <div className="h-4 w-4 rounded-full bg-accent mt-2.5 shrink-0 shadow-[0_0_15px_rgba(136,165,225,0.6)]" /> {f}
                               </div>
                             ))}
                          </div>
                       </Card>
                       <Card className="glass-card rounded-[4rem] p-16 border-none space-y-12">
                          <h4 className="text-[12px] font-black uppercase text-primary tracking-[0.5em] flex items-center gap-5">
                             <TrendingUp className="h-6 w-6" /> Tactical Next Steps
                          </h4>
                          <div className="space-y-8">
                             {aiAdvice.nextSteps.map((s, i) => (
                               <div key={i} className="flex gap-8 items-start font-bold text-xl text-white/80">
                                  <div className="h-4 w-4 rounded-full bg-primary mt-2.5 shrink-0 shadow-[0_0_15px_rgba(83,54,226,0.6)]" /> {s}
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

      {/* MISSION LEDGER: RIGHT STATUS PANEL */}
      <aside className="command-panel-right">
        <div className="p-14 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[11px] uppercase tracking-[0.6em] text-muted-foreground flex items-center gap-4">
            <Command className="h-4 w-4 text-primary" /> Venture Ledger
          </h3>
        </div>
        <ScrollArea className="flex-1 p-14">
          <div className="space-y-20">
            <div className="space-y-12">
              <h4 className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground">Active Mission Stack</h4>
              <div className="space-y-10">
                {tasks && tasks.length > 0 ? tasks.map(task => (
                  <div key={task.id} className="flex gap-6 group items-start">
                    <div className={`mt-2 h-5 w-5 rounded-full border-2 shrink-0 transition-all duration-700 ${task.status === 'Done' ? 'bg-primary border-primary shadow-[0_0_20px_rgba(83,54,226,0.7)]' : 'border-white/10 group-hover:border-primary/40'}`} />
                    <div className="space-y-2 overflow-hidden">
                      <p className={`text-lg font-black truncate transition-all duration-500 ${task.status === 'Done' ? 'text-white/10 line-through' : 'text-white/80 group-hover:text-white'}`}>{task.title}</p>
                      <span className="text-[10px] uppercase font-black opacity-20 tracking-widest block">{task.assignedRole}</span>
                    </div>
                  </div>
                )) : (
                  <p className="text-[11px] font-bold text-muted-foreground italic opacity-30 tracking-widest uppercase">Initializing mission ledger...</p>
                )}
              </div>
            </div>
            
            <div className="pt-14 border-t border-white/[0.05]">
               <h4 className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-10">Neural Pulse</h4>
               <div className="space-y-8">
                  <div className="glass-card p-8 rounded-[2rem] space-y-3 border-none hover:bg-white/5 transition-colors group">
                     <span className="text-[10px] font-black uppercase opacity-20 tracking-[0.3em] group-hover:opacity-40">System Core</span>
                     <p className="text-base font-black flex items-center gap-3 text-white/90">
                       <BrainCircuit className="h-5 w-5 text-primary" /> DreamStack OS v2.5.0
                     </p>
                  </div>
                  <div className="glass-card p-8 rounded-[2rem] space-y-3 border-none hover:bg-white/5 transition-colors group">
                     <span className="text-[10px] font-black uppercase opacity-20 tracking-[0.3em] group-hover:opacity-40">Identity Signal</span>
                     <p className="text-base font-black text-emerald-400 flex items-center gap-3">
                       <ShieldCheck className="h-5 w-5" /> Neural Node Locked
                     </p>
                  </div>
               </div>
            </div>

            <Button variant="outline" className="w-full h-16 rounded-[1.5rem] border-white/10 bg-white/[0.02] hover:bg-white/[0.08] font-black text-[11px] uppercase tracking-[0.4em] transition-all shadow-xl">
               Full Mission Audit
            </Button>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}

function Trophy(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}
