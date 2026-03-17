"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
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

export default function Workspace({ params }: { params: { id: string } }) {
  const [message, setMessage] = useState("");
  const [isSolo, setIsSolo] = useState(true); // Defaulting to solo for demo
  const [isAdvising, setIsAdvising] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<AiSoloAdvisorOutput | null>(null);

  const milestones = [
    { name: "Finalize MVP Architecture", week: 1, status: "completed" },
    { name: "Core Algorithm Implementation", week: 2, status: "in-progress" },
    { name: "Frontend Visual Polish", week: 3, status: "todo" },
    { name: "Elite Proof Submission", week: 4, status: "todo" }
  ];

  const handleGetAdvice = async () => {
    setIsAdvising(true);
    try {
      const advice = await aiSoloAdvisor({
        projectTitle: "NeuralNote Solo",
        projectDescription: "A vector-search based note taking app for high-density academic research.",
        currentTasks: ["Implement RAG pipeline", "Design landing page"],
        completedTasks: ["Initial setup", "Auth module"],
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

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Workspace Sidebar */}
      <aside className="w-16 md:w-64 border-r bg-card flex flex-col transition-all">
        <div className="p-4 border-b">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold overflow-hidden">
            <div className="bg-primary rounded-lg p-1 shrink-0">
              <Rocket className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden md:inline truncate">{isSolo ? 'NeuralNote Solo' : 'EcoTrack Team'}</span>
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
                {/* Team member list here if needed */}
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
             {isSolo && (
               <Button size="sm" className="hidden sm:flex rounded-full bg-accent text-accent-foreground font-bold hover:bg-accent/90" onClick={() => setIsSolo(false)}>
                 <Users className="h-4 w-4 mr-2" /> Scale to Team
               </Button>
             )}
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Chat / Content Area */}
          <div className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex justify-center my-4">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground px-4 py-1 bg-muted rounded-full font-bold">Venture Initialized • Solo Command</span>
                </div>

                {!aiAdvice ? (
                  <Card className="border-dashed border-2 bg-muted/20">
                    <CardHeader className="text-center py-12">
                      <BrainCircuit className="h-12 w-12 text-primary mx-auto mb-4 opacity-50" />
                      <CardTitle className="text-xl font-bold">Your AI Co-Architect is Ready</CardTitle>
                      <CardDescription className="max-w-md mx-auto">
                        Ask for technical guidance, feature prioritization, or market analysis. Start by typing in the command bar below.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ) : (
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
                  placeholder="Query AI Advisor (e.g. 'How should I structure the API?')..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleGetAdvice()}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Button size="icon" variant="ghost" className="h-10 w-10 text-muted-foreground hover:bg-muted">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Button size="icon" className="h-10 w-10 rounded-xl shadow-lg shadow-primary/20" onClick={handleGetAdvice} disabled={isAdvising}>
                    {isAdvising ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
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
                    <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Milestones</h4>
                    <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-full">25% Done</span>
                  </div>
                  <div className="space-y-4">
                    {milestones.map((m) => (
                      <div key={m.name} className="flex gap-3 group">
                        <div className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                          m.status === 'completed' ? 'bg-primary shadow-[0_0_8px_rgba(var(--primary),0.5)]' : 
                          m.status === 'in-progress' ? 'bg-accent animate-pulse' : 'bg-muted'
                        }`}></div>
                        <div className="flex-1">
                          <p className={`text-xs font-bold ${m.status === 'completed' ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{m.name}</p>
                          <p className="text-[10px] text-muted-foreground font-medium">Target Week {m.week}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <Card className="bg-gradient-to-br from-primary to-accent border-none shadow-xl">
                    <CardContent className="p-4">
                       <h5 className="text-white font-black text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                          <Star className="h-3 w-3 fill-white" /> Elite Tip
                       </h5>
                       <p className="text-white/90 text-[10px] font-medium leading-relaxed">
                         "To reach Elite v3, ensure your solo repo has at least 80% test coverage and a verified deployment link."
                       </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="pt-6 border-t">
                  <Button variant="outline" className="w-full h-12 rounded-xl border-dashed border-2 hover:bg-muted font-bold text-xs">
                    View Task Ledger <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </main>
    </div>
  );
}
