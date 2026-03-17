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
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill in the mission and vision." });
      return;
    }

    if (!user || !firestore) {
      toast({ variant: "destructive", title: "Authentication Required", description: "You must be signed in to launch a project." });
      return;
    }

    setLoading(true);
    try {
      const breakdown = await aiProjectTaskBreakdown({
        projectGoal: goal,
        projectDescription: desc,
        requiredRoles: projectType === 'solo' ? ['Owner'] : roles,
        durationWeeks: duration
      });

      // Synchronized with backend.json: use 'creatorId'
      const projectRef = await addDoc(collection(firestore, 'projects'), {
        title: goal,
        description: desc,
        creatorId: user.uid,
        status: 'Idea',
        progressPercentage: 0,
        projectType,
        projectMembers: {
          [user.uid]: 'owner'
        },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const tasksCol = collection(firestore, 'projects', projectRef.id, 'tasks');
      for (const task of breakdown.projectPlan.tasks) {
        await addDoc(tasksCol, {
          projectId: projectRef.id,
          title: task.name,
          description: task.description,
          status: 'ToDo',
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
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: 'projects',
        operation: 'create',
      }));
      toast({ variant: "destructive", title: "Error", description: "Failed to generate project plan. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-2xl border-none rounded-[3rem] overflow-hidden">
      <CardHeader className="text-center pb-8 border-b p-10">
        <div className="mx-auto bg-primary/10 w-20 h-20 rounded-[2rem] flex items-center justify-center mb-6">
          <Rocket className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="text-4xl font-black">Launch Your Venture</CardTitle>
        <CardDescription className="text-lg font-bold text-muted-foreground mt-2">
          Define your vision. AI handles the architecture.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-10 p-10 pt-12">
        <div className="grid grid-cols-2 gap-6">
          <button 
            type="button"
            onClick={() => setProjectType('solo')}
            className={`p-6 rounded-[2rem] border-4 transition-all flex flex-col items-center gap-3 ${projectType === 'solo' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/20'}`}
          >
            <User className={`h-8 w-8 ${projectType === 'solo' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="font-black text-sm">Solo Mode</span>
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">AI Co-Architect</p>
          </button>
          <button 
            type="button"
            onClick={() => setProjectType('collaborative')}
            className={`p-6 rounded-[2rem] border-4 transition-all flex flex-col items-center gap-3 ${projectType === 'collaborative' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/20'}`}
          >
            <Users className={`h-8 w-8 ${projectType === 'collaborative' ? 'text-primary' : 'text-muted-foreground'}`} />
            <span className="font-black text-sm">Team Mode</span>
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Elite Squad</p>
          </button>
        </div>

        <div className="space-y-3">
          <Label htmlFor="goal" className="font-black text-xs uppercase tracking-[0.2em] text-muted-foreground">Project Mission</Label>
          <Input 
            id="goal" 
            placeholder="e.g. Build a high-performance RAG pipeline" 
            className="h-16 rounded-2xl border-2 font-bold text-lg focus-visible:ring-primary/20" 
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </div>
        
        <div className="space-y-3">
          <Label htmlFor="desc" className="font-black text-xs uppercase tracking-[0.2em] text-muted-foreground">Vision & Scope</Label>
          <Textarea 
            id="desc" 
            placeholder="Describe your vision, core features, and intended impact..." 
            className="min-h-[160px] rounded-[2rem] border-2 font-bold text-lg p-6 focus-visible:ring-primary/20"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>
        
        <div className="flex items-end gap-6">
          <div className="space-y-3 flex-1">
            <Label htmlFor="duration" className="font-black text-xs uppercase tracking-[0.2em] text-muted-foreground">Estimated Timeframe (Weeks)</Label>
            <Input 
              id="duration" 
              type="number" 
              value={duration} 
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="h-16 rounded-2xl border-2 font-black text-lg text-center" 
            />
          </div>
          <div className="flex-1">
            <Button variant="outline" className="h-16 w-full rounded-2xl border-2 font-black border-dashed">
              Save as Blueprint
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/30 p-10 flex justify-center">
        <Button 
          size="lg" 
          className="w-full h-20 rounded-[2rem] font-black text-xl shadow-[0_20px_50px_-10px_rgba(var(--primary),0.4)]"
          onClick={handleLaunch}
          disabled={loading}
        >
          {loading ? (
            <><Loader2 className="h-6 w-6 animate-spin mr-3" /> Architecting Command Hub...</>
          ) : (
            "Launch Venture"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function NewProject() {
  return (
    <div className="min-h-screen bg-secondary/20 py-12 md:py-20">
      <div className="container max-w-2xl px-4">
        <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-10 transition-colors font-black uppercase tracking-widest">
          <ArrowLeft className="h-4 w-4" /> Back to command
        </Link>
        <Suspense fallback={<div className="flex justify-center p-40"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>}>
          <NewProjectForm />
        </Suspense>
      </div>
    </div>
  );
}