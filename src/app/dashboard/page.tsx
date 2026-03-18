"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Rocket, Sparkles, BookOpen, LayoutDashboard, 
  ChevronRight, Trophy, Plus, Bell, Settings, Star, TrendingUp, Zap,
  History, BrainCircuit, Activity, GraduationCap, School, ShieldCheck,
  Search, BarChart3, PenTool, Command, Cpu, Globe, Share2
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFirestore, useUser, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, doc } from 'firebase/firestore';

export default function Dashboard() {
  const { firestore } = useFirestore();
  const { user, isUserLoading } = useUser();

  const userRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userRef);

  const userProjectsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'projects'),
      where(`projectMembers.${user.uid}`, '!=', null),
      orderBy('createdAt', 'desc')
    );
  }, [firestore, user]);
  const { data: projects, isLoading: isProjectsLoading } = useCollection(userProjectsQuery);

  if (isUserLoading || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="relative">
           <div className="absolute -inset-8 bg-primary/20 blur-[60px] rounded-full animate-pulse" />
           <Sparkles className="h-16 w-16 text-primary animate-spin relative z-10" />
        </div>
      </div>
    );
  }

  const isStudent = userData.userType === 'student';
  const isTeacher = userData.role === 'mentor';
  const isOrg = userData.userType === 'institution';
  const isSolo = !isStudent && !isTeacher && !isOrg;

  const getRoleIcon = () => {
    if (isStudent) return BookOpen;
    if (isTeacher) return GraduationCap;
    if (isOrg) return School;
    return Rocket;
  };
  const RoleIcon = getRoleIcon();

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* ELITE SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-80 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-12">
          <Link href="/" className="flex items-center gap-5 group">
            <div className="bg-primary rounded-2xl p-3 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
              <Rocket className="h-7 w-7 text-white" />
            </div>
            <span className="font-black text-3xl tracking-tighter">DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-6 space-y-4 mt-8">
          <Link href="/dashboard" className="flex items-center gap-6 px-8 py-5 bg-primary/10 text-primary rounded-[2rem] font-black transition-all border border-primary/10">
            <LayoutDashboard className="h-6 w-6" /> Hub
          </Link>
          <Link href="/learn" className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group">
            <BrainCircuit className="h-6 w-6 group-hover:text-primary transition-colors" /> Academy
          </Link>
          <Link href="/integrations" className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group">
            <Share2 className="h-6 w-6 group-hover:text-emerald-400 transition-colors" /> Connect
          </Link>
          <Link href="/automations" className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group">
            <Zap className="h-6 w-6 group-hover:text-yellow-400 transition-colors" /> Automate
          </Link>
          <Link href="/projects" className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group">
            <Search className="h-6 w-6 group-hover:text-accent transition-colors" /> Discovery
          </Link>
          <Link href="/settings" className="flex items-center gap-6 px-8 py-5 text-muted-foreground hover:bg-white/[0.04] hover:text-white rounded-[2rem] font-bold transition-all group">
            <Settings className="h-6 w-6 group-hover:rotate-45 transition-transform" /> Config
          </Link>
        </nav>
        
        <div className="p-10 border-t border-white/[0.05]">
          <Link href="/profile" className="flex items-center gap-6 p-6 hover:bg-white/[0.03] transition-all rounded-[2.5rem] group border border-transparent hover:border-white/[0.08]">
            <Avatar className="h-14 w-14 border-2 border-primary/20 group-hover:border-primary transition-all rounded-2xl">
              <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/64/64`} />
              <AvatarFallback className="font-black">U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-base font-black truncate text-white/90">{userData.name || 'Builder'}</span>
              <Badge variant="outline" className="w-fit text-[9px] font-black uppercase px-3 py-0.5 h-5 border-primary/30 text-primary bg-primary/5 tracking-widest">{userData.role || 'Elite'}</Badge>
            </div>
          </Link>
        </div>
      </aside>

      {/* MAIN COMMAND CENTER */}
      <main className="flex-1 flex flex-col overflow-hidden bg-black/10">
        <header className="h-28 bg-black/20 border-b border-white/[0.05] px-16 flex items-center justify-between backdrop-blur-2xl">
          <div className="flex items-center gap-8">
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-5 text-white/95">
               <RoleIcon className="h-7 w-7 text-primary" /> {isOrg ? 'Institutional Portal' : 'Command Center'}
            </h1>
          </div>

          {/* NEURAL SEARCH BAR */}
          <div className="hidden md:flex flex-1 max-w-md mx-12 relative group">
            <div className="absolute -inset-1.5 bg-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 rounded-[1.5rem]" />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/40 group-focus-within:text-primary transition-colors duration-300 relative z-10" />
            <Input 
              placeholder="Search missions, assets, or nodes..." 
              className="h-14 pl-14 rounded-[1.5rem] bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/20 font-bold placeholder:text-muted-foreground/30 shadow-inner relative z-10"
            />
          </div>

          <div className="flex items-center gap-8">
             <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/[0.08] transition-colors h-14 w-14 border border-white/5">
               <Bell className="h-7 w-7 text-muted-foreground" />
             </Button>
             
             {isStudent && (
               <Button asChild className="rounded-full font-black px-12 h-14 shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm uppercase tracking-widest">
                 <Link href="/learn"><Zap className="h-5 w-5 mr-4 fill-white" /> Initialize Audit</Link>
               </Button>
             )}
             {isSolo && (
               <Button asChild className="rounded-full font-black px-12 h-14 shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm uppercase tracking-widest">
                 <Link href="/projects/new"><Plus className="h-5 w-5 mr-4" /> New Venture</Link>
               </Button>
             )}
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-16 md:p-24 max-w-7xl mx-auto space-y-24">
            <div className="space-y-8">
              <h2 className="text-8xl font-black tracking-tighter leading-[0.85] animate-in fade-in slide-in-from-left-10 duration-1000">
                {isStudent ? 'Keep Building, ' : (isTeacher ? 'Inspire, ' : (isOrg ? 'Oversee, ' : 'Found, '))}
                <br /><span className="gradient-text italic">{userData.name || 'Builder'}</span>
              </h2>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="bg-white/[0.02] h-20 p-2 rounded-[2.5rem] border border-white/[0.05] gap-3 mb-20 backdrop-blur-3xl">
                <TabsTrigger value="active" className="font-black px-20 rounded-[2.2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/40 transition-all h-full text-[10px] uppercase tracking-[0.3em]">
                  Active Missions
                </TabsTrigger>
                <TabsTrigger value="matches" className="font-black px-20 rounded-[2.2rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/40 transition-all h-full text-[10px] uppercase tracking-[0.3em]">
                  Squad Signals
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  {isProjectsLoading ? (
                    <div className="col-span-full py-48 text-center bg-white/[0.02] rounded-[4rem] border-2 border-dashed border-white/5">
                      <Sparkles className="h-24 w-24 text-primary mx-auto animate-spin mb-10 opacity-20" />
                      <p className="font-black text-muted-foreground text-3xl uppercase tracking-widest opacity-40">Syncing Ledger...</p>
                    </div>
                  ) : projects && projects.length > 0 ? (
                    projects.map((p) => (
                      <Card key={p.id} className="glass-card hover:bg-white/[0.06] hover:scale-[1.03] transition-all duration-700 overflow-hidden rounded-[4rem] group border-none">
                        <CardHeader className="p-16 pb-10">
                          <div className="flex justify-between items-start mb-12">
                            <Badge className="bg-primary/20 text-primary border-none font-black uppercase tracking-[0.4em] text-[11px] px-6 py-2.5 rounded-full">
                              {p.status}
                            </Badge>
                          </div>
                          <CardTitle className="text-5xl font-black leading-[0.9] group-hover:text-primary transition-colors">{p.title}</CardTitle>
                        </CardHeader>
                        <CardFooter className="p-16 bg-white/[0.02] border-t border-white/[0.05]">
                          <Button asChild className="w-full h-20 rounded-[2.2rem] font-black text-lg transition-all uppercase tracking-widest shadow-xl">
                            <Link href={`/workspace/${p.id}`}>Enter Workspace</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-64 text-center glass-card rounded-[5rem] border-dashed border-2 border-white/10">
                      <Rocket className="h-32 w-32 text-muted-foreground/10 mx-auto mb-14" />
                      <h3 className="text-5xl font-black mb-10 text-white/90">No Active Missions</h3>
                      <Button asChild size="lg" className="rounded-full px-24 h-24 font-black text-3xl shadow-[0_30px_80px_-15px_rgba(83,54,226,0.5)] transition-all">
                        <Link href="/projects/new">Initialize Mission</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </main>

      {/* REPUTATION PULSE: RIGHT PANEL */}
      <aside className="command-panel-right">
        <div className="p-14 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[12px] uppercase tracking-[0.6em] text-muted-foreground flex items-center gap-4">
            <Activity className="h-5 w-5 text-primary" /> Identity Pulse
          </h3>
        </div>
        <ScrollArea className="flex-1 p-14">
          <div className="space-y-24">
            <Card className="glass-card rounded-[4rem] p-16 space-y-16 border-none relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-16 opacity-5 group-hover:opacity-10 transition-opacity">
                 <Trophy className="h-48 w-48" />
              </div>
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-5 text-primary">
                  <Star className="h-8 w-8 fill-primary" />
                  <span className="text-[12px] font-black uppercase tracking-[0.4em]">Reputation Score</span>
                </div>
                <div className="text-8xl font-black tracking-tighter">{userData.reputation || 0}</div>
                <div className="space-y-4 pt-4">
                   <Progress value={Math.min((userData.reputation || 0) / 10, 100)} className="h-3 bg-white/5 rounded-full" />
                   <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-40">Network Rank: Elite Prospect</p>
                </div>
              </div>
            </Card>

            <div className="space-y-14">
              <h4 className="text-[12px] font-black uppercase tracking-[0.5em] text-muted-foreground flex items-center gap-5">
                <History className="h-7 w-7" /> Protocol Log
              </h4>
              <div className="space-y-12">
                {[
                  { icon: ShieldCheck, title: "Identity Audited", desc: "Network Trust Established", time: "2h ago", color: "text-emerald-400" },
                  { icon: Zap, title: "Mission Active", desc: "Workspace Node Linked", time: "5h ago", color: "text-purple-400" },
                  { icon: Globe, title: "Signal Broadcaster", desc: "Squad Matchmaking Enabled", time: "1d ago", color: "text-blue-400" }
                ].map((act, i) => (
                  <div key={i} className="flex gap-10 group">
                    <div className={`h-16 w-16 rounded-[1.5rem] bg-white/[0.04] border border-white/[0.1] flex items-center justify-center shrink-0 ${act.color} group-hover:scale-110 transition-all duration-500 shadow-xl`}>
                      <act.icon className="h-8 w-8" />
                    </div>
                    <div className="space-y-2 overflow-hidden">
                      <p className="text-2xl font-black truncate text-white/90 group-hover:text-primary transition-colors">{act.title}</p>
                      <p className="text-sm font-bold text-muted-foreground opacity-50 truncate">{act.desc}</p>
                      <span className="text-[10px] uppercase font-black opacity-30 tracking-[0.3em] block mt-1">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <Card className="p-10 rounded-[3rem] bg-primary/5 border border-primary/10 space-y-6">
               <h5 className="font-black text-xs uppercase tracking-widest text-primary">System Notice</h5>
               <p className="text-sm font-bold text-muted-foreground leading-relaxed opacity-70">
                 Complete the "Architecture Audit" in the Academy to receive your permanent institutional certification.
               </p>
               <Button variant="ghost" className="w-full text-primary font-black text-[10px] uppercase tracking-widest hover:bg-primary/10">Read Protocols</Button>
            </Card>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}
