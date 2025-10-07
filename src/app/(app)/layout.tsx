'use client';
import { ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { BottomNav } from '@/components/layout/bottom-nav';
import { SplashScreen } from '@/components/layout/splash-screen';

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <SplashScreen />;
  }
  
  const noNavRoutes = /^\/messages\/.+/;
  const showNav = !noNavRoutes.test(pathname);

  return (
    <div className="flex flex-col h-screen">
      <main className={`flex-1 overflow-y-auto ${showNav ? 'pb-20' : ''}`}>
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}
