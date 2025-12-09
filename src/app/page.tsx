'use client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  const router = useRouter();

  // Green Theme Colors for the border
  const themeColor = 'border-[#17f54e]'; 
  const hoverColor = 'hover:bg-[#17f54e]';
  const buttonBorder = 'border-[#17f54e]';

  return (
    // MAIN CONTAINER: Full Screen Background
    <div 
      className="relative flex items-center justify-center h-screen bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/bkdk1.jpg')" }}
    >
      {/* OVERLAY: Slightly darker so the big text pops */}
      <div className="absolute inset-0 bg-black/40" />

      {/* CONTENT CARD: Transparent Glass */}
      <Card className={`relative z-10 w-full max-w-md p-10 shadow-2xl bg-black/20 backdrop-blur-sm border-y-4 ${themeColor} border-x-0`}>
        <CardContent className="p-0 text-center space-y-8">
          
          {/* WELCOME TEXT */}
          <div className="space-y-2">
            <h1 className="text-6xl font-black text-white tracking-tighter drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              WELCOME
            </h1>
            <p className="text-xl text-gray-200 font-medium tracking-widest uppercase drop-shadow-md">
              To The Hero Academy
            </p>
          </div>

          {/* GET STARTED BUTTON */}
          <div className="pt-4">
            <Button 
              onClick={() => router.push('/login')}
              className={`w-full h-16 text-2xl bg-black/80 text-white font-bold uppercase tracking-widest transition-all duration-300 border-2 ${buttonBorder} ${hoverColor} hover:text-black hover:scale-105 shadow-[0_0_15px_rgba(23,245,78,0.3)] hover:shadow-[0_0_30px_rgba(23,245,78,0.6)]`}
            >
              Get Started
            </Button>
          </div>

        </CardContent>
      </Card>
      
      {/* --- DUAL GLOWING EFFECTS --- */}
      
      {/* Green Glow (Deku) - Pulsing on the Left */}
      <div className="absolute z-0 top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#17f54e] rounded-full blur-[120px] opacity-20 animate-pulse" />

      {/* Orange Glow (Bakugo) - Pulsing on the Right (with delay) */}
      <div className="absolute z-0 top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#ff9100] rounded-full blur-[120px] opacity-20 animate-pulse delay-1000" />

    </div>
  );
}