'use client';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Register failed');
        return;
      }

      router.push('/login');
    } catch (err) {
      console.error(err);
      setError('Failed to connect to server');
    }
  }

  // 💥 ORANGE THEME (Bakugo Style)
  const themeColor = 'border-[#ff9100]'; 
  const focusColor = 'focus-visible:ring-[#ff9100] focus-visible:border-[#ff9100]';
  const hoverColor = 'hover:bg-[#ff9100]';
  const textColor = 'hover:text-[#ff9100]';

  return (
    <div 
      className="relative flex items-center justify-center h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/bkdk1.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/30" />

      {/* CARD: Orange Border */}
      <Card className={`relative z-10 w-full max-w-sm p-8 shadow-none bg-transparent border-4 ${themeColor}`}>
        <CardContent className="p-0">
          <h1 className="text-3xl font-black mb-8 text-center text-white tracking-wider drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            CREATE ACCOUNT
          </h1>
          
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`h-12 bg-black/50 border-white/30 text-white placeholder:text-gray-300 backdrop-blur-sm ${focusColor}`}
              />
            </div>
            
            <div className="space-y-2">
              <Input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className={`h-12 bg-black/50 border-white/30 text-white placeholder:text-gray-300 backdrop-blur-sm ${focusColor}`}
              />
            </div>
            
            {/* PASSWORD WITH TOGGLE */}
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
            
            {/* BUTTON: Hovers to Orange */}
            <Button 
              className={`w-full h-12 bg-black hover:text-black text-white font-bold text-lg transition-all duration-300 border border-white/20 ${hoverColor}`} 
              type="submit"
            >
              REGISTER
            </Button>
          </form>

          <Button
            variant="link"
            className={`mt-6 w-full text-white font-semibold drop-shadow-md ${textColor}`}
            onClick={() => router.push('/login')}
          >
            Already have an account? Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}