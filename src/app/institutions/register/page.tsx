"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { School, ShieldCheck, Loader2, ArrowLeft, Upload } from "lucide-react";
import { aiVerifyInstitution } from "@/ai/flows/ai-verify-institution-flow";
import { toast } from "@/hooks/use-toast";
import Link from 'next/link';
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';

export default function InstitutionRegister() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [regId, setRegId] = useState("");
  const [docUrl, setDocUrl] = useState("");
  const [type, setType] = useState<"university" | "college" | "school" | "company">("university");
  const { firestore } = useFirestore();
  const { user } = useUser();
  const router = useRouter();

  const handleRegister = async () => {
    if (!name || !regId || !docUrl || !user || !firestore) {
      toast({ variant: "destructive", title: "Error", description: "Please ensure you are signed in and all fields are filled." });
      return;
    }

    setLoading(true);
    try {
      const result = await aiVerifyInstitution({
        officialName: name,
        registrationId: regId,
        documentUrl: docUrl
      });

      if (result.isVerified) {
        // Create Institution Doc
        const instRef = await addDoc(collection(firestore, 'institutions'), {
          name,
          type,
          regId,
          isVerified: true,
          contactEmail: user.email,
          members: [user.uid],
          createdAt: serverTimestamp()
        });

        // Link User to Institution
        await updateDoc(doc(firestore, 'users', user.uid), {
          orgId: instRef.id,
          userType: 'institution'
        });

        toast({ title: "Institution Verified", description: result.verificationNote });
        router.push('/dashboard');
      } else {
        toast({ 
          variant: "destructive", 
          title: "Verification Denied", 
          description: result.verificationNote || "The documents provided do not meet government standards." 
        });
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Verification service failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-8">
        <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        
        <Card className="border-2 shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center">
              <School className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight">Institutional Onboarding</CardTitle>
            <CardDescription className="text-lg">
              Verify your University, College, or School for official platform access.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Legal Name of Institution</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Stanford University" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label>Institution Type</Label>
                <Select value={type} onValueChange={(val: any) => setType(val)}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="university">University</SelectItem>
                    <SelectItem value="college">College</SelectItem>
                    <SelectItem value="school">School</SelectItem>
                    <SelectItem value="company">Company / Accelerator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="regId">Government Registration ID / License</Label>
                <Input 
                  id="regId" 
                  placeholder="Official ID Number" 
                  value={regId}
                  onChange={(e) => setRegId(e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="docUrl">Upload Registration Document (URL)</Label>
                <div className="relative">
                  <Input 
                    id="docUrl" 
                    placeholder="Link to PDF/Image of official certificate" 
                    value={docUrl}
                    onChange={(e) => setDocUrl(e.target.value)}
                    className="h-12 pl-10"
                  />
                  <Upload className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                By submitting, you consent to our AI analyzing your documents against government databases. Verification typically takes 3-5 seconds.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/25 rounded-full"
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="h-5 w-5 animate-spin mr-2" /> Auditing Credentials...</>
              ) : (
                "Verify Institutional Standing"
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}