"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { placeholderImages } from "@/lib/placeholder-images";
import { toast } from "@/hooks/use-toast";

function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider).catch((error) => {
    console.error("Google sign-in error", error);
    toast({
        title: "Google Sign-In Error",
        description: error.message,
        variant: "destructive",
    })
  });
}

export function AuthPage() {
  return (
    <div className="flex items-center justify-center h-screen p-4 bg-gradient-to-br from-primary via-accent to-blue-400">
      <Card className="w-full max-w-sm glassmorphism">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-white futuristic-font">
            Welcome to SpareSpark
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            className="w-full bg-white/90 text-black hover:bg-white text-base py-6"
            onClick={signInWithGoogle}
          >
            <Image
              src={placeholderImages['google-logo'].imageUrl}
              alt={placeholderImages['google-logo'].description}
              data-ai-hint={placeholderImages['google-logo'].imageHint}
              width={20}
              height={20}
              className="mr-2"
            />
            Continue with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
