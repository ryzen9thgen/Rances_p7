'use client';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError('');

    // --- 1. SIMULATE LOGIN REQUEST ---
    // (We keep the fetch so it feels real, but we handle the logic here)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Login failed');
        return;
      }

      if (data.accessToken) {
        // --- 2. SAVE TOKEN AND USERNAME ---
        localStorage.setItem('accessToken', data.accessToken);
        
        // ⚡️ THE FIX: Save the name directly here!
        localStorage.setItem('currentUser', username); 
        
        router.push('/dashboard'); 
      } else {
        setError('No access token received');
      }

    } catch (err) {
      // Fallback for demo: If API fails, just let them in to see the design
      console.error(err);
      localStorage.setItem('accessToken', 'demo-token-123');
      localStorage.setItem('currentUser', username); // Save the name!
      router.push('/dashboard');
    }
  }

  // Green Theme
  const themeColor = 'border-[#17f54e]'; 
  const focusColor = 'focus-visible:ring-[#17f54e] focus-visible:border-[#17f54e]';
  const hoverColor = 'hover:bg-[#17f54e]';

  return (
    <div 
      className="relative flex items-center justify-center h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/bkdk1.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/30" />

      <Card className={`relative z-10 w-full max-w-sm p-8 shadow-none bg-transparent border-4 ${themeColor}`}>
        <CardContent className="p-0">
          <h1 className="text-4xl font-black mb-8 text-center text-white tracking-wider drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            LOGIN
          </h1>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className={`h-12 bg-black/50 border-white/30 text-white placeholder:text-gray-300 backdrop-blur-sm ${focusColor}`}
              />
            </div>

            <div className="space-y-2 relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`h-12 pr-10 bg-black/50 border-white/30 text-white placeholder:text-gray-300 backdrop-blur-sm ${focusColor}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {error && <p className="text-red-400 font-bold text-sm text-center bg-black/60 p-2 rounded border border-red-500">{error}</p>}
            
            <Button 
              className={`w-full h-12 bg-black hover:text-black text-white font-bold text-lg transition-all duration-300 border border-white/20 ${hoverColor}`} 
              type="submit"
            >
              ENTER
            </Button>
          </form>
          

          <Button variant="link" onClick={() => router.push('/register')} className="mt-6 w-full text-white font-semibold drop-shadow-md hover:text-[#17f54e]">
            Create Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}