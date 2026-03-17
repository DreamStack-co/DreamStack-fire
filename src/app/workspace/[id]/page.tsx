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
  Loader2, ArrowLeft, PenTool, Type, Lightbulb, Target, Coins, BarChart3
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
  
  // Content Creator state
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

  const isSolo = project?.projectType === 'solo';

  const handleSendMessage = async () => {
    if (!message.trim() || !user || !firestore || !projectId || !project) return;

    const msgData = {
      content: message,
      senderId: user.uid,
      timestamp: serverTimestamp(),
      projectId: projectId as string,
      projectMembers: project.projectMembers || {}
    };

    const messagesCol = collection(firestore, 'projects', projectId as string, 'messages');
    
    addDoc(messagesCol, msgData).catch(async (e) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: `projects/${projectId}/messages`,
        operation: 'create',
        requestResourceData: msgData
      }));
    });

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
        completedTasks: tasks?.filter(t => t.status === 'Done').map(t => t.title) || [],
        userQuery: message || undefined
      });
      setAiAdvice(advice);
      toast({ title: "Strategic Advisory Loaded", description: "AI Co-Architect has completed the venture analysis." });
    } catch (e) {
      toast({ variant: "destructive", title: "Advisor Busy", description: "AI Co-Architect is currently processing other requests." });
    } finally {
      setIsAdvising(false);
      setMessage("");
    }
  };

  const handleGetStrategy = async () => {
    if (!project) return;
    setIsStrategizing(true);
    try {
      const result = await aiStartupStrategist({
        projectTitle: project.title,
        projectDescription: project.description,
        userQuery: message || undefined,
        currentStatus: project.status
      });
      setStrategy(result);
      toast({ title: "Strategy Session Complete", description: "Market strategy and monetization models generated." });
    } catch (e) {
      toast({ variant: "destructive", title: "Strategy Failed", description: "Strategist service is under heavy load." });
    } finally {
      setIsStrategizing(false);
      setMessage("");
    }
  };

  const handleGenerateContent = async () => {
    if (!contentTopic) return;
    setIsCreatingContent(true);
    try {
      const result = await aiContentCreator({
        topic: contentTopic,
        tone: contentTone,
        additionalContext: `This is for the project: ${project?.title}. Description: ${project?.description}`
      });
      setGeneratedContent(result);
      toast({ title: "Content Drafted", description: "Your professional content is ready for review." });
    } catch (e) {
      toast({ variant: "destructive", title: "Creation Failed", description: "Content creator service is under heavy load." });
    } finally {
      setIsCreatingContent(false);
    }
  };

  const toggleTaskStatus = (taskId: string, currentStatus: string) => {
    if (!firestore || !projectId) return;
    const nextStatus = currentStatus === 'Done' ? 'ToDo' : 'Done';
    const taskRef = doc(firestore, 'projects', projectId as string, 'tasks', taskId);
    
    updateDoc(taskRef, { 
      status: nextStatus,
      updatedAt: serverTimestamp() 
    }).catch(e => {
       errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: taskRef.path,
        operation: 'update',
        requestResourceData: { status: nextStatus }
      }));
    });
  };

  if (isProjectLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside className="w-16 md:w-72 border-r bg-card flex flex-col transition-all">
        <div className="p-6 border-b bg-muted/20">
          <Link href="/dashboard" className="flex items-center gap-3 font-black text-xl overflow-hidden tracking-tighter">
            <div className="bg-primary rounded-lg p-1.5 shrink-0 shadow-lg shadow-primary/20">
              <Rocket className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden md:inline truncate">{project?.title || 'Command Center'}</span>
          </Link>
        </div>
        
        <div className="flex-1 flex flex-col py-6">
          <nav className="px-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
              <Layout className="h-5 w-5" />
              <span className="hidden md:inline">Command Hub</span>
            </Button>
            <Button variant="ghost" className={`w-full justify-start gap-3 rounded-xl h-12 font-bold ${isSolo ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:bg-muted'}`}>
              <BrainCircuit className="h-5 w-5" />
              <span className="hidden md:inline">AI Co-Architect</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
              <PenTool className="h-5 w-5" />
              <span className="hidden md:inline">Content Lab</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
              <Lightbulb className="h-5 w-5" />
              <span className="hidden md:inline">Strategy Lab</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
              <CheckCircle2 className="h-5 w-5" />
              <span className="hidden md:inline">Task Ledger</span>
            </Button>
          </nav>

          <div className="mt-10 px-6 hidden md:block">
            <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">
               Status Monitor
            </h4>
            <div className="p-5 bg-primary/5 rounded-[2rem] border border-primary/10 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-sm font-black text-primary">Live Sync</span>
              </div>
              <p className="text-[10px] text-muted-foreground font-bold leading-relaxed">
                Venture logic actively monitored by DreamStack AI.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t mt-auto">
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
            <Settings className="h-5 w-5" />
            <span className="hidden md:inline">Config</span>
          </Button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-secondary/10">
        <header className="h-20 border-b bg-card px-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
             <Link href="/dashboard" className="p-2 hover:bg-muted rounded-full transition-colors">
                <ArrowLeft className="h-5 w-5 text-muted-foreground" />
             </Link>
            <div className="space-y-0.5">
               <h2 className="text-xl font-black tracking-tight">{project?.title}</h2>
               <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black px-3 py-0.5 uppercase tracking-widest">
                  {isSolo ? 'Solo Command' : 'Squad Comms'}
               </Badge>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="outline" size="lg" className="hidden sm:flex border-primary/40 text-primary hover:bg-primary/5 font-black rounded-full px-8 h-12" onClick={handleGetAdvice} disabled={isAdvising}>
               {isAdvising ? <Loader2 className="h-5 w-5 animate-spin mr-3" /> : <Sparkles className="h-5 w-5 mr-3" />}
               Venture Advice
             </Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col">
            <Tabs defaultValue="chat" className="flex-1 flex flex-col">
              <div className="bg-card px-8 border-b">
                <TabsList className="bg-transparent h-14 gap-8">
                  <TabsTrigger value="chat" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 border-primary rounded-none font-black px-0">Communications</TabsTrigger>
                  <TabsTrigger value="content" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 border-primary rounded-none font-black px-0">Content Lab</TabsTrigger>
                  <TabsTrigger value="strategy" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 border-primary rounded-none font-black px-0">Strategy Lab</TabsTrigger>
                  <TabsTrigger value="advisor" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 border-primary rounded-none font-black px-0">AI Advisor</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0 outline-none overflow-hidden">
                <ScrollArea className="flex-1 p-8">
                  <div className="space-y-8 max-w-4xl mx-auto">
                    {messages?.length === 0 && (
                       <div className="py-20 text-center space-y-4">
                          <div className="h-20 w-20 bg-muted/50 rounded-3xl mx-auto flex items-center justify-center text-muted-foreground/30">
                            <MessageSquare className="h-10 w-10" />
                          </div>
                          <p className="font-bold text-muted-foreground">Command logs are empty.</p>
                       </div>
                    )}
                    {messages?.map((msg) => (
                      <div key={msg.id} className={`flex gap-5 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                        <Avatar className="h-10 w-10 border-2 border-border shadow-sm">
                          <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/48/48`} />
                          <AvatarFallback className="font-bold">U</AvatarFallback>
                        </Avatar>
                        <div className={`p-5 rounded-[1.5rem] shadow-sm max-w-[75%] ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
                          <p className="text-sm font-bold leading-relaxed">{msg.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="p-6 bg-card border-t shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
                  <div className="relative max-w-4xl mx-auto flex gap-4">
                    <Input 
                      className="flex-1 py-8 rounded-[2rem] border-2 focus-visible:ring-primary/20 text-lg font-bold" 
                      placeholder="Type your update..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <Button size="icon" className="h-16 w-16 rounded-full shadow-xl shadow-primary/30 shrink-0" onClick={handleSendMessage}>
                      <Send className="h-6 w-6" />
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="content" className="flex-1 m-0 p-0 outline-none overflow-y-auto">
                <div className="p-8 max-w-4xl mx-auto space-y-10 pb-20">
                  <Card className="border-none shadow-xl bg-card rounded-[2.5rem]">
                    <CardHeader className="p-8">
                      <CardTitle className="text-2xl font-black flex items-center gap-3">
                        <Type className="h-8 w-8 text-primary" /> Content Generator
                      </CardTitle>
                      <CardDescription className="text-md font-medium">Generate high-impact professional copy for your venture.</CardDescription>
                    </CardHeader>
                    <CardContent className="px-8 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-muted-foreground">Content Topic</label>
                          <Input 
                            placeholder="e.g. Landing page hero text" 
                            className="h-12 rounded-xl border-2"
                            value={contentTopic}
                            onChange={(e) => setContentTopic(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-muted-foreground">Desired Tone</label>
                          <Select value={contentTone} onValueChange={(val: any) => setContentTone(val)}>
                            <SelectTrigger className="h-12 rounded-xl border-2 font-bold">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="marketing" className="font-bold">Marketing (Persuasive)</SelectItem>
                              <SelectItem value="formal" className="font-bold">Formal (Professional)</SelectItem>
                              <SelectItem value="casual" className="font-bold">Casual (Friendly)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <Button 
                        onClick={handleGenerateContent} 
                        disabled={isCreatingContent || !contentTopic}
                        className="w-full h-14 rounded-2xl font-black shadow-xl"
                      >
                        {isCreatingContent ? <Loader2 className="h-5 w-5 animate-spin" /> : "Generate Professional Copy"}
                      </Button>
                    </CardContent>
                  </Card>

                  {generatedContent && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                      <Card className="border-none shadow-2xl bg-card overflow-hidden rounded-[2.5rem]">
                        <div className="p-8 bg-muted/20 border-b flex justify-between items-center">
                          <h3 className="text-xl font-black">{generatedContent.title}</h3>
                          <Badge className="bg-primary text-white font-black">Elite Draft</Badge>
                        </div>
                        <CardContent className="p-8">
                           <div className="prose prose-slate max-w-none">
                              <p className="whitespace-pre-wrap font-medium leading-relaxed text-lg">{generatedContent.mainContent}</p>
                           </div>
                        </CardContent>
                      </Card>

                      <div className="grid grid-cols-1 gap-6">
                         <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-4">Improvement Suggestions</h4>
                         {generatedContent.improvementSuggestions?.map((s, i) => (
                           <Card key={i} className="border-none shadow-md bg-card p-6 rounded-2xl flex items-center gap-4">
                              <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                 <Zap className="h-5 w-5" />
                              </div>
                              <p className="font-bold text-sm">{s}</p>
                           </Card>
                         ))}
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="strategy" className="flex-1 m-0 p-0 outline-none overflow-y-auto">
                <div className="p-8 max-w-4xl mx-auto space-y-10 pb-20">
                  <Card className="border-none shadow-2xl bg-gradient-to-br from-indigo-600 to-primary text-white p-10 rounded-[3rem] text-center">
                    <Lightbulb className="h-16 w-16 mx-auto mb-6 opacity-50" />
                    <h3 className="text-3xl font-black mb-4">Startup Strategy Lab</h3>
                    <p className="text-lg opacity-80 mb-8 max-w-lg mx-auto">Transform your idea into a scalable business model with elite monetization and growth strategies.</p>
                    <Button variant="secondary" size="lg" className="rounded-full px-12 h-14 font-black text-indigo-900" onClick={handleGetStrategy} disabled={isStrategizing}>
                      {isStrategizing ? <Loader2 className="h-5 w-5 animate-spin" /> : "Initiate Strategy Session"}
                    </Button>
                  </Card>

                  {strategy && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                      <Card className="border-none shadow-xl bg-card p-8 rounded-[2.5rem]">
                        <h4 className="text-[10px] font-black uppercase text-primary tracking-widest mb-4 flex items-center gap-2">
                           <Rocket className="h-4 w-4" /> Idea Summary
                        </h4>
                        <p className="text-xl font-bold leading-relaxed text-foreground">{strategy.ideaSummary}</p>
                      </Card>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="border-none shadow-lg bg-card p-8 rounded-[2.5rem]">
                          <h5 className="text-[10px] font-black uppercase text-accent tracking-widest mb-6 flex items-center gap-2">
                            <Target className="h-4 w-4" /> Target Audience
                          </h5>
                          <ul className="space-y-4">
                            {strategy.targetAudience.map((a, i) => (
                              <li key={i} className="flex gap-3 text-sm font-bold items-start">
                                <CheckCircle2 className="h-4 w-4 text-accent mt-0.5" /> {a}
                              </li>
                            ))}
                          </ul>
                        </Card>
                        <Card className="border-none shadow-lg bg-card p-8 rounded-[2.5rem]">
                          <h5 className="text-[10px] font-black uppercase text-green-500 tracking-widest mb-6 flex items-center gap-2">
                            <Coins className="h-4 w-4" /> Monetization Models
                          </h5>
                          <ul className="space-y-4">
                            {strategy.monetizationModel.map((m, i) => (
                              <li key={i} className="flex gap-3 text-sm font-bold items-start">
                                <Star className="h-4 w-4 text-green-500 mt-0.5" /> {m}
                              </li>
                            ))}
                          </ul>
                        </Card>
                      </div>

                      <Card className="border-none shadow-xl bg-card p-8 rounded-[2.5rem]">
                        <h4 className="text-[10px] font-black uppercase text-orange-500 tracking-widest mb-6 flex items-center gap-2">
                           <BarChart3 className="h-4 w-4" /> Growth Strategy (Next 90 Days)
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {strategy.growthStrategy.map((s, i) => (
                            <div key={i} className="p-4 bg-orange-50 rounded-2xl border border-orange-100 font-bold text-sm text-orange-900 flex gap-3 items-center">
                               <TrendingUp className="h-4 w-4 shrink-0" /> {s}
                            </div>
                          ))}
                        </div>
                      </Card>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="advisor" className="flex-1 m-0 p-0 outline-none overflow-y-auto">
                 <div className="p-8 max-w-4xl mx-auto space-y-10 pb-20">
                   <Card className="border-none shadow-2xl bg-primary text-primary-foreground p-10 rounded-[3rem] text-center">
                      <BrainCircuit className="h-16 w-16 mx-auto mb-6 opacity-50" />
                      <h3 className="text-3xl font-black mb-4">AI Co-Architect Advice</h3>
                      <p className="text-lg opacity-80 mb-8 max-w-lg mx-auto">Get strategic guidance and pattern analysis for your current venture trajectory.</p>
                      <Button variant="secondary" size="lg" className="rounded-full px-12 h-14 font-black" onClick={handleGetAdvice} disabled={isAdvising}>
                         {isAdvising ? <Loader2 className="h-5 w-5 animate-spin" /> : "Request Strategic Audit"}
                      </Button>
                   </Card>

                   {aiAdvice && (
                     <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
                        <Card className="border-none shadow-xl bg-card p-8 rounded-[2.5rem]">
                           <h4 className="text-[10px] font-black uppercase text-primary tracking-widest mb-4">Progress Assessment</h4>
                           <p className="text-xl font-bold leading-relaxed italic text-muted-foreground">"{aiAdvice.progressAssessment}"</p>
                        </Card>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <Card className="border-none shadow-lg bg-card p-8 rounded-[2.5rem]">
                             <h5 className="text-[10px] font-black uppercase text-accent tracking-widest mb-6">Innovative Features</h5>
                             <ul className="space-y-4">
                                {aiAdvice.suggestedFeatures.map((f, i) => (
                                  <li key={i} className="flex gap-3 text-sm font-bold items-start">
                                    <Star className="h-4 w-4 text-accent mt-0.5" /> {f}
                                  </li>
                                ))}
                             </ul>
                          </Card>
                          <Card className="border-none shadow-lg bg-card p-8 rounded-[2.5rem]">
                             <h5 className="text-[10px] font-black uppercase text-primary tracking-widest mb-6">Actionable Next Steps</h5>
                             <ul className="space-y-4">
                                {aiAdvice.nextSteps.map((s, i) => (
                                  <li key={i} className="flex gap-3 text-sm font-bold items-start">
                                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" /> {s}
                                  </li>
                                ))}
                             </ul>
                          </Card>
                        </div>
                     </div>
                   )}
                 </div>
              </TabsContent>
            </Tabs>
          </div>

          <aside className="hidden xl:flex w-96 border-l bg-card flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-muted/10">
              <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                 Venture Roadmap
              </h3>
              <Badge className="bg-primary/20 text-primary border-none font-black text-[10px] px-2">
                {Math.round(((tasks?.filter(t => t.status === 'Done').length || 0) / (tasks?.length || 1)) * 100)}%
              </Badge>
            </div>
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-10">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Active Tasks</h4>
                  </div>
                  <div className="space-y-6">
                    {tasks?.map((task) => (
                      <div key={task.id} className="flex gap-4 group cursor-pointer" onClick={() => toggleTaskStatus(task.id, task.status)}>
                        <div className={`mt-2 h-3.5 w-3.5 rounded-full border-2 shrink-0 transition-all ${
                          task.status === 'Done' ? 'bg-primary border-primary shadow-[0_0_12px_rgba(var(--primary),0.6)]' : 
                          'border-muted bg-transparent'
                        }`}></div>
                        <div className="flex-1 space-y-1">
                          <p className={`text-xs font-black leading-tight ${task.status === 'Done' ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{task.title}</p>
                          <p className="text-[9px] font-black uppercase text-primary tracking-widest">{task.assignedRole || 'System'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t">
                   <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-6">Elite Status</h4>
                   <div className="space-y-4">
                      <div className="p-4 bg-muted/30 rounded-2xl border flex items-center gap-4">
                         <div className="h-10 w-10 rounded-xl bg-card flex items-center justify-center shadow-sm">
                            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                         </div>
                         <div>
                            <p className="text-[10px] font-black uppercase text-muted-foreground">Reputation</p>
                            <p className="text-sm font-black">842 Pulse</p>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </ScrollArea>
          </aside>
        </div>
      </main>
    </div>
  );
}
