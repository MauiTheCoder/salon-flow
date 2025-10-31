import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Scissors, Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard on home page load
    router.push('/Dashboard');
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 mx-auto bg-white/20 backdrop-blur-lg rounded-3xl flex items-center justify-center shadow-2xl animate-bounce">
            <Scissors className="w-12 h-12 text-white" />
          </div>
          <div className="absolute inset-0 w-24 h-24 mx-auto bg-white/10 rounded-3xl animate-ping"></div>
        </div>

        {/* Brand Name */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
          SalonFlow
        </h1>
        <p className="text-xl text-indigo-100 mb-8 font-medium">
          Beauty & Wellness Management
        </p>

        {/* Loading Spinner */}
        <div className="flex items-center justify-center gap-3 text-white/90">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-lg">Loading your workspace...</span>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center gap-2">
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse delay-75"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse delay-150"></div>
        </div>
      </div>
    </div>
  );
}
