import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ShieldCheck, User, Sparkles, Zap, School, Users, ArrowRight, BrainCircuit, Globe, Layout, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#020202]">
      <header className="px-6 lg:px-12 h-20 flex items-center border-b border-white/[0.05] bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <Link className="flex items-center gap-3 group" href="/">
          <div className="bg-primary rounded-xl p-2 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
            <Rocket className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter">DreamStack</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-10 items-center mr-10">
          <Link className="text-sm font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-widest" href="/projects">Explore</Link>
          <Link className="text-sm font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-widest" href="/learn">Learn</Link>
          <Link className="text-sm font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-widest" href="/earn">Earn</Link>
        </nav>
        <Button asChild className="rounded-full px-8 h-11 font-black shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
          <Link href="/dashboard">Launch Hub</Link>
        </Button>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative w-full py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_35%,rgba(124,58,237,0.2),transparent_50%)]" />
          <div className="container px-6 relative text-center">
            <div className="flex flex-col items-center space-y-10">
              <Badge variant="outline" className="px-6 py-2 rounded-full border-primary/30 bg-primary/5 text-primary text-[10px] font-black tracking-[0.3em] uppercase">
                Next-Gen AI Infrastructure
              </Badge>
              <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter max-w-6xl leading-[0.85] animate-in fade-in slide-in-from-bottom-10 duration-1000">
                Architect Your <span className="gradient-text">Future.</span>
              </h1>
              <p className="max-w-2xl text-xl md:text-2xl text-muted-foreground font-bold leading-relaxed opacity-80">
                The elite workspace for solo founders and squads. Verified by AI, backed by institutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 pt-6">
                <Button asChild size="lg" className="h-16 px-14 rounded-full text-lg font-black shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all">
                  <Link href="/projects/new">Get Started Free</Link>
                </Button>
                <Button variant="outline" size="lg" className="h-16 px-14 rounded-full text-lg font-black border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all">
                  <Link href="/projects">Explore Ventures</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="py-32 bg-white/[0.01] border-y border-white/[0.05]">
          <div className="container px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { icon: BrainCircuit, title: "AI Co-Architect", desc: "Real-time strategic advice, task breakdown, and market positioning for every venture.", color: "text-purple-400" },
                { icon: ShieldCheck, title: "Proof of Work", desc: "AI-audited code and portfolios. Earn verified badges that represent true technical expertise.", color: "text-blue-400" },
                { icon: Globe, title: "Squad Matchmaking", desc: "Form elite teams with compatible builders based on verified skills and goals.", color: "text-emerald-400" }
              ].map((f, i) => (
                <div key={i} className="glass-card p-12 rounded-[3rem] group hover:bg-white/[0.06] transition-all duration-500">
                  <div className={`h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform ${f.color}`}>
                    <f.icon className="h-9 w-9" />
                  </div>
                  <h3 className="text-3xl font-black mb-6">{f.title}</h3>
                  <p className="text-muted-foreground text-lg font-bold leading-relaxed opacity-70">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.05] py-24 px-6 bg-black">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="space-y-6 text-center md:text-left">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <Rocket className="h-10 w-10 text-primary" />
              <span className="text-3xl font-black tracking-tighter">DreamStack</span>
            </div>
            <p className="text-muted-foreground text-lg font-bold opacity-60">The definitive workspace for the AI generation.</p>
          </div>
          <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
            <Link href="/projects" className="hover:text-white transition-colors">Build</Link>
            <Link href="/learn" className="hover:text-white transition-colors">Learn</Link>
            <Link href="/earn" className="hover:text-white transition-colors">Earn</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}