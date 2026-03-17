import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Calendar, Users, Rocket, TrendingUp, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  const myProjects = [
    { id: 1, name: "EcoTrack AI", role: "Owner", progress: 65, team: 4, type: "App" },
    { id: 2, name: "MentalHealth VR", role: "Designer", progress: 20, team: 3, type: "Game" }
  ];

  const suggestedProjects = [
    { id: 3, name: "HyperLocal Delivery", description: "Drone based delivery for students", tags: ["Backend", "Python", "Logistics"], author: "Alex Chen" },
    { id: 4, name: "MusicMind", description: "AI music generator based on mood", tags: ["AI", "Music", "React"], author: "Sarah J." }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r bg-card shrink-0">
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Rocket className="h-6 w-6 text-primary" />
              <span>DreamStack</span>
            </Link>
          </div>
          <nav className="flex-1 px-4 space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-lg font-medium">
              <Sparkles className="h-5 w-5" />
              Overview
            </Link>
            <Link href="/projects" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <Search className="h-5 w-5" />
              Discover
            </Link>
            <Link href="/messages" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <Users className="h-5 w-5" />
              Network
            </Link>
            <Link href="/profile" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-muted rounded-lg transition-colors">
              <TrendingUp className="h-5 w-5" />
              Portfolio
            </Link>
          </nav>
          <div className="p-4 border-t mt-auto">
            <div className="flex items-center gap-3 p-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/myuser/40/40" />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Jason Miller</span>
                <span className="text-xs text-muted-foreground">Premium Builder</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Welcome back, Jason!</h1>
              <p className="text-muted-foreground">Your team reached the "Alpha v1" milestone on EcoTrack AI.</p>
            </div>
            <Button asChild className="rounded-full shadow-lg shadow-primary/25">
              <Link href="/projects/new">
                <Plus className="h-5 w-5 mr-2" /> New Dream Project
              </Link>
            </Button>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Tabs defaultValue="my-projects" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="my-projects">Active Projects</TabsTrigger>
                  <TabsTrigger value="discover">Recommended</TabsTrigger>
                </TabsList>
                <TabsContent value="my-projects" className="space-y-4 mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {myProjects.map((p) => (
                      <Card key={p.id} className="group hover:shadow-md transition-all border-l-4 border-l-primary">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <Badge variant="outline" className="mb-2">{p.type}</Badge>
                            <span className="text-xs text-muted-foreground font-medium">{p.role}</span>
                          </div>
                          <CardTitle className="group-hover:text-primary transition-colors">{p.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="pb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium">Progress</span>
                            <span className="text-xs font-bold text-primary">{p.progress}%</span>
                          </div>
                          <Progress value={p.progress} className="h-2" />
                        </CardContent>
                        <CardFooter className="pt-0 flex justify-between items-center text-xs text-muted-foreground border-t bg-muted/20 p-4 rounded-b-lg">
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{p.team} members</span>
                          </div>
                          <Button variant="ghost" size="sm" asChild className="h-7 text-xs">
                            <Link href={`/workspace/${p.id}`}>Enter Workspace</Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="discover" className="space-y-4 mt-0">
                  {suggestedProjects.map((p) => (
                    <Card key={p.id} className="hover:shadow-md transition-all">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between">
                          <CardTitle className="text-lg">{p.name}</CardTitle>
                          <span className="text-xs font-medium px-2 py-1 bg-accent/20 text-accent-foreground rounded">95% AI Match</span>
                        </div>
                        <CardDescription>{p.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={`https://picsum.photos/seed/${p.author}/24/24`} />
                            <AvatarFallback>{p.author[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">{p.author}</span>
                        </div>
                        <Button size="sm" variant="outline">View Project</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" /> Up Next
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4 items-start p-3 bg-muted/30 rounded-lg">
                    <div className="bg-primary/10 p-2 rounded text-primary font-bold text-center w-12 shrink-0">
                      <div className="text-xs">MAR</div>
                      <div className="text-lg leading-none">12</div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">Team Standup</h4>
                      <p className="text-xs text-muted-foreground">EcoTrack AI • Discord</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-3 bg-muted/30 rounded-lg">
                    <div className="bg-accent/10 p-2 rounded text-accent-foreground font-bold text-center w-12 shrink-0">
                      <div className="text-xs">MAR</div>
                      <div className="text-lg leading-none">14</div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">Design Feedback</h4>
                      <p className="text-xs text-muted-foreground">MentalHealth VR • Slack</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles className="h-16 w-16" />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">AI Talent Spotlight</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm opacity-90">
                    Your skills in <strong>React</strong> and <strong>Figma</strong> are currently in high demand for Fintech projects.
                  </p>
                  <Button variant="secondary" size="sm" className="w-full">
                    See 12 Opportunities
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}