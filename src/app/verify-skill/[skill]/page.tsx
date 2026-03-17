
"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, ShieldCheck, Zap, BrainCircuit, CheckCircle2 } from "lucide-react";
import { generateSkillChallenge, evaluateSkillSubmission, type GenerateChallengeOutput } from "@/ai/flows/ai-skill-test-flow";
import { toast } from "@/hooks/use-toast";
import Link from 'next/link';

export default function SkillTestPage() {
  const params = useParams();
  const router = useRouter();
  const skill = decodeURIComponent(params.skill as string);
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [challenge, setChallenge] = useState<GenerateChallengeOutput['challenge'] | null>(null);
  const [submission, setSubmission] = useState("");
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const fetchChallenge = async () => {
      try {
        const data = await generateSkillChallenge({ skill, difficulty: 'intermediate' });
        setChallenge(data.challenge);
      } catch (e) {
        toast({ variant: "destructive", title: "Error", description: "Failed to generate challenge. Try again." });
      } finally {
        setLoading(false);
      }
    };
    fetchChallenge();
  }, [skill]);

  const handleSubmit = async () => {
    if (!submission.trim()) return;
    setSubmitting(true);
    try {
      const evaluation = await evaluateSkillSubmission({
        skill,
        challenge: challenge?.question || "",
        submission
      });
      setResult(evaluation);
      if (evaluation.isVerified) {
        toast({ title: "Verification Successful!", description: `You've earned the ${evaluation.level} badge for ${skill}.` });
      } else {
        toast({ variant: "destructive", title: "Challenge Not Met", description: "Review the feedback and try again." });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Evaluation service failed. Please retry." });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="font-bold text-muted-foreground">Architecting your {skill} challenge...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link href="/profile" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Portfolio
        </Link>

        {!result ? (
          <Card className="border-none shadow-2xl overflow-hidden">
            <div className="h-2 bg-primary"></div>
            <CardHeader className="p-8">
              <div className="flex justify-between items-start mb-4">
                <Badge className="bg-primary/10 text-primary border-none font-bold px-3">Intermediate Challenge</Badge>
                <BrainCircuit className="h-8 w-8 text-primary opacity-20" />
              </div>
              <CardTitle className="text-3xl font-black">Verify your {skill} Expertise</CardTitle>
              <CardDescription className="text-lg">
                Complete this mini-challenge to earn an AI-authenticated badge for your profile.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 space-y-8">
              <div className="p-6 bg-muted/30 rounded-2xl border-2 border-dashed border-muted">
                <h4 className="font-black text-sm uppercase tracking-widest text-muted-foreground mb-4">The Challenge</h4>
                <p className="text-lg font-medium leading-relaxed mb-6">{challenge?.question}</p>
                {challenge?.context && (
                  <pre className="bg-card p-4 rounded-xl border font-mono text-sm overflow-x-auto mb-6">
                    {challenge.context}
                  </pre>
                )}
                <div className="space-y-2">
                  <h5 className="text-[10px] font-black uppercase text-primary tracking-widest">Requirements</h5>
                  <ul className="space-y-1">
                    {challenge?.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-medium">
                        <CheckCircle2 className="h-3 w-3 text-primary" /> {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <label className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Your Submission</label>
                <Textarea 
                  placeholder="Paste your code or detailed answer here..." 
                  className="min-h-[250px] rounded-2xl border-2 font-mono text-sm focus-visible:ring-primary/20"
                  value={submission}
                  onChange={(e) => setSubmission(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="px-8 pb-8">
              <Button 
                className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/25"
                onClick={handleSubmit}
                disabled={submitting || !submission}
              >
                {submitting ? <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Auditing Submission...</> : "Submit for AI Authentication"}
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card className={`border-none shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500 ${result.isVerified ? 'bg-gradient-to-br from-card to-green-50/30' : 'bg-gradient-to-br from-card to-red-50/30'}`}>
            <CardHeader className="p-8 text-center">
               <div className={`mx-auto w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-xl ${result.isVerified ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                  {result.isVerified ? <ShieldCheck className="h-12 w-12" /> : <Zap className="h-12 w-12" />}
               </div>
               <CardTitle className="text-4xl font-black mb-2">
                 {result.isVerified ? "Skill Authenticated!" : "Authentication Failed"}
               </CardTitle>
               <div className="flex justify-center gap-4 items-center">
                  <Badge variant="secondary" className="font-black text-xl px-4 py-1">{result.score}%</Badge>
                  {result.isVerified && <Badge className="bg-primary text-white font-black px-4 py-1 uppercase">{result.level} LEVEL</Badge>}
               </div>
            </CardHeader>
            <CardContent className="px-8 text-center space-y-6 pb-12">
               <div className="p-6 bg-background/50 backdrop-blur rounded-3xl border shadow-sm max-w-xl mx-auto">
                  <h4 className="font-black text-xs uppercase tracking-widest text-muted-foreground mb-4">AI Feedback Ledger</h4>
                  <p className="text-lg font-medium leading-relaxed italic">"{result.feedback}"</p>
               </div>
               
               {result.isVerified ? (
                 <Button asChild size="lg" className="rounded-full px-12 h-14 text-lg font-black shadow-xl">
                   <Link href="/profile">View Updated Portfolio</Link>
                 </Button>
               ) : (
                 <Button variant="outline" size="lg" className="rounded-full px-12 h-14 text-lg font-bold" onClick={() => setResult(null)}>
                   Attempt Retake
                 </Button>
               )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
