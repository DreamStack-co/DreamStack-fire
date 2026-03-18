
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { 
  User, Bell, Shield, Rocket, Command, ArrowLeft, 
  LogOut, Moon, Globe, Zap, Phone,
  Key, ShieldCheck, Fingerprint, Sparkles, MessageCircle, Github
} from "lucide-react";
import Link from 'next/link';
import { useUser, useFirestore, useDoc, useMemoFirebase, useAuth } from '@/firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { user } = useUser();
  const { firestore } = useFirestore();
  const { auth } = useAuth();
  const router = useRouter();

  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  const profileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'profiles', user.uid);
  }, [firestore, user]);
  const { data: profileData } = useDoc(profileRef);

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (userData) setName(userData.name || "");
    if (profileData) {
      setBio(profileData.bio || "");
      setWhatsapp(profileData.whatsappNumber || "");
    }
  }, [userData, profileData]);

  const handleUpdateProfile = async () => {
    if (!userRef || !profileRef) return;
    setIsUpdating(true);
    try {
      await updateDoc(userRef, { 
        name: name || userData?.name,
        updatedAt: serverTimestamp() 
      });
      await updateDoc(profileRef, { 
        bio: bio || profileData?.bio,
        whatsappNumber: whatsapp || profileData?.whatsappNumber,
        updatedAt: serverTimestamp() 
      });
      toast({ title: "Protocol Synchronized", description: "Your elite identity has been updated across the network." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failed", description: "Could not authorize profile update." });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to terminate session." });
    }
  };

  return (
    <div className="min-h-screen bg-[#020202]">
      {/* ELITE HEADER */}
      <header className="h-24 border-b border-white/[0.05] px-10 flex items-center justify-between backdrop-blur-3xl sticky top-0 bg-black/40 z-50">
        <div className="flex items-center gap-8">
           <Link href="/dashboard" className="p-3 hover:bg-white/[0.05] rounded-full transition-all text-muted-foreground hover:text-white border border-transparent hover:border-white/10 group">
             <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
           </Link>
           <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tighter text-white/90 flex items-center gap-4">
               System Configuration
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">DreamStack OS v2.5.0</p>
           </div>
        </div>
        <Button 
          variant="ghost" 
          onClick={handleLogout}
          className="h-12 px-8 rounded-full text-destructive font-black gap-3 hover:bg-destructive/10 transition-all border border-transparent hover:border-destructive/20"
        >
          <LogOut className="h-5 w-5" /> Terminate Session
        </Button>
      </header>

      <main className="max-w-5xl mx-auto py-20 px-6">
        <Tabs defaultValue="identity" className="space-y-16">
          <TabsList className="bg-white/[0.02] h-20 p-2 rounded-[2.5rem] border border-white/[0.05] gap-2 backdrop-blur-3xl">
            <TabsTrigger value="identity" className="font-black px-12 rounded-[2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-[10px] uppercase tracking-widest">
              <User className="h-4 w-4 mr-3" /> Identity
            </TabsTrigger>
            <TabsTrigger value="security" className="font-black px-12 rounded-[2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-[10px] uppercase tracking-widest">
              <Shield className="h-4 w-4 mr-3" /> Security
            </TabsTrigger>
            <TabsTrigger value="integrations" className="font-black px-12 rounded-[2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-[10px] uppercase tracking-widest">
              <Globe className="h-4 w-4 mr-3" /> Connect
            </TabsTrigger>
          </TabsList>

          {/* IDENTITY PROTOCOL */}
          <TabsContent value="identity" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 outline-none">
            <Card className="glass-card border-none rounded-[4rem] p-12 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <User className="h-40 w-40" />
              </div>
              <CardHeader className="p-0 mb-12">
                <CardTitle className="text-4xl font-black text-white/90">Identity Ledger</CardTitle>
                <CardDescription className="text-xl font-bold opacity-60">Manage your public presence within the DreamStack network.</CardDescription>
              </CardHeader>
              <CardContent className="p-0 space-y-10 max-w-2xl">
                <div className="space-y-4">
                  <Label className="font-black uppercase tracking-[0.3em] text-[10px] text-muted-foreground ml-3">Full Legal Name</Label>
                  <Input 
                    placeholder="e.g. Satoshi Nakamoto" 
                    className="h-16 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-black text-xl px-6" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-4">
                  <Label className="font-black uppercase tracking-[0.3em] text-[10px] text-muted-foreground ml-3">Professional Bio</Label>
                  <Textarea 
                    placeholder="Describe your vision or primary focus..." 
                    className="min-h-[160px] rounded-[2rem] bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold text-lg p-6" 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>
                <div className="space-y-4">
                  <Label className="font-black uppercase tracking-[0.3em] text-[10px] text-muted-foreground ml-3">WhatsApp Neural Node (E.164)</Label>
                  <div className="relative">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground opacity-30" />
                    <Input 
                      placeholder="+1234567890" 
                      className="h-16 rounded-2xl bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold text-lg px-14" 
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-0 mt-16">
                <Button 
                  className="h-16 px-16 rounded-2xl font-black text-lg shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all" 
                  onClick={handleUpdateProfile}
                  disabled={isUpdating}
                >
                  {isUpdating ? <Loader2 className="h-6 w-6 animate-spin" /> : "Authorize Sync"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* SECURITY PROTOCOL */}
          <TabsContent value="security" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 outline-none">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <Card className="glass-card border-none rounded-[3.5rem] p-12">
                <CardHeader className="p-0 mb-10">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Key className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-3xl font-black text-white/90">Access Cipher</CardTitle>
                  <CardDescription className="font-bold opacity-60">Update your security handshake credentials.</CardDescription>
                </CardHeader>
                <CardContent className="p-0 space-y-6">
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Current Handshake</Label>
                    <Input type="password" placeholder="••••••••" className="h-14 rounded-xl bg-white/5 border-white/10" />
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">New Encryption Pin</Label>
                    <Input type="password" placeholder="••••••••" className="h-14 rounded-xl bg-white/5 border-white/10" />
                  </div>
                  <Button className="w-full h-14 rounded-xl font-black shadow-xl shadow-primary/10">Rotate Cipher</Button>
                </CardContent>
              </Card>

              <Card className="glass-card border-none rounded-[3.5rem] p-12">
                <CardHeader className="p-0 mb-10">
                  <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                    <ShieldCheck className="h-7 w-7 text-accent" />
                  </div>
                  <CardTitle className="text-3xl font-black text-white/90">Advanced Protection</CardTitle>
                  <CardDescription className="font-bold opacity-60">High-stakes security protocols.</CardDescription>
                </CardHeader>
                <CardContent className="p-0 space-y-8">
                  <div className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                    <div className="space-y-1">
                      <p className="font-black text-lg flex items-center gap-3">
                        <Fingerprint className="h-5 w-5 text-accent" /> Bio-Link (2FA)
                      </p>
                      <p className="text-xs text-muted-foreground font-bold opacity-50">Require mobile app authentication.</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                    <div className="space-y-1">
                      <p className="font-black text-lg">Active Session Pulse</p>
                      <p className="text-xs text-muted-foreground font-bold opacity-50">Notify on every new mission entry.</p>
                    </div>
                    <Switch checked />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* INTEGRATIONS PROTOCOL */}
          <TabsContent value="integrations" className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 outline-none">
            <Card className="glass-card border-none rounded-[4rem] p-12 overflow-hidden">
              <CardHeader className="p-0 mb-12">
                <CardTitle className="text-4xl font-black text-white/90">Connection Labs</CardTitle>
                <CardDescription className="text-xl font-bold opacity-60">Link external command nodes to your Venture Hub.</CardDescription>
              </CardHeader>
              <CardContent className="p-0 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 rounded-[3rem] bg-indigo-500/5 border border-indigo-500/10 flex flex-col justify-between group hover:bg-indigo-500/10 transition-all">
                     <div className="space-y-6">
                        <div className="flex justify-between items-start">
                           <div className="h-16 w-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                              <MessageCircle className="h-8 w-8" />
                           </div>
                           <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 font-black uppercase text-[10px] tracking-widest px-4">Live Hub</Badge>
                        </div>
                        <div className="space-y-2">
                           <h4 className="text-2xl font-black text-white">Discord Signal</h4>
                           <p className="text-sm font-bold text-muted-foreground opacity-60 leading-relaxed">Broadcast strategic mission audits and venture status to Discord channels via neural webhooks.</p>
                        </div>
                     </div>
                     <Button className="mt-10 h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-black shadow-xl shadow-indigo-600/20">Authorize Discord Node</Button>
                  </div>

                  <div className="p-8 rounded-[3rem] bg-emerald-500/5 border border-emerald-500/10 flex flex-col justify-between group hover:bg-emerald-500/10 transition-all">
                     <div className="space-y-6">
                        <div className="flex justify-between items-start">
                           <div className="h-16 w-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                              <Phone className="h-8 w-8" />
                           </div>
                           <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 font-black uppercase text-[10px] tracking-widest px-4">Mobile Node</Badge>
                        </div>
                        <div className="space-y-2">
                           <h4 className="text-2xl font-black text-white">WhatsApp Protocol</h4>
                           <p className="text-sm font-bold text-muted-foreground opacity-60 leading-relaxed">Receive AI-audited mission summaries and tactical bursts directly on your mobile device.</p>
                        </div>
                     </div>
                     <Button className="mt-10 h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-500 font-black shadow-xl shadow-emerald-600/20">Sync Mobile Protocol</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function Loader2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-spin"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
