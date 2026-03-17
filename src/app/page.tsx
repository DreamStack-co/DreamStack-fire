import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ShieldCheck, Sparkles, Zap, BrainCircuit, Globe, ArrowRight, Layers, Layout, Shield, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#020202]">
      {/* ELITE NAVBAR */}
      <header className="px-6 lg:px-12 h-24 flex items-center border-b border-white/[0.05] bg-black/40 backdrop-blur-2xl sticky top-0 z-50">
        <Link className="flex items-center gap-4 group" href="/">
          <div className="bg-primary rounded-2xl p-2.5 shadow-[0_0_30px_-5px_rgba(83,54,226,0.5)] group-hover:scale-110 transition-transform duration-500">
            <Rocket className="h-6 w-6 text-white" />
          </div>
          <span className="text-3xl font-black tracking-tighter text-white">DreamStack</span>
        </Link>
        
        <nav className="ml-auto hidden md:flex gap-12 items-center mr-12">
          <Link className="text-[11px] font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.3em]" href="/projects">Discovery</Link>
          <Link className="text-[11px] font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.3em]" href="/learn">Academy</Link>
          <Link className="text-[11px] font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.3em]" href="/earn">Forge</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="hidden sm:flex text-[11px] font-black uppercase tracking-widest text-muted-foreground hover:text-white">
            <Link href="/dashboard">Log In</Link>
          </Button>
          <Button asChild className="rounded-full px-10 h-12 font-black shadow-2xl shadow-primary/20 hover:shadow-primary/40 transition-all text-sm">
            <Link href="/dashboard">Enter Command Hub</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO COMMAND SECTION */}
        <section className="relative w-full py-40 lg:py-64 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.18),transparent_60%)]" />
          <div className="container px-6 relative text-center">
            <div className="flex flex-col items-center space-y-12">
              <Badge variant="outline" className="px-8 py-2.5 rounded-full border-primary/30 bg-primary/5 text-primary text-[11px] font-black tracking-[0.4em] uppercase">
                <Sparkles className="h-4 w-4 mr-3 animate-pulse text-accent" /> Frontier AI Infrastructure
              </Badge>
              
              <h1 className="text-7xl md:text-[12rem] font-black tracking-tighter max-w-[95rem] leading-[0.75] animate-in fade-in slide-in-from-bottom-16 duration-1000">
                Architect Your <br /><span className="gradient-text">Future.</span>
              </h1>
              
              <p className="max-w-3xl text-2xl md:text-3xl text-muted-foreground font-bold leading-relaxed opacity-70">
                The definitive high-stakes workspace for elite builders. <br />AI-verified proof, institutional scale, solo founders.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-8 pt-10">
                <Button asChild size="lg" className="h-20 px-16 rounded-full text-xl font-black shadow-[0_25px_70px_-15px_rgba(83,54,226,0.6)] hover:scale-105 active:scale-95 transition-all">
                  <Link href="/projects/new">Launch Venture <ArrowRight className="ml-3 h-6 w-6" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="h-20 px-16 rounded-full text-xl font-black border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-2xl transition-all">
                  <Link href="/projects">Explore Market</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ELITE FEATURE MATRIX */}
        <section className="py-40 bg-white/[0.01] border-y border-white/[0.05]">
          <div className="container px-6">
            <div className="text-center mb-24 space-y-4">
               <h2 className="text-5xl font-black tracking-tight">Core Command Protocols</h2>
               <p className="text-xl text-muted-foreground font-bold opacity-60">Engineered for builders who demand precision.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { 
                  icon: BrainCircuit, 
                  title: "AI Co-Architect", 
                  desc: "Real-time strategic audits, task decomposition, and market-ready content generation for every venture.", 
                  color: "text-purple-400" 
                },
                { 
                  icon: ShieldCheck, 
                  title: "Verified Ledger", 
                  desc: "Mint your reputation with AI-audited proof of work. Transform builds into permanent institutional trust.", 
                  color: "text-blue-400" 
                },
                { 
                  icon: Globe, 
                  title: "Squad Matchmaking", 
                  desc: "Form elite teams with compatible builders based on verified technical stacks and high-impact learning goals.", 
                  color: "text-emerald-400" 
                }
              ].map((f, i) => (
                <div key={i} className="glass-card p-14 rounded-[4rem] group hover:bg-white/[0.06] transition-all duration-700 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                    <f.icon className="h-32 w-32" />
                  </div>
                  <div className={`h-20 w-20 rounded-3xl bg-white/5 flex items-center justify-center mb-12 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(83,54,226,0.3)] transition-all duration-500 ${f.color}`}>
                    <f.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-4xl font-black mb-6 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-muted-foreground text-xl font-bold leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONVERSION SECTION */}
        <section className="py-40 bg-black overflow-hidden relative">
           <div className="container px-6 relative z-10 flex flex-col items-center text-center space-y-12">
              <h2 className="text-7xl font-black tracking-tighter max-w-4xl mx-auto">Ready to initialize your next <span className="text-primary italic">mission?</span></h2>
              <p className="text-2xl text-muted-foreground font-bold max-w-2xl opacity-60">Join 12,000+ elite builders already architecting the future on the DreamStack network.</p>
              <Button asChild size="lg" className="h-20 px-20 rounded-full text-2xl font-black shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all">
                  <Link href="/dashboard">Initialize Mission Hub</Link>
              </Button>
           </div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-primary/10 blur-[150px] rounded-full" />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.05] py-32 px-6 bg-[#020202]">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-20">
          <div className="space-y-8 text-center md:text-left">
            <div className="flex items-center gap-5 justify-center md:justify-start">
              <div className="bg-primary/20 p-3 rounded-2xl">
                 <Rocket className="h-10 w-10 text-primary" />
              </div>
              <span className="text-4xl font-black tracking-tighter text-white">DreamStack</span>
            </div>
            <p className="text-muted-foreground text-xl font-bold opacity-50">Engineering the future of collaborative intelligence.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground">
            <Link href="/projects" className="hover:text-white transition-colors">Venture</Link>
            <Link href="/learn" className="hover:text-white transition-colors">Path</Link>
            <Link href="/earn" className="hover:text-white transition-colors">Forge</Link>
            <Link href="/settings" className="hover:text-white transition-colors">Config</Link>
          </div>
        </div>
        
        <div className="container mt-32 pt-12 border-t border-white/[0.03] text-center">
           <p className="text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground opacity-30">© 2024 DREAMSTACK ARCHITECTS. ALL PROTOCOLS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}
