
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, Mail, Lock, Loader2, Github } from "lucide-react";
import { useAuth, useUser, useFirestore } from "@/firebase";
import { signInWithEmailAndPassword, GoogleAuthProvider, GithubAuthProvider, signInWithPopup } from "firebase/auth";
import { toast } from "@/hooks/use-toast";
import { doc, getDoc } from "firebase/firestore";

export default function LoginPage() {
  const { auth } = useAuth();
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirestore();
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Persistence Check: If already logged in, move to dashboard
  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Access Authorized", description: "Identity node synchronized." });
      router.push("/dashboard");
    } catch (error: any) {
      let message = "Could not authenticate session.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        message = "Invalid credentials. Identity match failed.";
      } else if (error.code === 'auth/invalid-email') {
        message = "Malformed email signal detected.";
      }
      toast({ variant: "destructive", title: "Authentication Failed", description: message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (providerName: 'google' | 'github') => {
    setIsLoading(true);
    try {
      const provider = providerName === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      // Check if user has an identity doc
      const userDoc = await getDoc(doc(firestore!, 'users', result.user.uid));
      if (!userDoc.exists()) {
        router.push("/register"); // Redirect to establish role
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Handshake Failed", description: "Social identity synchronization failed." });
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading) {
    return <div className="h-screen flex items-center justify-center bg-[#020202]"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }

  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full" />
      
      <div className="w-full max-w-md relative z-10 space-y-8">
        <div className="text-center space-y-4">
          <Link href="/" className="inline-flex items-center gap-4 group">
            <div className="bg-primary rounded-2xl p-3 shadow-2xl shadow-primary/20 group-hover:scale-110 transition-transform">
              <Rocket className="h-8 w-8 text-white" />
            </div>
            <span className="text-4xl font-black tracking-tighter text-white">DreamStack</span>
          </Link>
          <h2 className="text-xl font-bold text-muted-foreground opacity-60">Initialize your session.</h2>
        </div>

        <Card className="glass-card border-none rounded-[3.5rem] p-4 shadow-2xl">
          <CardHeader className="p-8 pb-4 text-center">
            <CardTitle className="text-3xl font-black">Welcome Back</CardTitle>
            <CardDescription className="font-bold opacity-60">Access your elite command hub.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                  <Input 
                    type="email" 
                    placeholder="name@nexus.com" 
                    className="h-14 pl-12 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-2">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Password</Label>
                  <Link href="/forgot-password" title="Recover Access" className="text-[9px] font-black uppercase text-primary hover:underline">Forgot Access Key?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="h-14 pl-12 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-14 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : "Authorize Access"}
              </Button>
            </form>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                <span className="bg-[#0c0c14] px-4 text-muted-foreground">Or connect with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="h-14 rounded-2xl border-white/10 bg-white/[0.02] hover:bg-white/[0.05] font-black gap-3 transition-all"
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              <Button 
                variant="outline" 
                className="h-14 rounded-2xl border-white/10 bg-white/[0.02] hover:bg-white/[0.05] font-black gap-3 transition-all"
                onClick={() => handleSocialLogin('github')}
                disabled={isLoading}
              >
                <Github className="h-5 w-5" />
                GitHub
              </Button>
            </div>
          </CardContent>
          <CardFooter className="p-8 pt-0 justify-center">
            <p className="text-sm font-bold text-muted-foreground opacity-60">
              New to the system? <Link href="/register" className="text-primary hover:underline ml-1">Establish Identity</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
