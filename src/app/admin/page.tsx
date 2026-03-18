
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { 
  ShieldCheck, Users, Zap, Settings2, ArrowLeft, Loader2, 
  Activity, Globe, Search, MoreVertical, Trash2, ShieldAlert,
  Server, Cpu, Database, Network, ChevronRight
} from "lucide-react";
import { useFirestore, useUser, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, doc, updateDoc } from 'firebase/firestore';
import { updateGlobalConfig, setUserAdminStatus, getSystemTelemetry } from '@/lib/admin-service';
import { toast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AdminPanel() {
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [isInitializing, setIsInitializing] = useState(true);
  const [telemetry, setTelemetry] = useState<any>(null);

  // Check if current user is admin
  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  // Fetch all users for management
  const allUsersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), orderBy('createdAt', 'desc'));
  }, [firestore]);
  const { data: users, isLoading: isUsersLoading } = useCollection(allUsersQuery);

  // Global Config
  const configRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'system', 'config');
  }, [firestore]);
  const { data: globalConfig } = useDoc(configRef);

  useEffect(() => {
    if (firestore) {
      getSystemTelemetry(firestore).then(setTelemetry);
      setIsInitializing(false);
    }
  }, [firestore]);

  const handleToggleGlobalModule = async (moduleId: string, status: boolean) => {
    if (!firestore) return;
    try {
      const currentModules = globalConfig?.enabledGlobalModules || [];
      const newModules = status 
        ? [...currentModules, moduleId] 
        : currentModules.filter((m: string) => m !== moduleId);
      
      await updateGlobalConfig(firestore, { enabledGlobalModules: newModules });
      toast({ title: "Global Protocol Updated", description: `Module ${moduleId} has been rotated.` });
    } catch (e) {
      toast({ variant: "destructive", title: "Config Update Failed" });
    }
  };

  const handleUserRoleUpdate = async (targetId: string, isAdmin: boolean) => {
    if (!firestore) return;
    try {
      await setUserAdminStatus(firestore, targetId, isAdmin);
      toast({ title: "Identity Level Shifted", description: `User access rights have been synchronized.` });
    } catch (e) {
      toast({ variant: "destructive", title: "Elevation Failed" });
    }
  };

  if (!userData?.isAdmin) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#020202] text-center p-8">
         <ShieldAlert className="h-24 w-24 text-red-500 mb-8 animate-pulse" />
         <h1 className="text-5xl font-black text-white mb-4">Unauthorized Access</h1>
         <p className="text-muted-foreground text-xl max-w-md">Your identity node does not have the administrative clearance to access the Overlord Protocol.</p>
         <Button asChild className="mt-12 rounded-full px-12 h-14 font-black">
            <Link href="/dashboard">Return to Command Center</Link>
         </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020202]">
      {/* OVERLORD HEADER */}
      <header className="h-24 border-b border-white/[0.05] bg-black/40 backdrop-blur-3xl px-10 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
           <Link href="/dashboard" className="p-3 hover:bg-white/[0.05] rounded-full transition-all text-muted-foreground hover:text-white border border-transparent hover:border-white/10 group">
             <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
           </Link>
           <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tighter text-white/95 flex items-center gap-4">
               Overlord Protocol
             </h2>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary opacity-50">System Authority Level 5</p>
           </div>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3 bg-primary/10 px-5 py-2 rounded-full border border-primary/20">
              <Activity className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Core Operational</span>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-20 px-8 space-y-24">
        {/* TELEMETRY OVERVIEW */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { label: "Identity Nodes", value: telemetry?.totalUsers || 0, icon: Users, color: "text-blue-400" },
             { label: "Active Ventures", value: telemetry?.totalVentures || 0, icon: Zap, color: "text-purple-400" },
             { label: "Network Pulse", value: telemetry?.activeNodes || 0, icon: Globe, color: "text-emerald-400" },
             { label: "System Health", value: telemetry?.health || "Syncing", icon: Server, color: "text-primary" }
           ].map((stat, i) => (
             <Card key={i} className="glass-card border-none rounded-[2.5rem] p-10 space-y-6">
                <div className={`h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                   <stat.icon className="h-6 w-6" />
                </div>
                <div>
                   <p className="text-4xl font-black text-white/95 tracking-tighter">{stat.value}</p>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-40">{stat.label}</p>
                </div>
             </Card>
           ))}
        </section>

        {/* GLOBAL FEATURE CONTROL */}
        <section className="space-y-10">
           <div className="space-y-2">
              <h3 className="text-3xl font-black text-white/90 flex items-center gap-4">
                 <Settings2 className="h-6 w-6 text-primary" /> Global Logic Layer
              </h3>
              <p className="text-muted-foreground font-bold opacity-60">Architect the network by toggling high-stakes functional modules globally.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { id: 'academy', name: 'Academy Lab', desc: 'Skill verification and XP protocol.' },
                { id: 'forge', name: 'Venture Forge', desc: 'Mission-critical workspaces.' },
                { id: 'signals', name: 'Neural Signals', desc: 'Automated broadcasting nodes.' }
              ].map((mod) => {
                const isEnabled = globalConfig?.enabledGlobalModules?.includes(mod.id);
                return (
                  <Card key={mod.id} className="glass-card border-none rounded-[3rem] p-10 flex flex-col justify-between group">
                     <div className="space-y-6">
                        <div className="flex justify-between items-start">
                           <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                              <Cpu className="h-7 w-7" />
                           </div>
                           <Switch 
                             checked={isEnabled} 
                             onCheckedChange={(val) => handleToggleGlobalModule(mod.id, val)}
                           />
                        </div>
                        <div className="space-y-2">
                           <h4 className="text-2xl font-black text-white/90">{mod.name}</h4>
                           <p className="text-sm font-bold text-muted-foreground opacity-60 leading-relaxed">{mod.desc}</p>
                        </div>
                     </div>
                     <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${isEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                           {isEnabled ? 'Global Active' : 'Protocol Suspended'}
                        </span>
                     </div>
                  </Card>
                );
              })}
           </div>
        </section>

        {/* IDENTITY LEDGER (User Management) */}
        <section className="space-y-10">
           <div className="flex justify-between items-end">
              <div className="space-y-2">
                 <h3 className="text-3xl font-black text-white/90 flex items-center gap-4">
                    <Database className="h-6 w-6 text-primary" /> Identity Ledger
                 </h3>
                 <p className="text-muted-foreground font-bold opacity-60">Manage the network's builder nodes and their authority levels.</p>
              </div>
              <div className="relative w-96">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                 <Input placeholder="Search identity ledger..." className="h-12 pl-12 rounded-2xl bg-white/5 border-white/10" />
              </div>
           </div>

           <Card className="glass-card border-none rounded-[3.5rem] overflow-hidden">
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-white/[0.02] border-b border-white/[0.05]">
                       <tr>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Identity</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Protocol Tier</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Reputation</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Authority</th>
                          <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                       {isUsersLoading ? (
                         <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="h-10 w-10 animate-spin text-primary mx-auto opacity-20" /></td></tr>
                       ) : users?.map((u) => (
                         <tr key={u.id} className="hover:bg-white/[0.01] transition-colors group">
                            <td className="px-10 py-8">
                               <div className="flex items-center gap-5">
                                  <Avatar className="h-12 w-12 rounded-xl border border-white/10">
                                     <AvatarImage src={`https://picsum.photos/seed/${u.uid}/64/64`} />
                                     <AvatarFallback className="font-black">B</AvatarFallback>
                                  </Avatar>
                                  <div className="space-y-1">
                                     <p className="font-black text-white/90">{u.name}</p>
                                     <p className="text-[10px] font-bold text-muted-foreground opacity-40">{u.email}</p>
                                  </div>
                               </div>
                            </td>
                            <td className="px-10 py-8">
                               <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest border-white/10 px-3 h-6">
                                  {u.userType}
                               </Badge>
                            </td>
                            <td className="px-10 py-8">
                               <div className="flex items-center gap-3">
                                  <Zap className="h-3 w-3 text-primary fill-primary" />
                                  <span className="font-black text-lg">{u.reputation || 0}</span>
                                </div>
                            </td>
                            <td className="px-10 py-8">
                               <div className="flex items-center gap-4">
                                  <span className={`text-[9px] font-black uppercase tracking-widest ${u.isAdmin ? 'text-primary' : 'text-muted-foreground opacity-40'}`}>
                                     {u.isAdmin ? 'Overlord' : 'Standard'}
                                  </span>
                                  <Switch 
                                    checked={!!u.isAdmin} 
                                    onCheckedChange={(val) => handleUserRoleUpdate(u.id, val)}
                                    disabled={u.id === user?.uid}
                                  />
                               </div>
                            </td>
                            <td className="px-10 py-8 text-right">
                               <Button variant="ghost" size="icon" className="rounded-full hover:bg-red-500/10 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                  <Trash2 className="h-4 w-4" />
                               </Button>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </Card>
        </section>

        {/* SYSTEM LOGS (Conceptual Pulse) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           <Card className="glass-card border-none rounded-[4rem] p-16 space-y-10">
              <h4 className="text-2xl font-black text-white/90 flex items-center gap-4">
                 <Network className="h-6 w-6 text-primary" /> Network Events
              </h4>
              <div className="space-y-8">
                 {[
                   { type: 'Auth', msg: 'New identity node established from SF-Region.', time: '2m ago' },
                   { type: 'Build', msg: 'Venture "NeuralNote" launched successfully.', time: '15m ago' },
                   { type: 'Security', msg: 'Admin session established via Overlord Protocol.', time: '1h ago' }
                 ].map((log, i) => (
                   <div key={i} className="flex gap-6 items-start">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0 animate-pulse" />
                      <div className="space-y-1">
                         <p className="font-black text-sm text-white/80">{log.msg}</p>
                         <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-40">{log.type} • {log.time}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </Card>

           <Card className="border-none bg-primary text-primary-foreground p-16 rounded-[4rem] shadow-2xl overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-16 opacity-10 group-hover:scale-110 transition-transform duration-700">
                 <ShieldCheck className="h-64 w-64 fill-white" />
              </div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-5xl font-black tracking-tighter">System <br />Maintenance</h2>
                <p className="text-xl font-bold opacity-80 leading-relaxed max-w-md">
                   Performing a global ledger sync or rotating infrastructure keys? Activate Maintenance Protocol to notify all active builder nodes.
                </p>
                <div className="flex gap-4">
                   <Button variant="secondary" className="rounded-full px-10 h-14 font-black">Activate Maintenance</Button>
                   <Button variant="ghost" className="rounded-full px-10 h-14 font-black border border-white/20 hover:bg-white/10 text-white">View System Logs</Button>
                </div>
              </div>
           </Card>
        </section>
      </main>
    </div>
  );
}

function Trophy(props: any) {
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
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}
