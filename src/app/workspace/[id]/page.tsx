"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, 
  MessageSquare, 
  CheckCircle2, 
  Paperclip, 
  Send, 
  Users, 
  Layout, 
  Settings,
  Sparkles,
  Calendar,
  ChevronRight
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

export default function Workspace() {
  const [message, setMessage] = useState("");

  const team = [
    { name: "Jason M.", role: "Owner/Design", online: true },
    { name: "Srinivasan K.", role: "Backend", online: true },
    { name: "Lila W.", role: "Frontend", online: false },
    { name: "Marcus P.", role: "Growth", online: true }
  ];

  const milestones = [
    { name: "Finalize Wireframes", week: 1, status: "completed" },
    { name: "Setup Database Architecture", week: 2, status: "in-progress" },
    { name: "Core API Implementation", week: 3, status: "todo" },
    { name: "Beta Testing", week: 4, status: "todo" }
  ];

  const tasks = [
    { title: "Define User Personas", role: "Design", due: "Today" },
    { title: "Schema Design", role: "Backend", due: "Tomorrow" },
    { title: "Auth Flow Integration", role: "Frontend", due: "Mar 15" }
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Workspace Sidebar */}
      <aside className="w-16 md:w-64 border-r bg-card flex flex-col transition-all">
        <div className="p-4 border-b">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold overflow-hidden">
            <div className="bg-primary rounded-lg p-1 shrink-0">
              <Rocket className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden md:inline truncate">EcoTrack AI</span>
          </Link>
        </div>
        
        <div className="flex-1 flex flex-col py-4">
          <nav className="px-2 space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
              <Layout className="h-5 w-5" />
              <span className="hidden md:inline">Dashboard</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-primary bg-primary/10">
              <MessageSquare className="h-5 w-5" />
              <span className="hidden md:inline">Discussion</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
              <CheckCircle2 className="h-5 w-5" />
              <span className="hidden md:inline">Tasks</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
              <Paperclip className="h-5 w-5" />
              <span className="hidden md:inline">Files</span>
            </Button>
          </nav>

          <div className="mt-8 px-4 hidden md:block">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Team Members</h4>
            <div className="space-y-3">
              {team.map((member) => (
                <div key={member.name} className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://picsum.photos/seed/${member.name}/32/32`} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    {member.online && <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 border-2 border-card rounded-full"></div>}
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-sm font-medium truncate">{member.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">{member.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Settings className="h-5 w-5" />
            <span className="hidden md:inline">Settings</span>
          </Button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col bg-secondary/20">
        <header className="h-16 border-b bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold">General Discussion</h2>
            <div className="h-4 w-px bg-border"></div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" /> 4 online
            </div>
          </div>
          <div className="flex items-center gap-2">
             <Button variant="outline" size="sm" className="hidden sm:flex border-primary/30 text-primary hover:bg-primary/5">
               <Sparkles className="h-4 w-4 mr-2" /> AI Assistant
             </Button>
             <Button size="icon" variant="ghost" className="md:hidden">
               <Users className="h-5 w-5" />
             </Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Chat / Content Area */}
          <div className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                <div className="flex justify-center my-4">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground px-2 py-1 bg-muted rounded-full">Project Started • March 1, 2024</span>
                </div>

                <div className="flex gap-4">
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarImage src="https://picsum.photos/seed/srini/36/36" />
                    <AvatarFallback>SK</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-sm">Srinivasan K.</span>
                      <span className="text-[10px] text-muted-foreground">10:24 AM</span>
                    </div>
                    <div className="bg-card p-3 rounded-2xl rounded-tl-none border shadow-sm max-w-md">
                      Hey team! I've set up the basic Node.js structure and pushed to GitHub. Check the #links channel.
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-9 shrink-0"></div>
                  <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-tr-none shadow-sm max-w-md ml-auto">
                    Awesome Srini! I'm working on the design system updates now. Should have the final Figma link by EOD.
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-4 rounded-2xl w-full flex items-start gap-4 shadow-sm">
                    <div className="bg-primary rounded-lg p-2 shrink-0">
                      <Sparkles className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-sm text-primary">AI Project Manager</span>
                        <Badge variant="secondary" className="text-[10px]">Auto-Update</Badge>
                      </div>
                      <p className="text-sm text-indigo-900 dark:text-indigo-200">
                        Based on your discussion, I've moved <strong>"Server Boilerplate"</strong> to <span className="underline">Done</span>. Should I generate the next batch of tasks for the Database phase?
                      </p>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" className="h-7 text-xs border-primary/20 bg-background/50">Yes, generate tasks</Button>
                        <Button size="sm" variant="ghost" className="h-7 text-xs">Not yet</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>
            
            <div className="p-4 bg-card border-t">
              <div className="relative">
                <Input 
                  className="pr-20 py-6 rounded-xl border-2 focus-visible:ring-primary/20" 
                  placeholder="Message team or @AI for help..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button size="icon" className="h-8 w-8 rounded-lg shadow-md shadow-primary/20">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Context */}
          <div className="hidden lg:flex w-80 border-l bg-card flex-col">
            <div className="p-4 border-b">
              <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
                 Roadmap
              </h3>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase">Milestones</h4>
                    <span className="text-[10px] font-bold text-primary">25% Done</span>
                  </div>
                  <div className="space-y-3">
                    {milestones.map((m) => (
                      <div key={m.name} className="flex gap-3">
                        <div className={`mt-1 h-2.5 w-2.5 rounded-full shrink-0 ${
                          m.status === 'completed' ? 'bg-primary' : 
                          m.status === 'in-progress' ? 'bg-accent animate-pulse' : 'bg-muted'
                        }`}></div>
                        <div className="flex-1">
                          <p className={`text-xs font-medium ${m.status === 'completed' ? 'text-muted-foreground line-through' : ''}`}>{m.name}</p>
                          <p className="text-[10px] text-muted-foreground">Week {m.week}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-4">Urgent Tasks</h4>
                  <div className="space-y-2">
                    {tasks.map((t) => (
                      <div key={t.title} className="p-3 bg-muted/30 rounded-lg border flex flex-col gap-2 hover:bg-muted/50 transition-colors cursor-pointer group">
                        <div className="flex justify-between">
                          <Badge variant="outline" className="text-[9px] px-1 h-4 bg-background">{t.role}</Badge>
                          <span className="text-[9px] text-destructive font-bold">{t.due}</span>
                        </div>
                        <p className="text-xs font-medium group-hover:text-primary transition-colors">{t.title}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4 text-xs h-8 border-dashed">
                    See All Tasks <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>

                <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 mt-6">
                  <CardContent className="p-4 text-center">
                    <p className="text-xs text-muted-foreground mb-3 italic">"Collaboration is the key to innovation."</p>
                    <div className="flex justify-center -space-x-2">
                      {team.map((m, i) => (
                        <Avatar key={i} className="h-6 w-6 border-2 border-card">
                          <AvatarImage src={`https://picsum.photos/seed/${m.name}/24/24`} />
                          <AvatarFallback>{m.name[0]}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>
        </div>
      </main>
    </div>
  );
}