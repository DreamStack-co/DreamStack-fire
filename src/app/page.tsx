
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Rocket, ShieldCheck, Target, Briefcase, GraduationCap, ArrowRight, Zap, School } from "lucide-react";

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
            Explore Ventures
          </Link>
          <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/institutions/register">
            For Institutions
          </Link>
          <Button asChild variant="default" size="sm" className="rounded-full px-6">
            <Link href="/dashboard">Join the Forge</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-20 lg:py-32 bg-background relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_left] mask-image-b" />
          <div className="container px-4 md:px-6 relative">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
                <Zap className="h-4 w-4 fill-primary" />
                Verified Proof-of-Work Marketplace
              </div>
              
              <div className="space-y-4 max-w-4xl">
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl/none font-headline">
                  Official Educational <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Project Forge.</span>
                </h1>
                <p className="max-w-[800px] mx-auto text-muted-foreground md:text-xl lg:text-2xl font-medium leading-relaxed">
                  The first global platform connecting verified student talent with official Institutional oversight and government-certified backing.
                </p>
              </div>

              <div className="flex flex-col gap-4 min-[400px]:flex-row pt-4">
                <Button asChild size="lg" className="px-10 h-14 text-lg rounded-full shadow-xl shadow-primary/25">
                  <Link href="/dashboard">Start Your Project</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="px-10 h-14 text-lg rounded-full border-2">
                  <Link href="/institutions/register">Partner Institution</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-24 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Government Certified</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Institutions must provide official registration documents. Our AI audits credentials against global educational standards to ensure legitimacy.
                </p>
              </div>
              <div className="flex flex-col space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <School className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Institutional Backing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Universities can officially sponsor and verify student project paths, providing a layer of academic rigor to every venture.
                </p>
              </div>
              <div className="flex flex-col space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Verified Portfolio</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every contribution is recorded and verified by AI and backed by the institution. Build a portfolio that carries weight in the industry.
                </p>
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
          <p className="text-sm text-muted-foreground font-medium">© 2024 DreamStack Global. Official Educational Infrastructure.</p>
        </div>
      </footer>
    </div>
  );
}
