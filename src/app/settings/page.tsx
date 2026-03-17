"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, Bell, Shield, Rocket, Command, ArrowLeft, 
  Settings as SettingsIcon, LogOut, Moon, Globe, Zap 
} from "lucide-react";
import Link from 'next/link';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { user } = useUser();
  const { firestore } = useFirestore();

  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  const [name, setName] = useState(userData?.name || "");

  const handleUpdateProfile = async () => {
    if (!userRef) return;
    try {
      await updateDoc(userRef, { name });
      toast({ title: "Profile Updated", description: "Your elite profile has been synchronized." });
    } catch (e) {
      toast({ variant: "destructive", title: "Update Failed", description: "Could not sync changes." });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="h-20 border-b border-white/[0.05] px-8 flex items-center justify-between backdrop-blur-md sticky top-0 bg-black/40 z-50">
        <div className="flex items-center gap-6">
           <Link href="/dashboard" className="p-2.5 hover:bg-white/[0.05] rounded-full transition-colors"><ArrowLeft className="h-5 w-5" /></Link>
           <h2 className="text-2xl font-black tracking-tighter">System Configuration</h2>
        </div>
        <Button variant="ghost" className="text-destructive font-black gap-2 hover:bg-destructive/10">
          <LogOut className="h-4 w-4" /> Terminate Session
        </Button>
      </header>

      <main className="max-w-4xl mx-auto py-16 px-6">
        <Tabs defaultValue="account" className="space-y-12">
          <TabsList className="bg-white/[0.02] h-16 p-1.5 rounded-[1.5rem] border border-white/[0.05] gap-1 backdrop-blur-xl">
            <TabsTrigger value="account" className="font-black px-12 rounded-[1.25rem] transition-all h-full">Identity</TabsTrigger>
            <TabsTrigger value="notifications" className="font-black px-12 rounded-[1.25rem] transition-all h-full">Signals</TabsTrigger>
            <TabsTrigger value="security" className="font-black px-12 rounded-[1.25rem] transition-all h-full">Encryption</TabsTrigger>
          </TabsList>

          <TabsContent value="account" className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <Card className="glass-card border-none rounded-[2.5rem] p-10">
              <CardHeader className="p-0 mb-10">
                <CardTitle className="text-3xl font-black">Identity Core</CardTitle>
                <CardDescription className="text-lg font-bold">Manage your public persona on the network.</CardDescription>
              </CardHeader>
              <CardContent className="p-0 space-y-8">
                <div className="grid gap-4">
                  <Label className="font-black uppercase tracking-widest text-xs text-muted-foreground">Display Name</Label>
                  <Input 
                    placeholder="e.g. Jason Bourne" 
                    className="h-14 rounded-xl border-2 font-bold" 
                    defaultValue={userData?.name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="grid gap-4">
                  <Label className="font-black uppercase tracking-widest text-xs text-muted-foreground">System Role</Label>
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold flex items-center gap-3">
                    <Zap className="h-5 w-5" /> {userData?.role || 'Elite Builder'}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-0 mt-10">
                <Button className="h-14 px-12 rounded-xl font-black shadow-xl shadow-primary/20" onClick={handleUpdateProfile}>
                  Save Synchronization
                </Button>
              </CardFooter>
            </Card>

            <Card className="glass-card border-none rounded-[2.5rem] p-10">
              <CardHeader className="p-0 mb-10">
                <CardTitle className="text-3xl font-black">Preferences</CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-6">
                <div className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.02] border">
                  <div className="space-y-1">
                    <p className="font-black text-lg">Public Ledger</p>
                    <p className="text-sm text-muted-foreground font-bold">Allow your verified proof to be seen by recruiters.</p>
                  </div>
                  <Switch checked />
                </div>
                <div className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.02] border">
                  <div className="space-y-1">
                    <p className="font-black text-lg">Elite Mode</p>
                    <p className="text-sm text-muted-foreground font-bold">Activate advanced AI strategic suggestions.</p>
                  </div>
                  <Switch checked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-8">
             <Card className="glass-card border-none rounded-[2.5rem] p-10 text-center py-24">
                <Bell className="h-16 w-16 text-muted-foreground/20 mx-auto mb-6" />
                <h3 className="text-2xl font-black mb-2">Signal Streams</h3>
                <p className="text-muted-foreground font-bold mb-8">Configure how you receive venture updates and squad matches.</p>
                <Button variant="outline" className="rounded-xl border-2 font-black">Enable System Alerts</Button>
             </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}