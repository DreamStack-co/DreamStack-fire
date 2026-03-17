import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Rocket, Users, Briefcase } from "lucide-react";
import Image from "next/image";

export default function ExploreProjects() {
  const projects = [
    {
      id: 1,
      title: "Sustainable Fashion Marketplace",
      desc: "An app for students to swap upcycled clothes. AI helps identify fabric quality.",
      image: "https://picsum.photos/seed/fashion/800/400",
      roles: ["Designer", "React Dev", "ML Engineer"],
      students: 2,
      max: 5,
      institution: "Parsons School of Design"
    },
    {
      id: 2,
      title: "Mental Health AI Chatbot",
      desc: "Safe space for students to talk. We need a data scientist for sentiment analysis.",
      image: "https://picsum.photos/seed/mental/800/400",
      roles: ["Psychologist", "Python Dev", "UX Researcher"],
      students: 1,
      max: 4,
      institution: "MIT"
    },
    {
      id: 3,
      title: "Solar-Powered Drone Research",
      desc: "Hardware project building long-range drones for reforestation tracking.",
      image: "https://picsum.photos/seed/drone/800/400",
      roles: ["Electrical Engineer", "C++ Dev", "GIS Analyst"],
      students: 4,
      max: 6,
      institution: "Stanford"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-headline text-primary">DreamStack</span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" asChild><Link href="/dashboard">Dashboard</Link></Button>
          <Button asChild className="rounded-full"><Link href="/projects/new">Post a Dream</Link></Button>
        </div>
      </header>

      <main className="container py-8 px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Discover Dreams</h1>
            <p className="text-muted-foreground text-lg">Join a team, lend your skills, and build something legendary.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input className="pl-10 h-11" placeholder="Search tech, roles, or goals..." />
            </div>
            <Button variant="outline" className="h-11 px-4"><Filter className="h-4 w-4 mr-2" /> Filters</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <Card key={p.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 flex flex-col">
              <div className="relative h-48 w-full">
                <Image 
                  src={p.image} 
                  alt={p.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-background/90 text-foreground backdrop-blur hover:bg-background border-none shadow-sm">
                    {p.institution}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="leading-tight group-hover:text-primary transition-colors text-xl">{p.title}</CardTitle>
                <CardDescription className="line-clamp-2">{p.desc}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3">Roles Needed:</p>
                <div className="flex flex-wrap gap-2">
                  {p.roles.map(r => (
                    <Badge key={r} variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                      {r}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center border-t bg-muted/10 p-4 mt-auto">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{p.students}/{p.max} students</span>
                </div>
                <Button size="sm" className="rounded-full px-6 shadow-sm shadow-primary/20">Apply Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-20 p-8 md:p-16 bg-primary/5 rounded-[2rem] border border-primary/10 text-center relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl opacity-50"></div>
          
          <div className="bg-primary text-primary-foreground p-4 rounded-2xl w-fit mx-auto mb-6 relative">
            <Briefcase className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-bold mb-4 relative">Are you a Company or Institution?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg relative">
            Sponsor student dreams, provide real-world datasets, or recruit directly from verified projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <Button size="lg" variant="default" className="rounded-full px-8">Register Institution</Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">Company Portal</Button>
          </div>
        </div>
      </main>
    </div>
  );
}