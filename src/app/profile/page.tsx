
"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Github, Globe, Plus, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { aiVerifyProof } from "@/ai/flows/ai-verify-proof-flow";
import { toast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const [isVerifying, setIsVerifying] = useState(false);
  const [proofUrl, setProofUrl] = useState("");
  const [proofDesc, setProofDesc] = useState("");
  
  const [verifiedWork, setVerifiedWork] = useState([
    { id: '1', type: 'code', url: 'github.com/jason/ecotrack', description: 'Backend for EcoTrack', aiVerified: true },
    { id: '2', type: 'image', url: 'unsplash.com/photos/123', description: 'Nature Photography Set', aiVerified: false }
  ]);

  const handleVerify = async () => {
    if (!proofUrl || !proofDesc) return;
    setIsVerifying(true);
    try {
      const result = await aiVerifyProof({
        proofUrl,
        description: proofDesc,
        claimedSkills: ["React", "Photography"]
      });
      
      if (result.isVerified) {
        setVerifiedWork(prev => [...prev, {
          id: Date.now().toString(),
          type: proofUrl.includes('github') ? 'code' : 'image',
          url: proofUrl,
          description: proofDesc,
          aiVerified: true
        }]);
        toast({ title: "Proof Verified!", description: result.verificationNote });
      } else {
        toast({ variant: "destructive", title: "Verification Failed", description: result.verificationNote });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Verification service currently unavailable." });
    } finally {
      setIsVerifying(false);
      setProofUrl("");
      setProofDesc("");
    }
  };

  return (
    <div className="container py-12 max-w-4xl px-4">
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="text-4xl font-bold mb-2">My Verified Portfolio</h1>
          <p className="text-muted-foreground">Showcase your real proof of work and connect your professional accounts.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Connections</CardTitle>
                <CardDescription>Link your accounts for verification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Github className="h-5 w-5" /> Connect GitHub
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Globe className="h-5 w-5" /> Connect Portfolio
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge>React</Badge>
                  <Badge>TypeScript</Badge>
                  <Badge>Next.js</Badge>
                  <Badge variant="outline">Photography</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2 space-y-6">
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" /> Add Real Proof
                </CardTitle>
                <CardDescription>Submit a link to your work for AI verification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Link URL</Label>
                  <Input 
                    placeholder="https://github.com/..." 
                    value={proofUrl}
                    onChange={(e) => setProofUrl(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Describe the Work</Label>
                  <Input 
                    placeholder="What did you build/capture?" 
                    value={proofDesc}
                    onChange={(e) => setProofDesc(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handleVerify} 
                  disabled={isVerifying || !proofUrl}
                  className="w-full"
                >
                  {isVerifying ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Verify and Add to Proof"}
                </Button>
              </CardFooter>
            </Card>

            <div className="space-y-4">
              <h2 className="text-xl font-bold">Verified Proofs</h2>
              {verifiedWork.map((work) => (
                <Card key={work.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-muted rounded">
                        {work.type === 'code' ? <Github className="h-5 w-5" /> : <Globe className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-medium">{work.description}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">{work.url}</p>
                      </div>
                    </div>
                    <div>
                      {work.aiVerified ? (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none gap-1">
                          <CheckCircle2 className="h-3 w-3" /> AI Verified
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="gap-1">
                          <AlertCircle className="h-3 w-3" /> Pending Review
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
