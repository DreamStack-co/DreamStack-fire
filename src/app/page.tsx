import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ShieldCheck, User, Briefcase, GraduationCap, ArrowRight, Zap, School, Sparkles, Star, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <div className="bg-primary rounded-lg p-1.5 shadow-sm shadow-primary/20">
            <Rocket className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-black font-headline tracking-tighter">DreamStack</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/projects">
            Explore
          </Link>
          <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/institutions/register">
            Institutions
          </Link>
          <Button asChild variant="default" size="sm" className="rounded-full px-6 font-bold">
            <Link href="/dashboard">Venture Forge</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-20 lg:py-40 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(var(--primary),0.1),transparent)]" />
          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center text-center space-y-10">
              <Badge className="bg-primary/10 text-primary border-none px-4 py-1.5 text-sm font-black tracking-widest uppercase animate-pulse">
                Elite v2 Infrastructure
              </Badge>
              
              <div className="space-y-4 max-w-5xl">
                <h1 className="text-6xl font-black tracking-tighter sm:text-7xl xl:text-8xl/none font-headline">
                  Where Builders Become <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient">Founders.</span>
                </h1>
                <p className="max-w-[850px] mx-auto text-muted-foreground md:text-xl lg:text-2xl font-medium leading-relaxed">
                  The mission control for solo ventures and elite squads. Every skill verified by AI. Every project backed by institutional proof.
                </p>
              </div>

              <div className="flex flex-col gap-4 min-[400px]:flex-row pt-6">
                <Button asChild size="lg" className="px-12 h-16 text-lg rounded-full shadow-2xl shadow-primary/30 bg-primary hover:scale-105 transition-all font-black">
                  <Link href="/projects/new?mode=solo" className="flex items-center gap-3">
                    <User className="h-6 w-6" /> Work Solo
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="px-12 h-16 text-lg rounded-full border-2 hover:bg-muted font-black hover:scale-105 transition-all">
                  <Link href="/projects/new?mode=team" className="flex items-center gap-3">
                    <Users className="h-6 w-6" /> Join Squad
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-24 bg-muted/30 border-y">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="flex flex-col space-y-5 group">
                <div className="h-16 w-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-lg">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black">AI Co-Architect</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  Don't just build, architect. Our AI provides real-time strategic guidance, task breakdowns, and feature prioritization for solo founders.
                </p>
              </div>
              <div className="flex flex-col space-y-5 group">
                <div className="h-16 w-16 rounded-3xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500 shadow-lg">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black">Proof of Work</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  Your identity is your output. Connect GitHub or Portfolio URLs. AI audits your code and media to mint verified skill badges on-chain.
                </p>
              </div>
              <div className="flex flex-col space-y-5 group">
                <div className="h-16 w-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500 shadow-lg">
                  <School className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black">Institutional Trust</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  Official backing from verified universities and colleges. Access proprietary academic credits and institutional funding pools.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 overflow-hidden relative">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center gap-6 text-center mb-20">
              <h2 className="text-5xl font-black tracking-tighter">Elite Marketplace</h2>
              <p className="text-muted-foreground max-w-2xl text-lg font-medium">Every builder, every squad, every bounty is verified. No fake listings. Only real output.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-card p-10 rounded-[2.5rem] border shadow-2xl">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="h-14 w-14 rounded-2xl bg-muted animate-pulse"></div>
                    <div className="space-y-2 flex-1">
                      <div className="h-5 w-40 bg-muted rounded-full"></div>
                      <div className="h-3 w-28 bg-muted rounded-full"></div>
                    </div>
                    <Badge className="bg-primary text-white border-none font-black px-4 py-1">Featured Elite</Badge>
                  </div>
                  <div className="space-y-5 mb-10">
                    <div className="h-4 w-full bg-muted/50 rounded-full"></div>
                    <div className="h-4 w-11/12 bg-muted/50 rounded-full"></div>
                    <div className="h-4 w-4/5 bg-muted/50 rounded-full"></div>
                  </div>
                  <div className="flex justify-between items-center pt-8 border-t">
                    <div className="flex -space-x-3">
                       {[1,2,3,4].map(i => <div key={i} className="h-10 w-10 rounded-full border-4 border-card bg-muted shadow-sm"></div>)}
                    </div>
                    <Button variant="outline" className="rounded-full border-2 font-black px-8">
                      View Venture
                    </Button>
                  </div>
                </div>
              </div>
              <div className="space-y-8">
                <div className="p-6 rounded-3xl bg-muted/20 border-2 border-dashed border-muted flex gap-5 items-start">
                   <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                      <Zap className="h-6 w-6" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="font-black text-xl">Monetized Bounties</h4>
                      <p className="text-muted-foreground font-medium">Access small tasks or high-value bounties from institutional partners.</p>
                   </div>
                </div>
                <div className="p-6 rounded-3xl bg-muted/20 border-2 border-dashed border-muted flex gap-5 items-start">
                   <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                      <Star className="h-6 w-6" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="font-black text-xl">Skill Leveling</h4>
                      <p className="text-muted-foreground font-medium">Level up from Beginner to Advanced through AI-audited skill tests.</p>
                   </div>
                </div>
                <Button size="lg" className="rounded-full px-12 h-16 text-lg font-black shadow-2xl" asChild>
                  <Link href="/profile">Start Your Journey</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-16 bg-card">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <Rocket className="h-8 w-8 text-primary" />
            <span className="font-black text-2xl tracking-tighter">DreamStack</span>
          </div>
          <p className="text-sm text-muted-foreground font-bold">© 2024 DreamStack Global. Official Elite v2 Infrastructure.</p>
          <div className="flex gap-8 text-sm font-bold text-muted-foreground">
             <Link href="/learn" className="hover:text-primary transition-colors">Learn</Link>
             <Link href="/earn" className="hover:text-primary transition-colors">Earn</Link>
             <Link href="/projects" className="hover:text-primary transition-colors">Build</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}