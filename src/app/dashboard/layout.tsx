'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react'; 

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/login');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthenticated(false);
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  function handleLogout() {
    localStorage.removeItem('accessToken');
    router.push('/login');
  }

  if (isAuthenticated === false) return null;

  return (
    // MAIN CONTAINER: Full screen background
    <div 
      className="relative min-h-screen w-full bg-cover bg-center overflow-auto"
      style={{ backgroundImage: "url('/bkdk1.jpg')" }}
    >
      {/* OVERLAY: Darkens background for readability */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* --- LOGOUT BUTTON (Floating Top Right) --- */}
      <div className="absolute top-6 right-6 z-50">
        <Button 
          onClick={handleLogout}
          className="bg-black/80 backdrop-blur-sm border-2 border-[#ff9100] text-white hover:bg-[#ff9100] hover:text-black font-bold tracking-widest transition-all duration-300 shadow-lg"
        >
          <LogOut size={18} className="mr-2" />
          LOGOUT
        </Button>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="relative z-10 flex min-h-screen items-center justify-center p-8">
        {children}
      </main>

    </div>
  );
}