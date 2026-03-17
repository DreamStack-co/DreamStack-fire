
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, 
  MessageSquare, 
  CheckCircle2, 
  Paperclip, 
  Send, 
  Users, 
  Layout, 
  Settings,
  Sparkles,
  Calendar,
  ChevronRight,
  User,
  Zap,
  Star,
  BrainCircuit,
  TrendingUp,
  Loader2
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
    if (!message.trim() || !user || !firestore || !projectId) return;

    const msgData = {
      content: message,
      senderId: user.uid,
      timestamp: serverTimestamp(),
      projectId: projectId as string,
      projectMembers: project?.projectMembers || {}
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
      toast({ title: "AI Advice Received", description: "Your Co-Architect has analyzed your venture." });
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "AI Advisor is busy. Try again." });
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
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Workspace Sidebar */}
      <aside className="w-16 md:w-64 border-r bg-card flex flex-col transition-all">
        <div className="p-4 border-b">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold overflow-hidden">
            <div className="bg-primary rounded-lg p-1 shrink-0">
              <Rocket className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden md:inline truncate">{project?.title || 'Loading...'}</span>
          </Link>
        </div>
        
        <div className="flex-1 flex flex-col py-4">
          <nav className="px-2 space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
              <Layout className="h-5 w-5" />
              <span className="hidden md:inline">Command Hub</span>
            </Button>
            <Button variant="ghost" className={`w-full justify-start gap-3 ${isSolo ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-primary'}`}>
              <BrainCircuit className="h-5 w-5" />
              <span className="hidden md:inline">AI Advisor</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
              <CheckCircle2 className="h-5 w-5" />
              <span className="hidden md:inline">Task Ledger</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
              <Paperclip className="h-5 w-5" />
              <span className="hidden md:inline">Asset Vault</span>
            </Button>
          </nav>

          <div className="mt-8 px-4 hidden md:block">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              {isSolo ? 'AI Co-Architect' : 'Team Members'}
            </h4>
            {isSolo ? (
              <div className="p-4 bg-muted/50 rounded-2xl border border-primary/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="text-xs font-bold">DreamStack AI</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Analyzing repository patterns and market trends to optimize your solo journey.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Team member list here */}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Settings className="h-5 w-5" />
            <span className="hidden md:inline">Venture Config</span>
          </Button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col bg-secondary/10">
        <header className="h-16 border-b bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold">{isSolo ? 'Solo Command Center' : 'Team Discussions'}</h2>
            <Badge variant="secondary" className="font-bold text-[10px] uppercase tracking-wider px-2">
              {isSolo ? <User className="h-3 w-3 mr-1 inline" /> : <Users className="h-3 w-3 mr-1 inline" />}
              {isSolo ? 'Solo Builder' : 'Squad Mode'}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
             <Button variant="outline" size="sm" className="hidden sm:flex border-primary/30 text-primary hover:bg-primary/5 font-bold" onClick={handleGetAdvice} disabled={isAdvising}>
               {isAdvising ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
               Consult AI Advisor
             </Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Chat / Content Area */}
          <div className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6 max-w-4xl mx-auto">
                {messages?.map((msg) => (
                  <div key={msg.id} className={`flex gap-4 ${msg.senderId === user?.uid ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://picsum.photos/seed/${msg.senderId}/40/40`} />
                      <AvatarFallback>{msg.senderId === 'ai' ? 'AI' : 'U'}</AvatarFallback>
                    </Avatar>
                    <div className={`p-4 rounded-2xl max-w-[80%] ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground' : 'bg-card border shadow-sm'}`}>
                      <p className="text-sm font-medium">{msg.content}</p>
                    </div>
                  </div>
                ))}

                {aiAdvice && (
                   <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <Card className="border-none shadow-xl bg-card overflow-hidden">
                      <div className="p-6 bg-primary/5 border-b">
                        <h3 className="font-black text-primary flex items-center gap-2">
                          <TrendingUp className="h-5 w-5" /> Strategic Assessment
                        </h3>
                      </div>
                      <CardContent className="p-6">
                        <p className="text-sm font-medium leading-relaxed italic text-muted-foreground mb-4">"{aiAdvice.progressAssessment}"</p>
                        <p className="text-sm leading-relaxed">{aiAdvice.strategicAdvice}</p>
                      </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border-none shadow-lg">
                        <CardHeader>
                          <CardTitle className="text-sm font-black uppercase text-accent">Suggested Features</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            {aiAdvice.suggestedFeatures.map((f, i) => (
                              <li key={i} className="flex gap-2 text-sm font-medium items-start">
                                <Zap className="h-4 w-4 text-accent shrink-0 mt-0.5" /> {f}
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                      <Card className="border-none shadow-lg bg-primary/5">
                        <CardHeader>
                          <CardTitle className="text-sm font-black uppercase text-primary">Immediate Next Steps</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            {aiAdvice.nextSteps.map((s, i) => (
                              <li key={i} className="flex gap-2 text-sm font-bold items-start">
                                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {s}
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
            
            <div className="p-4 bg-card border-t">
              <div className="relative max-w-4xl mx-auto">
                <Input 
                  className="pr-24 py-7 rounded-2xl border-2 focus-visible:ring-primary/20 text-lg font-medium" 
                  placeholder={isSolo ? "Query AI Advisor..." : "Type your message..."}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (isSolo ? handleGetAdvice() : handleSendMessage())}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Button size="icon" variant="ghost" className="h-10 w-10 text-muted-foreground hover:bg-muted">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Button size="icon" className="h-10 w-10 rounded-xl shadow-lg shadow-primary/20" onClick={isSolo ? handleGetAdvice : handleSendMessage}>
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Context */}
          <div className="hidden lg:flex w-80 border-l bg-card flex-col">
            <div className="p-4 border-b">
              <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
                 Roadmap
              </h3>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Tasks</h4>
                    <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-full">
                      {Math.round(((tasks?.filter(t => t.status === 'Done').length || 0) / (tasks?.length || 1)) * 100)}%
                    </span>
                  </div>
                  <div className="space-y-4">
                    {tasks?.map((task) => (
                      <div key={task.id} className="flex gap-3 group cursor-pointer" onClick={() => toggleTaskStatus(task.id, task.status)}>
                        <div className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                          task.status === 'Done' ? 'bg-primary shadow-[0_0_8px_rgba(var(--primary),0.5)]' : 
                          'bg-muted'
                        }`}></div>
                        <div className="flex-1">
                          <p className={`text-xs font-bold ${task.status === 'Done' ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{task.title}</p>
                          <p className="text-[10px] text-muted-foreground font-medium">{task.assignedRole || 'Unassigned'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </main>
    </div>
  );
}
