
"use client";

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Rocket, ArrowLeft, Plus, Loader2, User, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { aiProjectTaskBreakdown } from "@/ai/flows/ai-project-task-breakdown";
import { toast } from "@/hooks/use-toast";
import { useFirestore, useUser } from '@/firebase';
import { collection, serverTimestamp, addDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

function NewProjectForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { firestore } = useFirestore();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [goal, setGoal] = useState("");
  const [desc, setDesc] = useState("");
  const [projectType, setProjectType] = useState<'solo' | 'collaborative'>('solo');
  const [roles, setRoles] = useState<string[]>([]);
  const [duration, setDuration] = useState(4);

  useEffect(() => {
    const mode = searchParams.get('mode');
    if (mode === 'team') setProjectType('collaborative');
  }, [searchParams]);

  const handleLaunch = async () => {
    if (!goal || !desc) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill in the goal and description." });
      return;
    }

    if (!user || !firestore) {
      toast({ variant: "destructive", title: "Authentication Required", description: "You must be signed in to launch a project." });
      return;
    }

    setLoading(true);
    try {
      // 1. Generate the plan using AI
      const breakdown = await aiProjectTaskBreakdown({
        projectGoal: goal,
        projectDescription: desc,
        requiredRoles: projectType === 'solo' ? ['Owner'] : roles,
        durationWeeks: duration
      });

      // 2. Save project to Firestore
      const projectRef = await addDoc(collection(firestore, 'projects'), {
        title: goal,
        description: desc,
        creatorStudentId: user.uid,
        status: 'Idea',
        progressPercentage: 0,
        projectType,
        projectMembers: {
          [user.uid]: 'owner'
        },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // 3. Save generated tasks to subcollection
      const tasksCol = collection(firestore, 'projects', projectRef.id, 'tasks');
      for (const task of breakdown.projectPlan.tasks) {
        await addDoc(tasksCol, {
          title: task.name,
          description: task.description,
          status: 'ToDo',
          priority: 'Medium',
          assignedRole: task.assignedRole,
          projectMembers: {
            [user.uid]: 'owner'
          },
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      
      toast({ title: projectType === 'solo' ? "Solo Venture Initialized!" : "Dream Launched!", description: "AI has successfully generated your project roadmap." });
      router.push(`/workspace/${projectRef.id}`);
    } catch (e: any) {
      console.error(e);
      const permissionError = new FirestorePermissionError({
        path: 'projects',
        operation: 'create',
      });
      errorEmitter.emit('permission-error', permissionError);
      toast({ variant: "destructive", title: "Error", description: "Failed to generate project plan. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-2xl border-none">
      <CardHeader className="text-center pb-8 border-b">
        <div className="mx-auto bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
          <Rocket className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-3xl font-black">Launch Your Venture</CardTitle>
        <CardDescription className="text-lg font-medium">
          Define your vision. AI handles the architecture.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8 pt-8">
        <div className="grid grid-cols-2 gap-4">
          <button 
            type="button"
            onClick={() => setProjectType('solo')}
            className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${projectType === 'solo' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/20'}`}
          >
            <User className={`h-6 w-6 ${projectType === 'solo' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="font-bold text-sm">Solo Mode</span>
            <p className="text-[10px] text-muted-foreground">AI Co-Architect</p>
          </button>
          <button 
            type="button"
            onClick={() => setProjectType('collaborative')}
            className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${projectType === 'collaborative' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/20'}`}
          >
            <Users className={`h-6 w-6 ${projectType === 'collaborative' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="font-bold text-sm">Team Mode</span>
            <p className="text-[10px] text-muted-foreground">Elite Collaboration</p>
          </button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="goal" className="font-bold">Project Mission</Label>
          <Input 
            id="goal" 
            placeholder="e.g. Build a mental health app for Gen Z" 
            className="h-14 rounded-xl border-2 font-medium" 
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="desc" className="font-bold">Vision & Scope</Label>
          <Textarea 
            id="desc" 
            placeholder="Describe your vision, core features, and intended impact..." 
            className="min-h-[120px] rounded-xl border-2 font-medium"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>
        
        {projectType === 'collaborative' && (
          <div className="space-y-4">
            <Label className="font-bold">Squad Roles Needed</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {roles.map((role, i) => (
                <Badge key={i} variant="secondary" className="px-3 py-1 gap-1 font-bold">
                  {role}
                </Badge>
              ))}
              <Badge 
                variant="outline" 
                className="px-3 py-1 border-dashed cursor-pointer hover:bg-muted"
                onClick={() => setRoles([...roles, "New Role"])}
              >
                <Plus className="h-3 w-3 mr-1" /> Add Role
              </Badge>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="duration" className="font-bold">Estimated Timeframe (Weeks)</Label>
          <Input 
            id="duration" 
            type="number" 
            value={duration} 
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="h-12 w-24 rounded-xl border-2" 
          />
        </div>
      </CardContent>
      <CardFooter className="bg-muted/30 p-8 flex justify-between rounded-b-lg">
        <Button variant="ghost" className="font-bold">Save Draft</Button>
        <Button 
          size="lg" 
          className="px-10 rounded-full font-black shadow-xl shadow-primary/30 h-14"
          onClick={handleLaunch}
          disabled={loading}
        >
          {loading ? (
            <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Architecting...</>
          ) : (
            projectType === 'solo' ? "Initialize Solo Command" : "Launch Team Venture"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function NewProject() {
  return (
    <div className="min-h-screen bg-secondary/30 py-12">
      <div className="container max-w-2xl px-4">
        <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <Suspense fallback={<div className="flex justify-center p-20"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>}>
          <NewProjectForm />
        </Suspense>
      </div>
    </div>
  );
}
