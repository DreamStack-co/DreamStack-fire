import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Rocket, Briefcase, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";

export default function ExploreProjects() {
  const projects = [
    {
      id: 1,
      title: "Hyper-Local Delivery Logic",
      desc: "Optimized routing for campus-based delivery bots. High technical complexity. Looking for senior system architects.",
      image: "https://picsum.photos/seed/logic/800/400",
      roles: ["Rust Engineer", "ML Architect"],
      openRoles: 2,
      proofRequired: "Senior",
      verifiedOwner: true,
      institution: "Technical Institute"
    },
    {
      id: 2,
      title: "Mental Health AI - RAG Pipeline",
      desc: "Building a high-privacy RAG system for student counseling. Focus on vector database optimization.",
      image: "https://picsum.photos/seed/aihealth/800/400",
      roles: ["Python Senior", "Data Engineer"],
      openRoles: 3,
      proofRequired: "Intermediate+",
      verifiedOwner: true,
      institution: "Global Health Research"
    },
    {
      id: 3,
      title: "On-Chain Academic Credentialing",
      desc: "Smart contracts for verifiable degree issuance. Decentralized identity focus. Solidity expertise essential.",
      image: "https://picsum.photos/seed/crypto/800/400",
      roles: ["Solidity Expert", "Frontend Lead"],
      openRoles: 1,
      proofRequired: "Expert",
      verifiedOwner: false,
      institution: "Crypto Lab"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-headline text-primary tracking-tight">DreamStack</span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" asChild className="font-semibold"><Link href="/dashboard">My Hub</Link></Button>
          <Button asChild className="rounded-full shadow-lg shadow-primary/20"><Link href="/projects/new">Post a Venture</Link></Button>
        </div>
      </header>

      <main className="container py-12 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight">Discover Ventures</h1>
            <p className="text-muted-foreground text-xl max-w-2xl font-medium">
              Join elite squads building high-impact products. Only applicants with verified proof of work are eligible for core team roles.
            </p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input className="pl-12 h-14 bg-card shadow-sm border-2 focus-visible:ring-primary/20 text-lg" placeholder="Search tech stack or open roles..." />
            </div>
            <Button variant="outline" className="h-14 px-6 border-2 font-bold"><Filter className="h-5 w-5 mr-2" /> Filters</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p) => (
            <Card key={p.id} className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/40 flex flex-col bg-card">
              <div className="relative h-56 w-full">
                <Image 
                  src={p.image} 
                  alt={p.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-background/90 text-foreground backdrop-blur-md border-none shadow-lg px-3 py-1 font-bold">
                    {p.institution}
                  </Badge>
                  {p.verifiedOwner && (
                    <Badge className="bg-primary text-primary-foreground border-none shadow-lg px-3 py-1 flex items-center gap-1 font-bold">
                      <ShieldCheck className="h-3 w-3" /> Verified Lead
                    </Badge>
                  )}
                </div>
              </div>
              <CardHeader className="space-y-2">
                <CardTitle className="leading-tight group-hover:text-primary transition-colors text-2xl font-extrabold">{p.title}</CardTitle>
                <CardDescription className="text-base line-clamp-3 font-medium text-muted-foreground">{p.desc}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                <div>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-3">Priority Roles:</p>
                  <div className="flex flex-wrap gap-2">
                    {p.roles.map(r => (
                      <Badge key={r} variant="secondary" className="bg-primary/5 text-primary border-primary/20 font-bold px-3 py-1">
                        {r}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-accent">
                  <Zap className="h-3 w-3 fill-accent" />
                  Proof Requirement: {p.proofRequired}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center border-t bg-muted/20 p-6 mt-auto">
                <div className="flex flex-col">
                  <span className="text-lg font-black text-foreground">{p.openRoles}</span>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Open Slots</span>
                </div>
                <Button size="lg" className="rounded-full px-8 font-bold shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                  Apply with Proof
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-24 p-12 md:p-20 bg-primary/5 rounded-[3rem] border-2 border-primary/10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="bg-primary text-primary-foreground p-5 rounded-2xl w-fit mx-auto mb-8 relative shadow-xl">
            <Briefcase className="h-10 w-10" />
          </div>
          <h2 className="text-4xl font-extrabold mb-6 relative">Enterprise & Institutions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-xl font-medium relative leading-relaxed">
            Sponsor critical project paths, provide proprietary sandbox environments, or recruit from our pool of top-tier verified builders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <Button size="lg" variant="default" className="rounded-full px-10 h-14 text-lg font-bold shadow-xl shadow-primary/20">Institutional Access</Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg font-bold border-2">Corporate Portal</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
