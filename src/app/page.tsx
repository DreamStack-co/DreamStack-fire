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
          <span className="text-xl font-bold font-headline tracking-tight">DreamStack</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/projects">
            Explore
          </Link>
          <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/institutions/register">
            Institutions
          </Link>
          <Button asChild variant="default" size="sm" className="rounded-full px-6">
            <Link href="/dashboard">Enter Forge</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-20 lg:py-32 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_left] mask-image-b" />
          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
                <Sparkles className="h-4 w-4 fill-primary" />
                Featured: Solo-to-Team Evolution
              </div>
              
              <div className="space-y-4 max-w-4xl">
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl/none font-headline">
                  Where Elite Builders <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Launch Legends.</span>
                </h1>
                <p className="max-w-[800px] mx-auto text-muted-foreground md:text-xl lg:text-2xl font-medium leading-relaxed">
                  Start solo with an AI Co-Architect, build your proof, and scale into a powerhouse team when you're ready.
                </p>
              </div>

              <div className="flex flex-col gap-4 min-[400px]:flex-row pt-4">
                <Button asChild size="lg" className="px-10 h-14 text-lg rounded-full shadow-xl shadow-primary/25 bg-primary hover:bg-primary/90">
                  <Link href="/projects/new?mode=solo" className="flex items-center gap-2">
                    <User className="h-5 w-5" /> Work Solo
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="px-10 h-14 text-lg rounded-full border-2 hover:bg-muted">
                  <Link href="/projects/new?mode=team" className="flex items-center gap-2">
                    <Users className="h-5 w-5" /> Build with Team
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-24 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col space-y-4 group">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <User className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  Solo Builder <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  The "Elite Individual" path. Use AI as your co-architect to break down tasks and provide guidance while you build your solo proof-of-work.
                </p>
              </div>
              <div className="flex flex-col space-y-4 group">
                <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  <Users className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold">Collaborative Teams</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ready for hyper-growth? Scale your solo venture or join elite squads. AI-powered matchmaking finds the perfect partners for your mission.
                </p>
              </div>
              <div className="flex flex-col space-y-4 group">
                <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                  <School className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold">Verified Institution</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Official government-certified backing. Universities provide registration documents to verify student ventures and proprietary academic credits.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 border-t overflow-hidden">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center gap-4 text-center mb-16">
              <h2 className="text-4xl font-black">AI-Powered Elite Verification</h2>
              <p className="text-muted-foreground max-w-xl">Every profile is audited. Only those with real proof-of-work achieve featured status.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative bg-card p-8 rounded-3xl border shadow-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-full bg-muted animate-pulse"></div>
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-muted rounded"></div>
                      <div className="h-3 w-24 bg-muted rounded"></div>
                    </div>
                    <Badge className="ml-auto bg-primary/20 text-primary border-none">Elite Builder</Badge>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 w-full bg-muted rounded"></div>
                    <div className="h-4 w-5/6 bg-muted rounded"></div>
                    <div className="h-4 w-4/6 bg-muted rounded"></div>
                  </div>
                  <div className="mt-8 pt-8 border-t flex justify-between">
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => <div key={i} className="h-8 w-8 rounded-full border-2 border-card bg-muted"></div>)}
                    </div>
                    <Button size="sm" variant="outline" asChild>
                      <Link href="/profile">View Full Proof</Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Instant Verification</h4>
                    <p className="text-sm text-muted-foreground">Our AI audits your GitHub, Portfolio, or Media links in real-time.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Elite Marketplace Perks</h4>
                    <p className="text-sm text-muted-foreground">Featured profiles get 5x more project invites and exclusive institutional funding opportunities.</p>
                  </div>
                </div>
                <Button size="lg" className="rounded-full px-8" asChild>
                  <Link href="/profile">Get Verified Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-card">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Rocket className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tighter">DreamStack</span>
          </div>
          <p className="text-sm text-muted-foreground font-medium">© 2024 DreamStack Global. Official Elite Infrastructure.</p>
        </div>
      </footer>
    </div>
  );
}
