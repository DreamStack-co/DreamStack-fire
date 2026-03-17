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
  Loader2, ArrowLeft
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { aiSoloAdvisor, type AiSoloAdvisorOutput } from "@/ai/flows/ai-solo-advisor-flow";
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
  const [aiAdvice, setAiAdvice] = useState<AiSoloAdvisorOutput | null>(null);

  // 1. Fetch Project Data
  const projectRef = useMemoFirebase(() => {
    if (!firestore || !projectId) return null;
    return doc(firestore, 'projects', projectId as string);
  }, [firestore, projectId]);
  const { data: project, isLoading: isProjectLoading } = useDoc(projectRef);

  // 2. Fetch Tasks
  const tasksRef = useMemoFirebase(() => {
    if (!firestore || !projectId) return null;
    return query(collection(firestore, 'projects', projectId as string, 'tasks'), orderBy('createdAt', 'asc'));
  }, [firestore, projectId]);
  const { data: tasks } = useCollection(tasksRef);

  // 3. Fetch Messages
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
      {/* Workspace Sidebar */}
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
              <CheckCircle2 className="h-5 w-5" />
              <span className="hidden md:inline">Task Ledger</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
              <Paperclip className="h-5 w-5" />
              <span className="hidden md:inline">Venture Assets</span>
            </Button>
          </nav>

          <div className="mt-10 px-6 hidden md:block">
            <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">
              {isSolo ? 'Mission Core' : 'Elite Squad'}
            </h4>
            {isSolo ? (
              <div className="p-5 bg-primary/5 rounded-[2rem] border border-primary/10 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-black text-primary">AI Advisor</span>
                </div>
                <p className="text-[10px] text-muted-foreground font-bold leading-relaxed">
                  Real-time pattern analysis active. Ready to optimize venture trajectory.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Team member list would go here */}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t mt-auto">
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-muted font-bold rounded-xl h-12">
            <Settings className="h-5 w-5" />
            <span className="hidden md:inline">Venture Config</span>
          </Button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col bg-secondary/10">
        <header className="h-20 border-b bg-card px-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
             <Link href="/dashboard" className="p-2 hover:bg-muted rounded-full transition-colors">
                <ArrowLeft className="h-5 w-5 text-muted-foreground" />
             </Link>
            <div className="space-y-0.5">
               <h2 className="text-xl font-black tracking-tight">{isSolo ? 'Solo Command' : 'Squad Comms'}</h2>
               <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black px-3 py-0.5 uppercase tracking-widest">
                  {isSolo ? 'Independent Venture' : 'Collaborative squad'}
               </Badge>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="outline" size="lg" className="hidden sm:flex border-primary/40 text-primary hover:bg-primary/5 font-black rounded-full px-8 h-12" onClick={handleGetAdvice} disabled={isAdvising}>
               {isAdvising ? <Loader2 className="h-5 w-5 animate-spin mr-3" /> : <Sparkles className="h-5 w-5 mr-3" />}
               Consult Co-Architect
             </Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Chat / Content Area */}
          <div className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 p-8">
              <div className="space-y-8 max-w-4xl mx-auto">
                {messages?.length === 0 && !aiAdvice && (
                   <div className="py-20 text-center space-y-4">
                      <div className="h-20 w-20 bg-muted/50 rounded-3xl mx-auto flex items-center justify-center text-muted-foreground/30">
                        <MessageSquare className="h-10 w-10" />
                      </div>
                      <p className="font-bold text-muted-foreground">Command logs are empty. Start the mission.</p>
                   </div>
                )}
                
                {messages?.map((msg) => (
                  <div key={msg.id} className={`flex gap-5 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="h-10 w-10 border-2 border-border shadow-sm">
                      <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/48/48`} />
                      <AvatarFallback className="font-bold">{msg.senderId === 'ai' ? 'AI' : 'U'}</AvatarFallback>
                    </Avatar>
                    <div className={`p-5 rounded-[1.5rem] shadow-sm max-w-[75%] ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
                      <p className="text-sm font-bold leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                ))}

                {aiAdvice && (
                   <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                    <Card className="border-none shadow-2xl bg-card overflow-hidden rounded-[2.5rem]">
                      <div className="p-8 bg-primary/5 border-b flex justify-between items-center">
                        <h3 className="font-black text-primary flex items-center gap-3 text-lg">
                          <TrendingUp className="h-6 w-6" /> Strategic Advisory
                        </h3>
                        <Badge className="bg-primary text-white border-none font-black px-3 py-1">AI Verified</Badge>
                      </div>
                      <CardContent className="p-8 space-y-6">
                        <div className="p-6 bg-muted/30 rounded-[2rem] border-2 border-dashed border-primary/10">
                           <p className="text-md font-bold leading-relaxed italic text-muted-foreground">"{aiAdvice.progressAssessment}"</p>
                        </div>
                        <p className="text-md font-medium leading-relaxed">{aiAdvice.strategicAdvice}</p>
                      </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <Card className="border-none shadow-xl bg-card rounded-[2.5rem]">
                        <CardHeader className="p-8 pb-4">
                          <CardTitle className="text-[11px] font-black uppercase text-accent tracking-[0.2em]">Innovations Suggested</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 pt-0">
                          <ul className="space-y-4">
                            {aiAdvice.suggestedFeatures.map((f, i) => (
                              <li key={i} className="flex gap-3 text-sm font-bold items-start group">
                                <Zap className="h-5 w-5 text-accent shrink-0 mt-0.5 group-hover:fill-accent transition-all" /> {f}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                      <Card className="border-none shadow-xl bg-primary text-primary-foreground rounded-[2.5rem]">
                        <CardHeader className="p-8 pb-4">
                          <CardTitle className="text-[11px] font-black uppercase tracking-[0.2em] opacity-80">Mission Critical Steps</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 pt-0">
                          <ul className="space-y-4">
                            {aiAdvice.nextSteps.map((s, i) => (
                              <li key={i} className="flex gap-3 text-sm font-black items-start group">
                                <CheckCircle2 className="h-5 w-5 text-white shrink-0 mt-0.5 group-hover:fill-white transition-all" /> {s}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            <div className="p-6 bg-card border-t shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
              <div className="relative max-w-4xl mx-auto">
                <Input 
                  className="pr-32 py-8 rounded-[2rem] border-2 focus-visible:ring-primary/20 text-lg font-bold shadow-sm" 
                  placeholder={isSolo ? "Query AI Co-Architect..." : "Broadcast to squad..."}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (isSolo ? handleGetAdvice() : handleSendMessage())}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="h-12 w-12 text-muted-foreground hover:bg-muted rounded-2xl">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Button size="icon" className="h-12 w-12 rounded-[1.2rem] shadow-xl shadow-primary/30" onClick={isSolo ? handleGetAdvice : handleSendMessage}>
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Venture Context */}
          <div className="hidden xl:flex w-96 border-l bg-card flex-col">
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
                    <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Action Items</h4>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl bg-muted/50">
                       <Plus className="h-4 w-4" />
                    </Button>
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
                   <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-6">Reputation Pulse</h4>
                   <div className="space-y-4">
                      <div className="p-4 bg-muted/30 rounded-2xl border flex items-center gap-4">
                         <div className="h-10 w-10 rounded-xl bg-card flex items-center justify-center shadow-sm">
                            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                         </div>
                         <div>
                            <p className="text-[10px] font-black uppercase text-muted-foreground">Trust Tier</p>
                            <p className="text-sm font-black">Elite Silver</p>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </ScrollArea>
            <div className="p-6 border-t bg-muted/10">
               <Button className="w-full h-12 rounded-2xl font-black shadow-lg" variant="outline">
                  Scale to Squad Mode
               </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}