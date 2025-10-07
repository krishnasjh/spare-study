'use client';
import { AuthPage } from "@/components/auth/auth-page";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SplashScreen } from "@/components/layout/splash-screen";


export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/home');
    }
  }, [user, loading, router]);
  
  if(loading || user) {
      return <SplashScreen />;
  }

  return <AuthPage />;
}
