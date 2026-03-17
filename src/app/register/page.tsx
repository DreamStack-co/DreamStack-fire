"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Rocket, Mail, Lock, Loader2, User, BookOpen, GraduationCap, School, Check, UserPlus 
} from "lucide-react";
import { useAuth, useUser, useFirestore } from "@/firebase";
import { initiateEmailSignUp, initiateGoogleSignIn } from "@/firebase/non-blocking-login";
import { toast } from "@/hooks/use-toast";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

type RoleType = "student" | "solo" | "teacher" | "org";

export default function RegisterPage() {
  const { auth } = useAuth();
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirestore();
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<RoleType>("student");
  const [isLoading, setIsLoading] = useState(false);
  const [isPendingDoc, setIsPendingDoc] = useState(false);

  // Effect to handle Firestore document creation after Auth success
  useEffect(() => {
    if (user && isPendingDoc && firestore) {
      const userRef = doc(firestore, 'users', user.uid);
      
      const userData = {
        uid: user.uid,
        email: user.email,
        name: name || user.email?.split('@')[0],
        userType: role === 'org' ? 'institution' : (role === 'student' ? 'student' : 'individual'),
        role: role === 'teacher' ? 'mentor' : (role === 'org' ? 'admin' : 'student'),
        createdAt: serverTimestamp(),
        reputation: 0,
        orgId: null,
        onboarded: false
      };

      // Create User
      setDoc(userRef, userData, { merge: true })
        .then(() => {
          // Create Initial Empty Profile
          const profileRef = doc(firestore, 'profiles', user.uid);
          return setDoc(profileRef, {
            fullName: userData.name,
            createdAt: serverTimestamp()
          }, { merge: true });
        })
        .then(() => {
          setIsPendingDoc(false);
          router.push("/onboarding");
        })
        .catch((err) => {
          console.error("Error creating user profile:", err);
          setIsPendingDoc(false);
        });
    } else if (user && !isUserLoading && !isPendingDoc) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, isPendingDoc, firestore, name, role, router]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please provide a name, email, and password." });
      return;
    }
    setIsLoading(true);
    setIsPendingDoc(true);
    initiateEmailSignUp(auth, email, password);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setIsPendingDoc(true);
    initiateGoogleSignIn(auth);
  };

  const roles = [
    { id: "student", label: "Student", desc: "Learning & Academic Goals", icon: BookOpen },
    { id: "solo", label: "Solo Builder", desc: "Founding & Productivity", icon: User },
    { id: "teacher", label: "Teacher", desc: "Mentoring & Content", icon: GraduationCap },
    { id: "org", label: "Organization", desc: "Institutional Admin", icon: School },
  ] as const;

  if (isUserLoading || (user && isPendingDoc)) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#020202] gap-6">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="font-black text-xs uppercase tracking-[0.4em] text-muted-foreground animate-pulse">Establishing Identity...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center p-6 lg:p-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/5 blur-[150px] rounded-full" />
      
      <div className="w-full max-w-5xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT: Branding & Vision */}
        <div className="hidden lg:flex flex-col space-y-10">
          <div className="flex items-center gap-5 group">
            <div className="bg-primary rounded-3xl p-4 shadow-2xl shadow-primary/30 group-hover:scale-110 transition-transform">
              <Rocket className="h-10 w-10 text-white" />
            </div>
            <span className="text-6xl font-black tracking-tighter text-white">DreamStack</span>
          </div>
          <h1 className="text-7xl font-black tracking-tighter leading-[0.85] text-white">
            Architect Your <br /><span className="gradient-text">Future Self.</span>
          </h1>
          <p className="text-2xl text-muted-foreground font-bold max-w-md opacity-60">
            Join the elite network of verified builders and institutional partners.
          </p>
          <div className="space-y-6 pt-10">
            <div className="flex items-center gap-4 text-white/40">
              <Check className="h-5 w-5 text-primary" />
              <span className="font-bold">AI-Verified Proof of Work</span>
            </div>
            <div className="flex items-center gap-4 text-white/40">
              <Check className="h-5 w-5 text-primary" />
              <span className="font-bold">Institutional Scale Networking</span>
            </div>
            <div className="flex items-center gap-4 text-white/40">
              <Check className="h-5 w-5 text-primary" />
              <span className="font-bold">Global Venture Command Hub</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Register Card */}
        <Card className="glass-card border-none rounded-[3.5rem] p-4 lg:p-8 shadow-2xl">
          <CardHeader className="p-8 pb-4 text-center lg:text-left">
            <CardTitle className="text-4xl font-black text-white">Create Identity</CardTitle>
            <CardDescription className="text-lg font-bold opacity-60 mt-2">Define your role on the ledger.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-10">
            <form onSubmit={handleRegister} className="space-y-10">
              {/* Profile Inputs */}
              <div className="grid gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Full Identity Name</Label>
                  <Input 
                    type="text" 
                    placeholder="e.g. Satoshi Nakamoto" 
                    className="h-16 px-6 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-black text-lg"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Primary Email</Label>
                    <Input 
                      type="email" 
                      placeholder="name@nexus.com" 
                      className="h-16 px-6 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Secure Pin/Pass</Label>
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="h-16 px-6 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                    />
                  </div>
                </div>
              </div>

              {/* Role Selection Grid */}
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-3">Select System Role</Label>
                <div className="grid grid-cols-2 gap-4">
                  {roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`p-5 rounded-[1.75rem] border-2 text-left transition-all relative overflow-hidden group ${
                        role === r.id 
                          ? 'bg-primary/10 border-primary shadow-[0_0_20px_rgba(83,54,226,0.2)]' 
                          : 'bg-white/[0.02] border-white/[0.08] hover:bg-white/[0.05] hover:border-white/20'
                      }`}
                    >
                      <div className={`h-10 w-10 rounded-xl mb-3 flex items-center justify-center transition-colors ${role === r.id ? 'bg-primary text-white' : 'bg-white/[0.05] text-muted-foreground'}`}>
                        <r.icon className="h-5 w-5" />
                      </div>
                      <div className="font-black text-sm mb-1">{r.label}</div>
                      <div className="text-[10px] font-bold text-muted-foreground opacity-50">{r.desc}</div>
                      {role === r.id && (
                        <div className="absolute top-4 right-4 h-5 w-5 bg-primary rounded-full flex items-center justify-center shadow-lg">
                          <Check className="h-3 w-3 text-white stroke-[3px]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full h-20 rounded-[1.75rem] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-[1.01] active:scale-95 transition-all" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : "Initialize Identity Hub"}
              </Button>
            </form>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                <span className="bg-[#0c0c14] px-6 text-muted-foreground">Standard Protocol Fallback</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full h-16 rounded-[1.5rem] border-white/10 bg-white/[0.02] hover:bg-white/[0.05] font-black gap-4 transition-all"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Fast-Track Identity
            </Button>
          </CardContent>
          <CardFooter className="p-8 pt-0 justify-center">
            <p className="text-sm font-bold text-muted-foreground opacity-60">
              Already indexed? <Link href="/login" className="text-primary hover:underline ml-1">Authenticate Identity</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
