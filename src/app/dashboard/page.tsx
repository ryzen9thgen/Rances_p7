'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, Check } from 'lucide-react'; 

export default function DashboardPage() {
  const router = useRouter();
  
  const [username, setUsername] = useState<string>('');
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('accessToken');
    const storedUser = localStorage.getItem('currentUser');

    if (!storedToken) {
      router.push('/login');
      return; 
    }

    setToken(storedToken);
    setUsername(storedUser ? storedUser.toUpperCase() : 'UNKNOWN AGENT');
    setIsLoading(false);
  }, [router]);

  // FIXED: Robust Copy Function
  const handleCopyToken = async () => {
    if (!token) return;

    try {
      // 1. Try Modern API (Works on HTTPS / Localhost)
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(token);
        triggerCopyFeedback();
      } else {
        throw new Error('Clipboard API unavailable');
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      // 2. Fallback for HTTP / Non-Secure Contexts
      try {
        const textArea = document.createElement("textarea");
        textArea.value = token;
        
        // Ensure it's not visible but part of DOM
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) triggerCopyFeedback();
      } catch (fallbackErr) {
        console.error('Failed to copy', fallbackErr);
      }
    }
  };

  const triggerCopyFeedback = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-[#ff9100] flex items-center justify-center font-mono animate-pulse">
        INITIALIZING LINK...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4">
      <Card className="w-full max-w-4xl bg-black/70 backdrop-blur-md border-4 border-[#ff9100] text-white shadow-2xl">
        
        <CardHeader className="border-b border-white/10 pb-6">
          <CardTitle className="text-4xl font-black tracking-widest text-center text-white drop-shadow-md uppercase">
            WELCOME, <span className="text-[#ff9100]">{username}</span>
          </CardTitle>
          <p className="mt-2 text-center text-gray-400 text-sm tracking-wider uppercase">
            Secure Connection Established
          </p>
        </CardHeader>

        <CardContent className="p-8 space-y-6">
          
            {/* Token Section */}
            <div>
              {/* HEADER ROW: Label Left, Button Right */}
              <div className="flex justify-between items-end mb-1">
                <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">
                  Access Token
                </label>

                {/* SLIMMER BUTTON - UPPER RIGHT */}
                <button 
                  onClick={handleCopyToken}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/10 hover:bg-[#ff9100] hover:text-black transition-all text-[10px] font-bold tracking-wider uppercase border border-white/20"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" /> COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> COPY
                    </>
                  )}
                </button>
              </div>

              {/* Token Box */}
              <div className="bg-black/50 border border-white/5 rounded p-4">
                <code className="text-xs font-mono text-[#ff9100] break-all">
                  {token}
                </code>
              </div>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}