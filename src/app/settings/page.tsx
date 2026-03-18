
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
  Key, ShieldCheck, Fingerprint, Sparkles, MessageCircle, Github,
  Slack, Twitter, Linkedin, Instagram, Share2, Loader2, Link2, Unlink,
  Camera, Upload
} from "lucide-react";
import Link from 'next/link';
import { useUser, useFirestore, useDoc, useMemoFirebase, useAuth, useCollection } from '@/firebase';
import { doc, updateDoc, serverTimestamp, collection } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { syncIntegration, disconnectIntegration, type IntegrationProvider } from '@/lib/integration-service';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function SettingsPage() {
  const { user } = useUser();
  const { firestore } = useFirestore();
  const { auth } = useAuth();
  const router = useRouter();

  // User state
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

  // Integrations state
  const integrationsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'integrations');
  }, [firestore, user]);
  const { data: activeIntegrations, isLoading: isIntegrationsLoading } = useCollection(integrationsQuery);

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  useEffect(() => {
    if (userData) setName(userData.name || "");
    if (profileData) {
      setBio(profileData.bio || "");
      setWhatsapp(profileData.whatsappNumber || "");
      setAvatarUrl(profileData.avatarUrl || "");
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
        avatarUrl: avatarUrl || profileData?.avatarUrl,
        updatedAt: serverTimestamp() 
      });
      toast({ title: "Protocol Synchronized", description: "Your elite identity has been updated across the network." });
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Failed", description: "Could not authorize profile update." });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleToggleIntegration = async (provider: IntegrationProvider, isConnected: boolean) => {
    if (!firestore || !user) return;
    setIsSyncing(provider);
    try {
      if (isConnected) {
        await disconnectIntegration(firestore, user.uid, provider);
        toast({ title: "Node Terminated", description: `The ${provider} handshake has been removed.` });
      } else {
        const mockConfig = provider === 'whatsapp' ? { phoneNumber: whatsapp } : { webhookUrl: 'https://api.dreamstack.io/v1/mock-node' };
        await syncIntegration(firestore, user.uid, provider, mockConfig);
        toast({ title: "Node Synchronized", description: `Elite connection to ${provider} is now active.` });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Handshake Failed", description: "Could not establish network node connection." });
    } finally {
      setIsSyncing(null);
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

  const availableIntegrations = [
    { id: 'discord', icon: MessageCircle, label: 'Discord', desc: 'Neural signal broadcasting via Webhooks.', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
    { id: 'whatsapp', icon: Phone, label: 'WhatsApp', desc: 'Mobile mission audits and tactical bursts.', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { id: 'github', icon: Github, label: 'GitHub', desc: 'Codebase auditing and architectural review.', color: 'text-white', bg: 'bg-white/10' },
    { id: 'slack', icon: Slack, label: 'Slack', desc: 'Enterprise-grade mission synchronization.', color: 'text-pink-400', bg: 'bg-pink-400/10' },
    { id: 'linkedin', icon: Linkedin, label: 'LinkedIn', desc: 'Professional venture broadcasting.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'twitter', icon: Twitter, label: 'X (Twitter)', desc: 'High-velocity market signals.', color: 'text-sky-400', bg: 'bg-sky-400/10' },
  ];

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

      <main className="max-w-6xl mx-auto py-20 px-6">
        <Tabs defaultValue="identity" className="space-y-16">
          <TabsList className="bg-white/[0.02] h-20 p-2 rounded-[2.5rem] border border-white/[0.05] gap-2 backdrop-blur-3xl">
            <TabsTrigger value="identity" className="font-black px-12 rounded-[2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-[10px] uppercase tracking-widest">
              <User className="h-4 w-4 mr-3" /> Identity
            </TabsTrigger>
            <TabsTrigger value="integrations" className="font-black px-12 rounded-[2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-[10px] uppercase tracking-widest">
              <Globe className="h-4 w-4 mr-3" /> Integration Hub
            </TabsTrigger>
            <TabsTrigger value="security" className="font-black px-12 rounded-[2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-[10px] uppercase tracking-widest">
              <Shield className="h-4 w-4 mr-3" /> Security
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
              <CardContent className="p-0 space-y-12">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                   <div className="space-y-6 flex flex-col items-center shrink-0">
                      <div className="relative group">
                         <Avatar className="h-40 w-40 border-4 border-white/10 rounded-[3rem]">
                            <AvatarImage src={avatarUrl || `https://picsum.photos/seed/${user?.uid}/200/200`} />
                            <AvatarFallback className="text-4xl font-black">U</AvatarFallback>
                         </Avatar>
                         <button className="absolute inset-0 bg-black/60 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center gap-2">
                            <Camera className="h-8 w-8 text-white" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-white">Update</span>
                         </button>
                      </div>
                      <div className="flex flex-col items-center">
                         <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-40">Identity Avatar</span>
                         <Input 
                           placeholder="Image URL" 
                           className="mt-4 h-10 rounded-xl bg-white/5 border-white/5 text-[10px] text-center" 
                           value={avatarUrl}
                           onChange={(e) => setAvatarUrl(e.target.value)}
                         />
                      </div>
                   </div>

                   <div className="flex-1 space-y-10 w-full max-w-2xl">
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
                   </div>
                </div>
              </CardContent>
              <CardFooter className="p-0 mt-16 flex justify-end">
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

          {/* INTEGRATION HUB */}
          <TabsContent value="integrations" className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700 outline-none">
            <div className="space-y-4">
               <h3 className="text-4xl font-black text-white/95 tracking-tighter">Elite Integration Hub</h3>
               <p className="text-xl text-muted-foreground font-bold opacity-60 max-w-2xl">Connect high-stakes nodes to your Venture command stream.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {availableIntegrations.map((int) => {
                const isConnected = activeIntegrations?.some(ai => ai.provider === int.id);
                const isBusy = isSyncing === int.id;

                return (
                  <Card key={int.id} className={`glass-card border-none rounded-[3.5rem] p-10 flex flex-col justify-between group transition-all duration-500 ${isConnected ? 'bg-primary/5 border-primary/20' : ''}`}>
                    <div className="space-y-8">
                       <div className="flex justify-between items-start">
                          <div className={`h-16 w-16 rounded-[1.5rem] ${int.bg} flex items-center justify-center ${int.color} group-hover:scale-110 transition-transform shadow-2xl`}>
                             <int.icon className="h-8 w-8" />
                          </div>
                          <Badge variant="outline" className={`font-black uppercase text-[9px] tracking-widest px-4 border-white/10 ${isConnected ? 'text-primary border-primary/40 bg-primary/5' : 'text-muted-foreground'}`}>
                             {isConnected ? 'Active Node' : 'Signal Offline'}
                          </Badge>
                       </div>
                       <div className="space-y-3">
                          <h4 className="text-2xl font-black text-white">{int.label}</h4>
                          <p className="text-sm font-bold text-muted-foreground opacity-60 leading-relaxed line-clamp-2">{int.desc}</p>
                       </div>
                    </div>
                    <Button 
                      variant={isConnected ? "outline" : "default"}
                      className={`mt-10 h-14 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl transition-all ${isConnected ? 'border-destructive/20 text-destructive hover:bg-destructive/10' : 'bg-primary shadow-primary/20'}`}
                      onClick={() => handleToggleIntegration(int.id as IntegrationProvider, !!isConnected)}
                      disabled={isBusy}
                    >
                      {isBusy ? <Loader2 className="h-5 w-5 animate-spin" /> : (isConnected ? <><Unlink className="h-4 w-4 mr-3" /> Terminate</> : <><Link2 className="h-4 w-4 mr-3" /> Handshake</>)}
                    </Button>
                  </Card>
                );
              })}
            </div>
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
        </Tabs>
      </main>
    </div>
  );
}
