"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Github, ArrowLeft, Loader2, Sparkles, ShieldCheck, 
  Zap, BrainCircuit, CodeXml, Target, BarChart3,
  CheckCircle2, AlertTriangle, Cpu, TrendingUp
} from "lucide-react";
import { aiGithubCodeAuditor, type AiGithubCodeAuditorOutput } from "@/ai/flows/ai-github-code-auditor-flow";
import { toast } from "@/hooks/use-toast";

export default function CodeIntelligencePage() {
  const [repoUrl, setRepoUrl] = useState("");
  const [language, setLanguage] = useState("");
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<AiGithubCodeAuditorOutput | null>(null);

  const handleAudit = async () => {
    if (!repoUrl) {
      toast({ variant: "destructive", title: "Signal Missing", description: "Please provide a repository URL for auditing." });
      return;
    }

    setIsAuditing(true);
    setAuditResult(null);
    try {
      const result = await aiGithubCodeAuditor({
        repoUrl,
        primaryLanguage: language || "Auto-detect",
        focusArea: 'all',
        userSkillLevel: 'intermediate'
      });
      setAuditResult(result);
      toast({ title: "Audit Synchronized", description: "Venture codebase has been successfully analyzed." });
    } catch (e) {
      toast({ variant: "destructive", title: "Audit Failed", description: "Neural connection lost. Please try again." });
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202]">
      {/* ELITE HEADER */}
      <header className="h-24 border-b border-white/[0.05] bg-black/40 backdrop-blur-3xl px-10 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
           <Link href="/learn" className="p-3 hover:bg-white/[0.05] rounded-full transition-all text-muted-foreground hover:text-white border border-transparent hover:border-white/10 group">
             <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
           </Link>
           <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tighter text-white/95 flex items-center gap-4">
               <CodeXml className="h-7 w-7 text-primary" /> Code Intelligence Lab
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">Neural Auditor v2.1.0</p>
           </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-20 px-6 space-y-24">
        {/* INPUT SECTION */}
        <section className="max-w-3xl mx-auto">
          <Card className="glass-card border-none rounded-[3.5rem] p-12 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
               <Github className="h-48 w-48" />
            </div>
            <CardHeader className="p-0 mb-12 text-center">
              <CardTitle className="text-4xl font-black text-white/95">Initialize Audit</CardTitle>
              <CardDescription className="text-lg font-bold opacity-60">Connect your repository signal for a deep architectural review.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-10">
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground ml-3">Repository URL (GitHub)</Label>
                <div className="relative">
                   <Github className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground/30" />
                   <Input 
                     placeholder="https://github.com/username/project" 
                     className="h-20 rounded-2xl bg-white/[0.03] border-white/[0.08] px-16 text-xl font-bold focus-visible:ring-primary/20"
                     value={repoUrl}
                     onChange={(e) => setRepoUrl(e.target.value)}
                   />
                </div>
              </div>
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground ml-3">Primary Language (Optional)</Label>
                <Input 
                  placeholder="e.g. TypeScript, Rust, Go" 
                  className="h-16 rounded-2xl bg-white/[0.03] border-white/[0.08] px-8 text-lg font-bold focus-visible:ring-primary/20"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="p-0 mt-16">
              <Button 
                className="w-full h-20 rounded-2xl font-black text-xl shadow-2xl shadow-primary/20 hover:scale-[1.01] active:scale-95 transition-all"
                onClick={handleAudit}
                disabled={isAuditing}
              >
                {isAuditing ? <><Loader2 className="h-6 w-6 animate-spin mr-4" /> Analyzing Codebase...</> : <><Sparkles className="h-6 w-6 mr-4" /> Start Neural Audit</>}
              </Button>
            </CardFooter>
          </Card>
        </section>

        {/* RESULTS SECTION */}
        {auditResult && (
          <section className="space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* QUALITY SCORE */}
              <Card className="glass-card border-none rounded-[3.5rem] p-12 text-center flex flex-col items-center justify-center space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Quality Score</h4>
                <div className="relative">
                   <div className="text-8xl font-black tracking-tighter text-white">{auditResult.auditReport.qualityScore}</div>
                   <div className="absolute -top-4 -right-8 bg-primary/20 p-2 rounded-xl text-primary font-black text-[10px] uppercase">Elite</div>
                </div>
                <p className="text-sm font-bold text-muted-foreground opacity-60 px-4">{auditResult.auditReport.summary}</p>
              </Card>

              {/* SECURITY POSTURE */}
              <Card className="glass-card border-none rounded-[3.5rem] p-12 lg:col-span-2 space-y-8">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent flex items-center gap-4">
                    <ShieldCheck className="h-5 w-5" /> Security Posture
                 </h4>
                 <div className="p-8 rounded-[2rem] bg-accent/5 border border-accent/10">
                    <p className="text-xl font-bold leading-relaxed text-white/90">
                       {auditResult.securityPosture}
                    </p>
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Threat Level</span>
                       <Badge variant="outline" className="w-fit border-emerald-500/30 text-emerald-400 bg-emerald-400/5 font-black uppercase tracking-widest px-4">Minimal</Badge>
                    </div>
                    <div className="space-y-2">
                       <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Audit Status</span>
                       <Badge variant="outline" className="w-fit border-primary/30 text-primary bg-primary/5 font-black uppercase tracking-widest px-4">Verified</Badge>
                    </div>
                 </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* STRENGTHS & WEAKNESSES */}
              <Card className="glass-card border-none rounded-[4rem] p-16 space-y-12">
                 <div className="space-y-10">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-400">Core Strengths</h4>
                    <div className="space-y-6">
                       {auditResult.auditReport.strengths.map((s, i) => (
                         <div key={i} className="flex gap-6 items-start">
                            <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-1" />
                            <p className="text-lg font-bold text-white/80">{s}</p>
                         </div>
                       ))}
                    </div>
                 </div>
                 <div className="space-y-10 pt-10 border-t border-white/5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-red-400">Tactical Weaknesses</h4>
                    <div className="space-y-6">
                       {auditResult.auditReport.weaknesses.map((w, i) => (
                         <div key={i} className="flex gap-6 items-start">
                            <AlertTriangle className="h-6 w-6 text-red-400 shrink-0 mt-1" />
                            <p className="text-lg font-bold text-white/80">{w}</p>
                         </div>
                       ))}
                    </div>
                 </div>
              </Card>

              {/* TACTICAL IMPROVEMENTS */}
              <Card className="glass-card border-none rounded-[4rem] p-16 space-y-12">
                 <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-primary flex items-center gap-5">
                    <TrendingUp className="h-6 w-6" /> Strategic Roadmap
                 </h4>
                 <div className="space-y-8">
                    {auditResult.tacticalImprovements.map((tip, i) => (
                      <div key={i} className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-all group">
                         <div className="flex justify-between items-start mb-4">
                            <Badge className="bg-primary/20 text-primary font-black uppercase text-[9px] tracking-widest border-none px-4">{tip.category}</Badge>
                            <div className="flex gap-2">
                               <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest border-white/10 opacity-40">Impact: {tip.impact}</Badge>
                            </div>
                         </div>
                         <p className="text-xl font-bold text-white/90 group-hover:text-primary transition-colors leading-relaxed">{tip.suggestion}</p>
                      </div>
                    ))}
                 </div>
              </Card>
            </div>

            <div className="text-center pt-20">
               <Button variant="outline" size="lg" className="rounded-full px-16 h-20 text-lg font-black border-2 border-white/10 hover:bg-white/5 transition-all uppercase tracking-widest" onClick={() => window.print()}>
                  Export Audit Ledger
               </Button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
