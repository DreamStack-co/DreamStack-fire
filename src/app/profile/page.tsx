"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Github, Globe, Plus, CheckCircle2, AlertCircle, Loader2, Star, Zap, User, 
  GraduationCap, ShieldCheck, Rocket, BrainCircuit, Trophy, CircleDollarSign, TrendingUp,
  School
} from "lucide-react";
import { aiVerifyProof } from "@/ai/flows/ai-verify-proof-flow";
import { toast } from "@/hooks/use-toast";
import Link from 'next/link';
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

export default function ProfilePage() {
  const { firestore } = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isVerifying, setIsVerifying] = useState(false);
  const [proofUrl, setProofUrl] = useState("");
  const [proofDesc, setProofDesc] = useState("");
  
  // Real-time user data
  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  // Institution data if linked
  const instRef = useMemoFirebase(() => {
    if (!firestore || !userData?.orgId) return null;
    return doc(firestore, 'institutions', userData.orgId);
  }, [firestore, userData]);
  const { data: instData } = useDoc(instRef);

  const [verifiedWork, setVerifiedWork] = useState([
    { id: '1', type: 'code', url: 'github.com/jason/ecotrack', description: 'Backend for EcoTrack', aiVerified: true, contribution: 85 },
    { id: '2', type: 'code', url: 'github.com/jason/neuralnote', description: 'Vector Search Logic', aiVerified: true, contribution: 100 }
  ]);

  const [skills] = useState([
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
          aiVerified: true,
          contribution: 100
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

  const updateUserRole = (role: string) => {
    if (!firestore || !user) return;
    updateDoc(doc(firestore, 'users', user.uid), { role });
  };

  if (isUserLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;

  return (
    <div className="container py-12 max-w-6xl px-4 mx-auto">
      <div className="flex flex-col gap-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b pb-12">
          <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tight">Venture Portfolio</h1>
            <p className="text-muted-foreground text-xl font-medium">Verified Identity: <span className="text-primary font-bold">{userData?.userType === 'institution' ? 'Institutional Partner' : 'Elite Builder'}</span>.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="space-y-1 w-full md:w-48">
              <Label className="text-[10px] font-black uppercase text-muted-foreground">Functional Role</Label>
              <Select value={userData?.role || 'student'} onValueChange={updateUserRole}>
                <SelectTrigger className="rounded-xl border-2 h-10 font-bold">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student" className="font-bold">Student</SelectItem>
                  <SelectItem value="mentor" className="font-bold">Mentor</SelectItem>
                  <SelectItem value="admin" className="font-bold">Admin</SelectItem>
                  <SelectItem value="entrepreneur" className="font-bold">Entrepreneur</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {instData && (
              <Badge className="h-10 px-4 rounded-xl gap-2 bg-accent text-accent-foreground font-black">
                <School className="h-4 w-4" /> {instData.name}
              </Badge>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <aside className="lg:col-span-1 space-y-8">
            <Card className="border-none shadow-xl bg-card overflow-hidden">
               <div className="h-24 bg-gradient-to-r from-primary to-accent"></div>
               <div className="px-6 -mt-12 text-center pb-8">
                  <div className="relative inline-block mb-4">
                    <div className="h-24 w-24 rounded-3xl border-4 border-background overflow-hidden bg-muted mx-auto">
                       <img src={`https://picsum.photos/seed/${user?.uid}/200/200`} alt="Avatar" className="object-cover h-full w-full" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-1.5 rounded-xl border-4 border-background shadow-lg">
                       <Star className="h-4 w-4 text-white fill-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-black">{userData?.name || user?.email?.split('@')[0]}</h3>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-6">Reputation: {userData?.reputation || 0}</p>
                  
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
                    <Button variant="outline" className="w-full justify-start gap-3 rounded-xl border-2" asChild>
                      <Link href="/institutions/register">
                        <School className="h-5 w-5" /> Link Institution
                      </Link>
                    </Button>
                  </div>
               </div>
            </Card>

            <Card className="border-none shadow-xl bg-primary text-primary-foreground p-6">
               <h4 className="font-bold flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5" /> Contribution Pulse
               </h4>
               <div className="space-y-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <span className="text-[10px] uppercase font-black opacity-80">Reliability</span>
                    <p className="text-xl font-black">98.4%</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl">
                    <span className="text-[10px] uppercase font-black opacity-80">Total Bounties</span>
                    <p className="text-xl font-black">$4,250</p>
                  </div>
               </div>
            </Card>
          </aside>

          <div className="lg:col-span-3 space-y-12">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-6">
                  <h2 className="text-3xl font-black">Reputation Ledger</h2>
                  <div className="space-y-4">
                     {verifiedWork.map((work) => (
                       <Card key={work.id} className="border-none shadow-md hover:shadow-xl transition-all group relative overflow-hidden">
                         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
                         <CardContent className="p-6">
                           <div className="flex items-start justify-between mb-4">
                             <div className="p-3 bg-muted rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                               <ShieldCheck className="h-6 w-6" />
                             </div>
                             <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-black text-[10px] uppercase gap-1 px-3">
                               {work.contribution}% Contribution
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

               <div className="space-y-6">
                 <h2 className="text-3xl font-black">Mint Reputation</h2>
                 <Card className="border-2 border-primary/10 bg-muted/20 shadow-none rounded-3xl overflow-hidden">
                    <CardHeader className="p-8">
                      <CardTitle className="text-xl font-black flex items-center gap-2">
                        <Plus className="h-5 w-5 text-primary" /> New Work Proof
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-8 space-y-6">
                      <div className="space-y-2">
                        <Label className="font-bold text-[10px] text-muted-foreground uppercase">Work URL</Label>
                        <Input 
                          placeholder="GitHub repo or Portfolio link" 
                          className="h-12 rounded-xl border-2"
                          value={proofUrl}
                          onChange={(e) => setProofUrl(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="font-bold text-[10px] text-muted-foreground uppercase">Description</Label>
                        <Input 
                          placeholder="Describe your role and impact" 
                          className="h-12 rounded-xl border-2"
                          value={proofDesc}
                          onChange={(e) => setProofDesc(e.target.value)}
                        />
                      </div>
                      <Button 
                        onClick={handleVerify} 
                        disabled={isVerifying || !proofUrl}
                        className="w-full h-12 rounded-xl font-black shadow-lg"
                      >
                        {isVerifying ? <Loader2 className="h-5 w-5 animate-spin" /> : "Verify Proof"}
                      </Button>
                    </CardContent>
                 </Card>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}