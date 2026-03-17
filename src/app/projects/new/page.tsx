import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Rocket, ArrowLeft, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function NewProject() {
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
              <Input id="goal" placeholder="e.g. Build a mental health app for Gen Z" className="text-lg p-6" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="desc">Full Description</Label>
              <Textarea 
                id="desc" 
                placeholder="Describe your vision, scope, and what you've already started (if anything)..." 
                className="min-h-[150px] text-base"
              />
            </div>
            
            <div className="space-y-4">
              <Label>Who do you need?</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                <Badge variant="secondary" className="px-3 py-1 gap-1">
                  Designer <Plus className="h-3 w-3" />
                </Badge>
                <Badge variant="secondary" className="px-3 py-1 gap-1">
                  Coder <Plus className="h-3 w-3" />
                </Badge>
                <Badge variant="secondary" className="px-3 py-1 gap-1">
                  Marketer <Plus className="h-3 w-3" />
                </Badge>
                <Badge variant="outline" className="px-3 py-1 border-dashed cursor-pointer hover:bg-muted">
                  + Add Custom Role
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Estimated Duration</Label>
                <div className="flex items-center gap-2">
                  <Input id="duration" type="number" defaultValue="4" className="w-20" />
                  <span className="text-sm text-muted-foreground">Weeks</span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 p-8 flex justify-between rounded-b-lg">
            <Button variant="ghost">Save Draft</Button>
            <Button size="lg" className="px-10 rounded-full shadow-lg shadow-primary/30">
              Launch with AI Team Assembly
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}