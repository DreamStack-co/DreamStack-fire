
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Rocket, ArrowLeft, Plus, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { aiProjectTaskBreakdown } from "@/ai/flows/ai-project-task-breakdown";
import { toast } from "@/hooks/use-toast";

export default function NewProject() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [goal, setGoal] = useState("");
  const [desc, setDesc] = useState("");
  const [roles, setRoles] = useState<string[]>(["Designer", "Developer"]);
  const [duration, setDuration] = useState(4);

  const handleLaunch = async () => {
    if (!goal || !desc) {
      toast({ variant: "destructive", title: "Missing fields", description: "Please fill in the goal and description." });
      return;
    }

    setLoading(true);
    try {
      // 1. Generate task breakdown via AI
      const aiData = await aiProjectTaskBreakdown({
        projectGoal: goal,
        projectDescription: desc,
        requiredRoles: roles,
        durationWeeks: duration
      });

      // 2. In a real app, we would save to Firestore here:
      // await addDoc(collection(db, 'projects'), { ...aiData, title: goal, status: 'open' });
      
      toast({ title: "Dream Launched!", description: "AI has successfully generated your project roadmap." });
      router.push('/dashboard');
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to generate project plan. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary/30 py-12">
      <div className="container max-w-2xl px-4">
        <Link href="/dashboard" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-8 border-b">
            <div className="mx-auto bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
              <Rocket className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">Post Your Dream</CardTitle>
            <CardDescription className="text-lg">
              What do you want to build? AI will help find your team.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-8">
            <div className="space-y-2">
              <Label htmlFor="goal">The Goal</Label>
              <Input 
                id="goal" 
                placeholder="e.g. Build a mental health app for Gen Z" 
                className="text-lg p-6" 
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="desc">Full Description</Label>
              <Textarea 
                id="desc" 
                placeholder="Describe your vision, scope, and what you've already started..." 
                className="min-h-[150px] text-base"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>
            
            <div className="space-y-4">
              <Label>Who do you need?</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {roles.map((role, i) => (
                  <Badge key={i} variant="secondary" className="px-3 py-1 gap-1">
                    {role}
                  </Badge>
                ))}
                <Badge 
                  variant="outline" 
                  className="px-3 py-1 border-dashed cursor-pointer hover:bg-muted"
                  onClick={() => setRoles([...roles, "New Role"])}
                >
                  + Add Role
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Estimated Duration (Weeks)</Label>
                <Input 
                  id="duration" 
                  type="number" 
                  value={duration} 
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-20" 
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 p-8 flex justify-between rounded-b-lg">
            <Button variant="ghost">Save Draft</Button>
            <Button 
              size="lg" 
              className="px-10 rounded-full shadow-lg shadow-primary/30"
              onClick={handleLaunch}
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Launch with AI Team Assembly"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
