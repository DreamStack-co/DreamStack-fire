import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Rocket, Users, Target, Briefcase, GraduationCap, ArrowRight } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-students');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <div className="bg-primary rounded-lg p-1.5">
            <Rocket className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold font-headline">DreamStack</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/projects">
            Projects
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard">
            Dashboard
          </Link>
          <Button asChild variant="default" size="sm">
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background overflow-hidden">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                    The Global Co-Creation Marketplace
                  </div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Dream it. Build it. <span className="text-primary">Get Hired.</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Post your dream project and let AI assemble the perfect student team based on skills, goals, and availability. No money, just pure collaboration.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="px-8 text-lg">
                    <Link href="/dashboard">Start Your Dream Project</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="px-8 text-lg">
                    <Link href="/projects">Explore Projects</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 w-8 rounded-full border-2 border-background overflow-hidden bg-muted">
                        <Image
                          src={`https://picsum.photos/seed/user${i}/32/32`}
                          alt="User"
                          width={32}
                          height={32}
                        />
                      </div>
                    ))}
                  </div>
                  <p>Join 10,000+ students building together</p>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <Image
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/dreamstack1/1200/600"}
                  alt={heroImage?.description || "Collaboration"}
                  width={600}
                  height={400}
                  className="relative rounded-2xl object-cover shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Built for the Builders</h2>
              <p className="max-w-[800px] mx-auto text-muted-foreground md:text-xl">
                DreamStack bridges the gap between traditional study and real-world execution.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-card p-6 rounded-xl border shadow-sm transition-all hover:shadow-md">
                <Users className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">AI Matchmaking</h3>
                <p className="text-muted-foreground text-sm">
                  Our AI finds the perfect designer for your code, or marketer for your game.
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm transition-all hover:shadow-md">
                <Target className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">AI Manager</h3>
                <p className="text-muted-foreground text-sm">
                  Never get stuck. AI breaks down your project into tasks and sets milestones.
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm transition-all hover:shadow-md">
                <Briefcase className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Real Proof</h3>
                <p className="text-muted-foreground text-sm">
                  Build a verified portfolio of completed projects. Companies hire from live work.
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm transition-all hover:shadow-md">
                <GraduationCap className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">University Hub</h3>
                <p className="text-muted-foreground text-sm">
                  Institutions manage student progress and foster institutional collaboration.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container px-4 md:px-6 text-center">
            <div className="max-w-[800px] mx-auto space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Ready to start your first project?</h2>
              <p className="text-muted-foreground md:text-lg">
                Stop waiting for the perfect team. We'll help you find them in seconds.
              </p>
              <div className="pt-4">
                <Button asChild size="lg" className="rounded-full px-12">
                  <Link href="/dashboard" className="flex items-center gap-2">
                    Start Building Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 md:py-12 bg-card">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5 text-primary" />
            <span className="font-bold">DreamStack</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 DreamStack Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <Link className="text-sm hover:underline" href="#">Terms</Link>
            <Link className="text-sm hover:underline" href="#">Privacy</Link>
            <Link className="text-sm hover:underline" href="#">Instagram</Link>
            <Link className="text-sm hover:underline" href="#">Discord</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}