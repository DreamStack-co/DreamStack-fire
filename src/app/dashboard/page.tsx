
"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, Sparkles, BookOpen, LayoutDashboard, 
  ChevronRight, Trophy, Plus, Bell, Settings, Star, TrendingUp, Zap,
  History, BrainCircuit, Activity, GraduationCap, School, ShieldCheck,
  Search, BarChart3, PenTool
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

  // AUTH INTEGRATION: Fetch role-based identity from Firestore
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
        <Sparkles className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  // AUTH INTEGRATION: Adapt UI based on user role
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
      <aside className="hidden lg:flex flex-col w-72 border-r border-white/[0.05] bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="p-10">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="bg-primary rounded-2xl p-2 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter">DreamStack</span>
          </Link>
        </div>
        <nav className="flex-1 px-5 space-y-3 mt-4">
          <Link href="/dashboard" className="flex items-center gap-5 px-6 py-4.5 bg-primary/10 text-primary rounded-[1.5rem] font-black transition-all">
            <LayoutDashboard className="h-5 w-5" /> Hub
          </Link>
          <Link href="/learn" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <BrainCircuit className="h-5 w-5" /> Academy
          </Link>
          <Link href="/projects" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <Search className="h-5 w-5" /> Discovery
          </Link>
          <Link href="/settings" className="flex items-center gap-5 px-6 py-4.5 text-muted-foreground hover:bg-white/[0.03] hover:text-white rounded-[1.5rem] font-bold transition-all">
            <Settings className="h-5 w-5" /> Config
          </Link>
        </nav>
        
        <div className="p-8 border-t border-white/[0.05]">
          <Link href="/profile" className="flex items-center gap-5 p-5 hover:bg-white/[0.03] transition-all rounded-[2rem] group border border-transparent hover:border-white/[0.05]">
            <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary transition-all rounded-2xl">
              <AvatarImage src={`https://picsum.photos/seed/${user?.uid}/48/48`} />
              <AvatarFallback className="font-black">U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black truncate">{userData.name || 'Builder'}</span>
              <Badge variant="outline" className="w-fit text-[8px] font-black uppercase px-2 py-0 h-4 border-primary/30 text-primary bg-primary/5">{userData.role || 'Elite'}</Badge>
            </div>
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden bg-black/10">
        <header className="h-24 bg-black/20 border-b border-white/[0.05] px-12 flex items-center justify-between backdrop-blur-2xl">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-4 text-white/90">
               <RoleIcon className="h-6 w-6 text-primary" /> {isOrg ? 'Organization Portal' : 'Command Hub'}
            </h1>
          </div>
          <div className="flex items-center gap-6">
             <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/[0.05] transition-colors h-12 w-12">
               <Bell className="h-6 w-6 text-muted-foreground" />
             </Button>
             
             {isStudent && (
               <Button asChild className="rounded-full font-black px-10 h-12 shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm">
                 <Link href="/learn"><Zap className="h-4 w-4 mr-3" /> Initialize Skill Test</Link>
               </Button>
             )}
             {isSolo && (
               <Button asChild className="rounded-full font-black px-10 h-12 shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm">
                 <Link href="/projects/new"><Plus className="h-4 w-4 mr-3" /> New Venture</Link>
               </Button>
             )}
          </div>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-12 md:p-20 max-w-6xl mx-auto space-y-20">
            <div className="space-y-6">
              <h2 className="text-7xl font-black tracking-tighter leading-none">
                {isStudent ? 'Keep Building, ' : (isTeacher ? 'Inspire, ' : (isOrg ? 'Oversee, ' : 'Found, '))}
                <br /><span className="gradient-text">{userData.name || 'Builder'}</span>
              </h2>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="bg-white/[0.02] h-18 p-2 rounded-[2rem] border border-white/[0.05] gap-2 mb-16 backdrop-blur-3xl">
                <TabsTrigger value="active" className="font-black px-16 rounded-[1.75rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-xs uppercase tracking-widest">
                  Active Ventures
                </TabsTrigger>
                <TabsTrigger value="matches" className="font-black px-16 rounded-[1.75rem] data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-2xl data-[state=active]:shadow-primary/30 transition-all h-full text-xs uppercase tracking-widest">
                  Squad Signals
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="active" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {isProjectsLoading ? (
                    <div className="col-span-full py-40 text-center">
                      <Sparkles className="h-20 w-20 text-primary mx-auto animate-spin mb-8" />
                      <p className="font-black text-muted-foreground text-2xl">Syncing Hub...</p>
                    </div>
                  ) : projects && projects.length > 0 ? (
                    projects.map((p) => (
                      <Card key={p.id} className="glass-card hover:bg-white/[0.06] transition-all duration-500 overflow-hidden rounded-[3.5rem] group border-none">
                        <CardHeader className="p-12 pb-8">
                          <div className="flex justify-between items-start mb-10">
                            <Badge className="bg-primary/20 text-primary border-none font-black uppercase tracking-[0.3em] text-[10px] px-5 py-2 rounded-full">
                              {p.status}
                            </Badge>
                          </div>
                          <CardTitle className="text-4xl font-black leading-tight group-hover:text-primary transition-colors">{p.title}</CardTitle>
                        </CardHeader>
                        <CardFooter className="p-12 bg-white/[0.02] border-t border-white/[0.05]">
                          <Button asChild className="w-full h-16 rounded-[1.75rem] font-black text-sm transition-all">
                            <Link href={`/workspace/${p.id}`}>Enter Workspace</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-48 text-center glass-card rounded-[4.5rem] border-dashed border-2">
                      <Rocket className="h-24 w-24 text-muted-foreground/10 mx-auto mb-10" />
                      <h3 className="text-4xl font-black mb-6">No Active Missions</h3>
                      <Button asChild size="lg" className="rounded-full px-20 h-20 font-black text-2xl shadow-2xl shadow-primary/30 transition-all">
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

      <aside className="command-panel-right">
        <div className="p-12 border-b border-white/[0.05] bg-white/[0.02]">
          <h3 className="font-black text-[11px] uppercase tracking-[0.5em] text-muted-foreground flex items-center gap-3">
            <Activity className="h-4 w-4 text-primary" /> Identity Pulse
          </h3>
        </div>
        <ScrollArea className="flex-1 p-12">
          <div className="space-y-20">
            <Card className="glass-card rounded-[3.5rem] p-12 space-y-12 border-none relative overflow-hidden">
              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-4 text-primary">
                  <Trophy className="h-7 w-7" />
                  <span className="text-[11px] font-black uppercase tracking-[0.3em]">Reputation Score</span>
                </div>
                <div className="text-7xl font-black tracking-tighter">{userData.reputation || 0}</div>
                <Progress value={Math.min((userData.reputation || 0) / 10, 100)} className="h-2.5 bg-white/5" />
              </div>
            </Card>

            <div className="space-y-12">
              <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-4">
                <History className="h-6 w-6" /> System Log
              </h4>
              <div className="space-y-10">
                {[
                  { icon: ShieldCheck, title: "Identity Scanned", desc: "Audit Passed", time: "2h ago", color: "text-emerald-400" },
                  { icon: Zap, title: "Venture Live", desc: "Workspace Initialized", time: "5h ago", color: "text-purple-400" }
                ].map((act, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className={`h-14 w-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0 ${act.color} transition-all duration-500`}>
                      <act.icon className="h-7 w-7" />
                    </div>
                    <div className="space-y-2 overflow-hidden">
                      <p className="text-xl font-black truncate">{act.title}</p>
                      <span className="text-[10px] uppercase font-black opacity-20 tracking-[0.2em]">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
    </div>
  );
}
