import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ShieldCheck, User, Sparkles, Zap, School, Users, ArrowRight, BrainCircuit, Globe, Layout, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      <header className="px-6 lg:px-12 h-20 flex items-center border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <Link className="flex items-center gap-3" href="/">
          <div className="bg-primary rounded-xl p-2 shadow-xl shadow-primary/20">
            <Rocket className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter">DreamStack</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-8 items-center mr-8">
          <Link className="text-sm font-bold text-muted-foreground hover:text-white transition-colors" href="/projects">Explore</Link>
          <Link className="text-sm font-bold text-muted-foreground hover:text-white transition-colors" href="/learn">Learn</Link>
          <Link className="text-sm font-bold text-muted-foreground hover:text-white transition-colors" href="/earn">Earn</Link>
        </nav>
        <Button asChild className="rounded-full px-8 font-black shadow-lg shadow-primary/20">
          <Link href="/dashboard">Launch Hub</Link>
        </Button>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative w-full py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.15),transparent_50%)]" />
          <div className="container px-6 relative text-center">
            <div className="flex flex-col items-center space-y-8">
              <Badge variant="outline" className="px-6 py-2 rounded-full border-primary/30 bg-primary/5 text-primary text-xs font-black tracking-widest uppercase">
                Next-Gen AI Infrastructure
              </Badge>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter max-w-5xl leading-[0.9]">
                Architect Your <span className="gradient-text">Future.</span>
              </h1>
              <p className="max-w-2xl text-xl text-muted-foreground font-medium leading-relaxed">
                The elite workspace for solo founders and squads. Verified by AI, backed by institutions, and powered by the world's most advanced LLMs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="h-16 px-12 rounded-full text-lg font-black shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
                  <Link href="/projects/new">Get Started Free</Link>
                </Button>
                <Button variant="outline" size="lg" className="h-16 px-12 rounded-full text-lg font-black border-white/10 bg-white/5 hover:bg-white/10 transition-all">
                  <Link href="/projects">Explore Ventures</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="py-32 bg-white/[0.02] border-y border-white/5">
          <div className="container px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: BrainCircuit, title: "AI Co-Architect", desc: "Real-time strategic advice, task breakdown, and market positioning for every venture.", color: "text-purple-400" },
                { icon: ShieldCheck, title: "Proof of Work", desc: "AI-audited code and portfolios. Earn verified badges that represent true technical expertise.", color: "text-blue-400" },
                { icon: Globe, title: "Squad Matchmaking", desc: "Form elite teams with compatible builders based on verified skills and goals.", color: "text-emerald-400" }
              ].map((f, i) => (
                <div key={i} className="glass-card p-10 rounded-[2.5rem] group hover:bg-white/[0.07] transition-all duration-500">
                  <div className={`h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${f.color}`}>
                    <f.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-black mb-4">{f.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERFACE PREVIEW */}
        <section className="py-32 relative">
          <div className="container px-6">
            <div className="max-w-6xl mx-auto rounded-[3rem] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-2 shadow-2xl">
              <div className="rounded-[2.8rem] overflow-hidden bg-[#0a0a0a] aspect-video flex flex-col">
                <div className="h-12 border-b border-white/5 bg-white/5 flex items-center px-6 gap-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500/20" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/20" />
                    <div className="h-3 w-3 rounded-full bg-green-500/20" />
                  </div>
                  <div className="mx-auto text-[10px] font-black tracking-widest uppercase opacity-20">DreamStack Hub</div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                   <div className="text-center space-y-6">
                      <Sparkles className="h-16 w-16 text-primary mx-auto opacity-20" />
                      <div className="space-y-2">
                        <div className="h-2 w-48 bg-white/5 rounded-full mx-auto" />
                        <div className="h-2 w-32 bg-white/5 rounded-full mx-auto" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-20 px-6">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Rocket className="h-8 w-8 text-primary" />
              <span className="text-2xl font-black">DreamStack</span>
            </div>
            <p className="text-muted-foreground font-medium">The definitive workspace for the AI generation.</p>
          </div>
          <div className="flex gap-12 text-sm font-black uppercase tracking-widest text-muted-foreground">
            <Link href="/projects" className="hover:text-white">Build</Link>
            <Link href="/learn" className="hover:text-white">Learn</Link>
            <Link href="/earn" className="hover:text-white">Earn</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}