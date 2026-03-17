"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Rocket, ArrowRight, Check, Sparkles, Loader2, 
  User, BookOpen, GraduationCap, School, Code, Briefcase
} from "lucide-react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";

export default function OnboardingPage() {
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirestore();
  const router = useRouter();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Profile State
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState("");
  const [goal, setGoal] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");

  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleFinish = async () => {
    if (!userRef) return;
    setLoading(true);
    try {
      // Update User Base
      await updateDoc(userRef, {
        onboarded: true,
        updatedAt: serverTimestamp()
      });

      // Create/Update Profile
      const profileRef = doc(firestore!, 'profiles', user!.uid);
      await updateDoc(profileRef, {
        bio,
        skills: skills.split(',').map(s => s.trim()).filter(s => s),
        portfolioUrl,
        fullName: userData?.name || user?.email?.split('@')[0],
        updatedAt: serverTimestamp()
      }).catch(() => {
        // Fallback for first-time creation handled by security rules or initial setup
      });

      toast({ title: "Identity Synchronized", description: "Your elite command hub is ready." });
      router.push("/dashboard");
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failed", description: "Could not finalize profile." });
    } finally {
      setLoading(false);
    }
  };

  if (isUserLoading || !userData) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#020202]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const roleIcons = {
    student: BookOpen,
    solo: User,
    teacher: GraduationCap,
    org: School
  };
  const RoleIcon = roleIcons[userData.userType === 'institution' ? 'org' : (userData.role === 'mentor' ? 'teacher' : (userData.userType === 'student' ? 'student' : 'solo'))] || Rocket;

  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 blur-[150px] rounded-full" />
      
      <div className="w-full max-w-2xl relative z-10 space-y-8">
        <div className="flex justify-between items-center px-4">
           <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2 rounded-xl">
                 <RoleIcon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Protocol Step {step} of 3</span>
           </div>
           <div className="flex gap-1.5">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 w-8 rounded-full transition-all duration-500 ${step >= i ? 'bg-primary shadow-[0_0_10px_rgba(83,54,226,0.5)]' : 'bg-white/10'}`} />
              ))}
           </div>
        </div>

        <Card className="glass-card border-none rounded-[3rem] p-4 shadow-2xl overflow-hidden">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <CardHeader className="p-10 pb-6 text-center">
                <CardTitle className="text-4xl font-black">Refine Identity</CardTitle>
                <CardDescription className="text-lg font-bold opacity-60 mt-2">Introduce yourself to the network.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-4">
                   <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Professional Bio</Label>
                   <Textarea 
                     placeholder="Briefly describe your vision or current focus..."
                     className="min-h-[160px] rounded-[2rem] bg-white/[0.03] border-white/[0.08] p-6 text-lg font-bold focus-visible:ring-primary/20"
                     value={bio}
                     onChange={(e) => setBio(e.target.value)}
                   />
                </div>
                <div className="space-y-4">
                   <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Primary Portfolio / GitHub (URL)</Label>
                   <Input 
                     placeholder="https://github.com/..."
                     className="h-16 px-6 rounded-2xl bg-white/[0.03] border-white/[0.08] font-bold"
                     value={portfolioUrl}
                     onChange={(e) => setPortfolioUrl(e.target.value)}
                   />
                </div>
              </CardContent>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <CardHeader className="p-10 pb-6 text-center">
                <CardTitle className="text-4xl font-black text-white">Expertise Ledger</CardTitle>
                <CardDescription className="text-lg font-bold opacity-60 mt-2">What skills are you bringing to the Forge?</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-4">
                   <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Skills (Comma separated)</Label>
                   <Input 
                     placeholder="e.g. React, Python, UI Design, RAG"
                     className="h-16 px-6 rounded-2xl bg-white/[0.03] border-white/[0.08] font-bold text-lg"
                     value={skills}
                     onChange={(e) => setSkills(e.target.value)}
                   />
                   <p className="text-[10px] text-muted-foreground font-bold px-3 opacity-50 uppercase tracking-widest">These will be used for AI Squad Matchmaking.</p>
                </div>
                <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10 flex items-start gap-5">
                   <Code className="h-6 w-6 text-primary shrink-0 mt-1" />
                   <p className="text-sm font-medium leading-relaxed text-muted-foreground">
                      Verified builders receive priority access to high-stakes ventures. You can verify these skills later via the Academy tests.
                   </p>
                </div>
              </CardContent>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <CardHeader className="p-10 pb-6 text-center">
                <CardTitle className="text-4xl font-black">Mission Alignment</CardTitle>
                <CardDescription className="text-lg font-bold opacity-60 mt-2">What is your primary goal on DreamStack?</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-4">
                   <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Your Mission Goal</Label>
                   <Input 
                     placeholder="e.g. Build a startup, Learn AI, Find a squad"
                     className="h-16 px-6 rounded-2xl bg-white/[0.03] border-white/[0.08] font-bold text-lg"
                     value={goal}
                     onChange={(e) => setGoal(e.target.value)}
                   />
                </div>
                <div className="flex flex-col items-center py-6">
                   <div className="bg-primary/20 h-24 w-24 rounded-[2.5rem] flex items-center justify-center mb-6 shadow-2xl shadow-primary/20">
                      <Sparkles className="h-10 w-10 text-primary animate-pulse" />
                   </div>
                   <h3 className="text-2xl font-black">Ready for Launch</h3>
                   <p className="text-muted-foreground font-bold mt-2">Initializing elite environment...</p>
                </div>
              </CardContent>
            </div>
          )}

          <CardFooter className="p-10 pt-0 flex gap-4">
            {step > 1 && (
              <Button variant="outline" className="h-16 flex-1 rounded-2xl border-white/10 bg-white/[0.02] font-black" onClick={handleBack}>
                Previous Protocol
              </Button>
            )}
            {step < 3 ? (
              <Button className="h-16 flex-1 rounded-2xl font-black text-lg shadow-xl shadow-primary/20" onClick={handleNext}>
                Next Protocol <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            ) : (
              <Button 
                className="h-16 flex-1 rounded-2xl font-black text-lg shadow-xl shadow-primary/30" 
                onClick={handleFinish}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : "Authorize Entry"}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
