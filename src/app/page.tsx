import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, ShieldCheck, Sparkles, Zap, BrainCircuit, Globe, ArrowRight, Layers, Layout, Shield, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#020202]">
      {/* ELITE NAVBAR */}
      <header className="px-8 lg:px-16 h-28 flex items-center border-b border-white/[0.05] bg-black/40 backdrop-blur-3xl sticky top-0 z-50">
        <Link className="flex items-center gap-5 group" href="/">
          <div className="bg-primary rounded-2xl p-3 shadow-[0_0_40px_-10px_rgba(83,54,226,0.6)] group-hover:scale-110 transition-transform duration-500">
            <Rocket className="h-7 w-7 text-white" />
          </div>
          <span className="text-4xl font-black tracking-tighter text-white">DreamStack</span>
        </Link>
        
        <nav className="ml-auto hidden lg:flex gap-16 items-center mr-16">
          <Link className="text-[11px] font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.4em]" href="/projects">Venture Market</Link>
          <Link className="text-[11px] font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.4em]" href="/learn">Academy Lab</Link>
          <Link className="text-[11px] font-black text-muted-foreground hover:text-white transition-colors uppercase tracking-[0.4em]" href="/earn">Forge Center</Link>
        </nav>

        <div className="flex items-center gap-6">
          <Button variant="ghost" asChild className="hidden sm:flex text-[11px] font-black uppercase tracking-widest text-muted-foreground hover:text-white">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild className="rounded-full px-12 h-14 font-black shadow-[0_15px_40px_-10px_rgba(83,54,226,0.4)] hover:shadow-primary/60 transition-all text-sm uppercase tracking-widest bg-primary text-white hover:bg-primary/90">
            <Link href="/register">Sign Up</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO COMMAND SECTION */}
        <section className="relative w-full py-48 lg:py-72 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.2),transparent_65%)]" />
          <div className="container px-8 relative text-center">
            <div className="flex flex-col items-center space-y-16">
              <Badge variant="outline" className="px-10 py-3.5 rounded-full border-primary/30 bg-primary/5 text-primary text-[12px] font-black tracking-[0.5em] uppercase">
                <Sparkles className="h-4 w-4 mr-4 animate-pulse text-accent" /> AI Infrastructure Protocol
              </Badge>
              
              <h1 className="text-8xl md:text-[14rem] font-black tracking-tighter max-w-[100rem] leading-[0.7] animate-in fade-in slide-in-from-bottom-20 duration-1000">
                Architect Your <br /><span className="gradient-text italic">Future.</span>
              </h1>
              
              <p className="max-w-4xl text-2xl md:text-4xl text-muted-foreground font-bold leading-relaxed opacity-60">
                The definitive high-stakes workspace for elite individuals. <br />AI-verified proof, institutional scale, solo founders.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-10 pt-12">
                <Button asChild size="lg" className="h-24 px-20 rounded-full text-2xl font-black shadow-[0_30px_80px_-15px_rgba(83,54,226,0.6)] hover:scale-105 active:scale-95 transition-all">
                  <Link href="/register">Get Started <ArrowRight className="ml-4 h-7 w-7" /></Link>
                </Button>
                <Button variant="outline" asChild size="lg" className="h-24 px-20 rounded-full text-2xl font-black border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-3xl transition-all">
                  <Link href="/login">Sign In</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ELITE FEATURE MATRIX */}
        <section className="py-56 bg-white/[0.01] border-y border-white/[0.05]">
          <div className="container px-8">
            <div className="text-center mb-32 space-y-6">
               <h2 className="text-6xl font-black tracking-tight">Core Command Protocols</h2>
               <p className="text-2xl text-muted-foreground font-bold opacity-50">Engineered for builders who demand tactical precision.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                { 
                  icon: BrainCircuit, 
                  title: "AI Co-Architect", 
                  desc: "Real-time strategic audits, task decomposition, and market-ready content generation for every mission.", 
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
                  title: "Squad Match", 
                  desc: "Form elite teams with compatible builders based on verified technical stacks and high-impact learning goals.", 
                  color: "text-emerald-400" 
                }
              ].map((f, i) => (
                <div key={i} className="glass-card p-16 rounded-[4.5rem] group hover:bg-white/[0.06] transition-all duration-700 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                    <f.icon className="h-40 w-40" />
                  </div>
                  <div className={`h-24 w-24 rounded-3xl bg-white/5 flex items-center justify-center mb-14 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(83,54,226,0.4)] transition-all duration-500 ${f.color}`}>
                    <f.icon className="h-12 w-12" />
                  </div>
                  <h3 className="text-4xl font-black mb-8 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-muted-foreground text-xl font-bold leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONVERSION SECTION */}
        <section className="py-56 bg-black overflow-hidden relative">
           <div className="container px-8 relative z-10 flex flex-col items-center text-center space-y-16">
              <h2 className="text-8xl font-black tracking-tighter max-w-6xl mx-auto leading-tight">Ready to initialize your next <span className="text-primary italic">mission?</span></h2>
              <p className="text-3xl text-muted-foreground font-bold max-w-3xl opacity-50">Join 12,000+ elite builders already architecting the future on the DreamStack network.</p>
              <Button asChild size="lg" className="h-28 px-28 rounded-full text-3xl font-black shadow-[0_40px_100px_-20px_rgba(83,54,226,0.6)] hover:scale-105 active:scale-95 transition-all">
                  <Link href="/register">Initialize Identity</Link>
              </Button>
           </div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1500px] h-[800px] bg-primary/10 blur-[200px] rounded-full" />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.05] py-48 px-8 bg-[#020202]">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-24">
          <div className="space-y-10 text-center md:text-left">
            <div className="flex items-center gap-6 justify-center md:justify-start">
              <div className="bg-primary/20 p-4 rounded-2xl">
                 <Rocket className="h-12 w-12 text-primary" />
              </div>
              <span className="text-5xl font-black tracking-tighter text-white">DreamStack</span>
            </div>
            <p className="text-muted-foreground text-2xl font-bold opacity-40 max-w-md">Engineering the future of collaborative intelligence and verified human potential.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-16 md:gap-24 text-[12px] font-black uppercase tracking-[0.5em] text-muted-foreground">
            <Link href="/projects" className="hover:text-white transition-colors">Venture</Link>
            <Link href="/learn" className="hover:text-white transition-colors">Path</Link>
            <Link href="/earn" className="hover:text-white transition-colors">Forge</Link>
            <Link href="/settings" className="hover:text-white transition-colors">Config</Link>
          </div>
        </div>
        
        <div className="container mt-48 pt-16 border-t border-white/[0.03] text-center">
           <p className="text-[11px] font-black uppercase tracking-[0.6em] text-muted-foreground opacity-20">© 2024 DREAMSTACK ARCHITECTS. ALL PROTOCOLS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}
