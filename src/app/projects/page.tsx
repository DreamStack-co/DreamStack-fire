"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Rocket, Briefcase, ShieldCheck, Zap, Users, User, Loader2 } from "lucide-react";
import Image from "next/image";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

export default function ExploreProjects() {
  const { firestore } = useFirestore();

  const projectsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'), limit(20));
  }, [firestore]);

  const { data: projects, isLoading } = useCollection(projectsQuery);

  return (
    <div className="min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="text-xl font-black font-headline text-primary tracking-tighter">DreamStack</span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" asChild className="font-bold"><Link href="/dashboard">My Hub</Link></Button>
          <Button asChild className="rounded-full shadow-lg shadow-primary/20 font-bold px-6">
            <Link href="/projects/new">Post Venture</Link>
          </Button>
        </div>
      </header>

      <main className="container py-12 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h1 className="text-5xl font-black tracking-tighter">Discover Ventures</h1>
            <p className="text-muted-foreground text-xl max-w-2xl font-medium leading-relaxed">
              Join elite squads building high-impact products. Only applicants with verified proof of work are eligible for core roles.
            </p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input className="pl-12 h-14 bg-card shadow-sm border-2 focus-visible:ring-primary/20 text-lg rounded-2xl" placeholder="Search tech stack or roles..." />
            </div>
            <Button variant="outline" className="h-14 px-6 border-2 font-black rounded-2xl"><Filter className="h-5 w-5 mr-2" /> Filters</Button>
          </div>
        </div>

        {isLoading ? (
          <div className="py-20 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="font-bold text-muted-foreground">Scanning the Forge...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects?.map((p) => (
              <Card key={p.id} className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-none shadow-xl flex flex-col bg-card rounded-[2.5rem]">
                <div className="relative h-56 w-full">
                  <Image 
                    src={p.image || `https://picsum.photos/seed/${p.id}/800/400`} 
                    alt={p.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-background/90 text-foreground backdrop-blur-md border-none shadow-lg px-3 py-1 font-black uppercase text-[10px] tracking-tighter">
                      {p.status}
                    </Badge>
                    {p.projectType === 'collaborative' ? (
                      <Badge className="bg-primary text-white border-none shadow-lg px-3 py-1 flex items-center gap-1 font-black uppercase text-[10px]">
                        <Users className="h-3 w-3" /> Team Mode
                      </Badge>
                    ) : (
                      <Badge className="bg-accent text-accent-foreground border-none shadow-lg px-3 py-1 flex items-center gap-1 font-black uppercase text-[10px]">
                        <User className="h-3 w-3" /> Solo Venture
                      </Badge>
                    )}
                  </div>
                </div>
                <CardHeader className="space-y-2 p-8">
                  <CardTitle className="leading-tight group-hover:text-primary transition-colors text-2xl font-black">{p.title}</CardTitle>
                  <CardDescription className="text-base line-clamp-3 font-bold text-muted-foreground leading-relaxed">{p.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 px-8">
                  <div className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest">
                    <Zap className="h-3 w-3 fill-primary" />
                    Progress: {p.progressPercentage || 0}%
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center bg-muted/20 p-8 mt-auto border-t">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Launched</span>
                    <span className="text-xs font-bold text-foreground">{p.createdAt?.toDate ? p.createdAt.toDate().toLocaleDateString() : 'Active'}</span>
                  </div>
                  <Button asChild size="lg" className="rounded-xl font-black shadow-lg shadow-primary/25 px-8">
                    <Link href={`/workspace/${p.id}`}>View Venture</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
            {!isLoading && (!projects || projects.length === 0) && (
              <div className="col-span-full py-40 text-center bg-muted/10 rounded-[3rem] border-4 border-dashed">
                <Rocket className="h-16 w-16 text-muted-foreground/30 mx-auto mb-6" />
                <h3 className="text-2xl font-black mb-2">The Forge is Empty</h3>
                <p className="text-muted-foreground font-bold">Be the first to launch a new venture into the marketplace.</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-24 p-12 md:p-20 bg-primary/5 rounded-[3rem] border-2 border-primary/10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="bg-primary text-primary-foreground p-5 rounded-2xl w-fit mx-auto mb-8 relative shadow-xl">
            <Briefcase className="h-10 w-10" />
          </div>
          <h2 className="text-4xl font-black mb-6 relative">Institutional Backing</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-xl font-bold relative leading-relaxed">
            Sponsor critical project paths, provide proprietary sandbox environments, or recruit from our pool of verified builders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <Button size="lg" variant="default" className="rounded-full px-12 h-16 text-lg font-black shadow-xl shadow-primary/20">Institutional Access</Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-lg font-black border-2">Corporate Portal</Button>
          </div>
        </div>
      </main>
    </div>
  );
}