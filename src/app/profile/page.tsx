
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Github, Globe, Plus, CheckCircle2, AlertCircle, Loader2, Star, Zap, User, GraduationCap, ShieldCheck, Rocket, BrainCircuit, Trophy } from "lucide-react";
import { aiVerifyProof } from "@/ai/flows/ai-verify-proof-flow";
import { toast } from "@/hooks/use-toast";
import Link from 'next/link';

export default function ProfilePage() {
  const [isVerifying, setIsVerifying] = useState(false);
  const [proofUrl, setProofUrl] = useState("");
  const [proofDesc, setProofDesc] = useState("");
  const [profileType, setProfileType] = useState<'individual' | 'student'>('individual');
  
  const [verifiedWork, setVerifiedWork] = useState([
    { id: '1', type: 'code', url: 'github.com/jason/ecotrack', description: 'Backend for EcoTrack', aiVerified: true },
    { id: '2', type: 'code', url: 'github.com/jason/neuralnote', description: 'Vector Search Logic', aiVerified: true }
  ]);

  const [skills, setSkills] = useState([
    { name: "React", verified: true, level: "Diamond" },
    { name: "Node.js", verified: true, level: "Gold" },
    { name: "Python", verified: false, level: null }
  ]);

  const handleVerify = async () => {
    if (!proofUrl || !proofDesc) return;
    setIsVerifying(true);
    try {
      const result = await aiVerifyProof({
        proofUrl,
        description: proofDesc,
        claimedSkills: ["React", "AI Architect"]
      });
      
      if (result.isVerified) {
        setVerifiedWork(prev => [...prev, {
          id: Date.now().toString(),
          type: proofUrl.includes('github') ? 'code' : 'image',
          url: proofUrl,
          description: proofDesc,
          aiVerified: true
        }]);
        toast({ title: "Proof Verified!", description: result.verificationNote });
      } else {
        toast({ variant: "destructive", title: "Verification Failed", description: result.verificationNote });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Verification service currently unavailable." });
    } finally {
      setIsVerifying(false);
      setProofUrl("");
      setProofDesc("");
    }
  };

  return (
    <div className="container py-12 max-w-6xl px-4 mx-auto">
      <div className="flex flex-col gap-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b pb-12">
          <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tight">Venture Portfolio</h1>
            <p className="text-muted-foreground text-xl font-medium">Your verified identity as an <span className="text-primary font-bold">Elite Builder</span>.</p>
          </div>
          <div className="flex gap-4 p-2 bg-muted rounded-2xl">
             <Button 
               variant={profileType === 'individual' ? 'default' : 'ghost'} 
               className="rounded-xl font-bold gap-2"
               onClick={() => setProfileType('individual')}
             >
               <User className="h-4 w-4" /> Individual
             </Button>
             <Button 
               variant={profileType === 'student' ? 'default' : 'ghost'} 
               className="rounded-xl font-bold gap-2"
               onClick={() => setProfileType('student')}
             >
               <GraduationCap className="h-4 w-4" /> Student
             </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1 space-y-8">
            <Card className="border-none shadow-xl bg-card overflow-hidden">
               <div className="h-24 bg-gradient-to-r from-primary to-accent"></div>
               <div className="px-6 -mt-12 text-center pb-8">
                  <div className="relative inline-block mb-4">
                    <div className="h-24 w-24 rounded-3xl border-4 border-background overflow-hidden bg-muted mx-auto">
                       <img src="https://picsum.photos/seed/jason/200/200" alt="Avatar" className="object-cover h-full w-full" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-1.5 rounded-xl border-4 border-background shadow-lg">
                       <Star className="h-4 w-4 text-white fill-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-black">Jason Miller</h3>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">Elite Solo Architect</p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-8 px-2">
                     {skills.map(s => (
                       <Badge 
                         key={s.name} 
                         variant={s.verified ? "default" : "secondary"} 
                         className={`px-3 py-0.5 font-bold transition-all ${s.verified ? 'bg-primary' : 'bg-muted text-muted-foreground'}`}
                       >
                         {s.verified && <CheckCircle2 className="h-3 w-3 mr-1" />}
                         {s.name}
                       </Badge>
                     ))}
                  </div>
                  
                  <div className="space-y-3 pt-6 border-t">
                    <Button variant="outline" className="w-full justify-start gap-3 rounded-xl border-2">
                      <Github className="h-5 w-5" /> Connected
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-3 rounded-xl border-2">
                      <Globe className="h-5 w-5" /> Link Portfolio
                    </Button>
                  </div>
               </div>
            </Card>

            <Card className="border-none shadow-xl bg-primary text-primary-foreground p-6">
               <h4 className="font-bold flex items-center gap-2 mb-4">
                  <Trophy className="h-5 w-5" /> Skill Badges
               </h4>
               <div className="space-y-4">
                  {skills.filter(s => s.verified).map(s => (
                    <div key={s.name} className="flex items-center gap-3 bg-white/10 p-3 rounded-xl group hover:bg-white/20 transition-colors">
                       <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                          <Zap className={`h-4 w-4 ${s.level === 'Diamond' ? 'text-blue-300' : 'text-yellow-300'}`} />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-xs font-bold">{s.name}</span>
                          <span className="text-[10px] font-medium opacity-75">{s.level} Certified</span>
                       </div>
                    </div>
                  ))}
                  <Button asChild variant="secondary" size="sm" className="w-full rounded-xl font-bold mt-4 text-[10px] uppercase">
                    <Link href="/verify-skill/Python">Verify New Skill</Link>
                  </Button>
               </div>
            </Card>
          </aside>

          <div className="lg:col-span-3 space-y-12">
            <Card className="border-2 border-primary/20 bg-primary/5 shadow-2xl rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Rocket className="h-32 w-32" />
              </div>
              <CardHeader className="p-8">
                <CardTitle className="text-2xl font-black flex items-center gap-2">
                  <Plus className="h-6 w-6 text-primary" /> Mint New Proof
                </CardTitle>
                <CardDescription className="text-lg font-medium">Submit your work for AI-audit and unlock Elite builder status.</CardDescription>
              </CardHeader>
              <CardContent className="px-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Proof URL</Label>
                    <Input 
                      placeholder="https://github.com/your-repo" 
                      className="h-14 rounded-xl border-2 focus-visible:ring-primary/20 text-lg"
                      value={proofUrl}
                      onChange={(e) => setProofUrl(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Venture Context</Label>
                    <Input 
                      placeholder="What does this work solve?" 
                      className="h-14 rounded-xl border-2 focus-visible:ring-primary/20 text-lg"
                      value={proofDesc}
                      onChange={(e) => setProofDesc(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="px-8 pb-8">
                <Button 
                  onClick={handleVerify} 
                  disabled={isVerifying || !proofUrl}
                  className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/25"
                >
                  {isVerifying ? <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Auditing Codebase...</> : "Verify & Feature in Portfolio"}
                </Button>
              </CardFooter>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                 <h2 className="text-3xl font-black">Skill Ledger</h2>
                 <div className="space-y-4">
                    {skills.map(s => (
                      <Card key={s.name} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden relative group">
                        <CardContent className="p-5 flex items-center justify-between">
                           <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-2xl ${s.verified ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                                 <BrainCircuit className="h-6 w-6" />
                              </div>
                              <div>
                                 <h4 className="font-black leading-none mb-1">{s.name}</h4>
                                 <p className="text-[10px] font-bold text-muted-foreground uppercase">{s.verified ? `${s.level} Authenticated` : 'Pending Verification'}</p>
                              </div>
                           </div>
                           {!s.verified ? (
                             <Button asChild size="sm" variant="outline" className="rounded-full font-bold">
                               <Link href={`/verify-skill/${s.name}`}>Take Test</Link>
                             </Button>
                           ) : (
                             <CheckCircle2 className="h-5 w-5 text-green-500" />
                           )}
                        </CardContent>
                        {s.verified && <div className="absolute top-0 right-0 bg-primary/10 px-2 py-0.5 text-[8px] font-black uppercase text-primary tracking-widest rounded-bl-lg">Verified</div>}
                      </Card>
                    ))}
                 </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end mb-4">
                   <h2 className="text-3xl font-black">Proof Ledger</h2>
                   <p className="text-xs font-bold text-muted-foreground">Last audit: Today</p>
                </div>
                <div className="space-y-4">
                  {verifiedWork.map((work) => (
                    <Card key={work.id} className="border-none shadow-md hover:shadow-xl transition-all group relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-3 bg-muted rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            <Github className="h-6 w-6" />
                          </div>
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-black text-[10px] uppercase gap-1 px-3">
                            <CheckCircle2 className="h-3 w-3" /> AI Authenticated
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-black text-lg group-hover:text-primary transition-colors">{work.description}</h4>
                          <p className="text-xs text-muted-foreground font-mono truncate">{work.url}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
