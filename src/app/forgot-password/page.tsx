
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, Mail, Loader2, ArrowLeft, Send } from "lucide-react";
import { useAuth } from "@/firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import { toast } from "@/hooks/use-toast";

export default function ForgotPasswordPage() {
  const { auth } = useAuth();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setIsSent(true);
      toast({ title: "Signal Transmitted", description: "Recovery link sent to your email node." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Transmission Failed", description: "Could not send recovery signal. Verify email node." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full" />
      
      <div className="w-full max-w-md relative z-10 space-y-8">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors font-black uppercase tracking-widest">
          <ArrowLeft className="h-4 w-4" /> Return to Login
        </Link>

        <Card className="glass-card border-none rounded-[3.5rem] p-4 shadow-2xl">
          <CardHeader className="p-8 pb-4 text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
               <Mail className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-black">Recover Access</CardTitle>
            <CardDescription className="font-bold opacity-60">Reset your secure access key.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {!isSent ? (
              <form onSubmit={handleReset} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-2">Registered Email</Label>
                  <Input 
                    type="email" 
                    placeholder="name@nexus.com" 
                    className="h-14 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full h-14 rounded-2xl font-black text-lg shadow-xl shadow-primary/20" disabled={isLoading}>
                  {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : "Send Recovery Signal"}
                </Button>
              </form>
            ) : (
              <div className="text-center space-y-6 py-4">
                <div className="p-6 rounded-[2rem] bg-primary/5 border border-primary/10">
                   <p className="text-lg font-bold leading-relaxed text-white/80">
                     A recovery link has been transmitted to <span className="text-primary">{email}</span>. 
                     Check your inbox to re-establish access.
                   </p>
                </div>
                <Button asChild variant="outline" className="w-full h-14 rounded-2xl border-white/10 bg-white/[0.02] font-black">
                  <Link href="/login">Return to Command Center</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
