import Link from 'next/link';
import { Gamepad2, Skull, Trophy, Zap } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Home() {
  return (
    <div className="min-h-screen text-white flex flex-col items-center">
      {/* Navigation */}
      <nav className="w-full max-w-6xl mx-auto px-6 py-8 flex items-center justify-between z-10 border-b-4 border-neon-green bg-black/60 relative">
        <Logo />
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center mx-4 gap-2 bg-black border-2 border-[var(--neon-yellow)] px-4 py-2 text-[var(--neon-yellow)] animate-pulse">
            <span className="text-sm">CREDITS:</span>
            <span className="text-xl">99</span>
          </div>
          <Link href="/login" className="text-neon-cyan hover:text-neon-pink uppercase hover:underline transition-colors text-xs lg:text-sm">
            LOGIN
          </Link>
          <Link href="/signup">
            <button className="btn-retro-pink text-xs lg:text-sm px-4 py-2">
              START GAME
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 pt-16 pb-32 flex flex-col items-center text-center">
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight retro-title mt-8 animate-fade-in">
          sparkIdea
        </h1>
        
        <p className="text-neon-cyan text-lg md:text-2xl mb-12 animate-fade-in uppercase max-w-3xl border-2 border-neon-cyan p-4 bg-black/80" style={{ animationDelay: '0.2s' }}>
          &gt; INSERT YOUR CONCEPT TO BEGIN_ <span className="animate-blink block inline-block w-4 h-6 bg-neon-cyan align-middle ml-2"></span>
        </p>

        {/* Arcade Cabinet Display */}
        <div className="relative mb-16 animate-fade-in mx-auto w-full max-w-lg" style={{ animationDelay: '0.3s' }}>
          <img src="/arcade_cabinet.png" alt="Arcade Cabinet" className="w-full h-auto drop-shadow-[0_0_20px_var(--neon-pink)] animate-pulse" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in w-full" style={{ animationDelay: '0.4s' }}>
          <Link href="/check" className="w-full sm:w-auto">
            <button className="btn-retro-green w-full text-lg">
              <Gamepad2 className="mr-2" />
              PLAY NOW
            </button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <button className="btn-retro-pink w-full text-lg">
              <Trophy className="mr-2" />
              LEADERBOARD / DASHBOARD
            </button>
          </Link>
        </div>

        {/* How to Play - NES Manual Style */}
        <div className="mt-32 w-full animate-fade-in bg-[#f4ebd0] border-8 border-black text-black p-8 md:p-12 relative shadow-[10px_10px_0_var(--neon-green)]" style={{ animationDelay: '0.5s', fontFamily: 'Courier New, monospace' }}>
          {/* Decorative Corner lines */}
          <div className="absolute top-2 left-2 w-full h-full border-2 border-black/20 pointer-events-none -translate-x-4 -translate-y-4" />
          
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 uppercase" style={{ fontFamily: 'var(--font-press-start)' }}>
            HOW TO PLAY
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <ManualRule 
              step="1" 
              title="ENTER IDEA"
              desc="Drop your concept into the terminal. Provide details to maximize scoring potential. Your target is originality!"
              icon={<Gamepad2 className="w-12 h-12 mb-4" />}
            />
            <ManualRule 
              step="2" 
              title="AI ANALYSIS"
              desc="Our veteran boss AI will scan 50,000+ past projects. It will calculate stats like WOW FACTOR and FEASIBILITY."
              icon={<Zap className="w-12 h-12 mb-4" />}
            />
            <ManualRule 
              step="3" 
              title="GET RANKED"
              desc="Will you achieve the S-Tier 'LEGENDARY QUEST' rank, or get a 'GAME OVER' duplicate? Check your verdict."
              icon={<Skull className="w-12 h-12 mb-4" />}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-black border-t-8 border-[var(--neon-pink)] py-12 text-center relative z-10 shadow-[0_-10px_20px_rgba(255,0,110,0.3)]">
        <h2 className="text-4xl md:text-6xl text-[var(--neon-pink)] mb-6 retro-title">GAME OVER</h2>
        <p className="text-[var(--neon-cyan)] text-xs uppercase tracking-[0.2em]">INSERT COIN TO CONTINUE OR BUILT FOR INNOVATORS 2026 ©</p>
      </footer>
    </div>
  );
}

function ManualRule({ step, title, desc, icon }: { step: string, title: string, desc: string, icon: any }) {
  return (
    <div className="flex flex-col items-center text-center">
      {icon}
      <div className="text-2xl font-black mb-4 flex items-center gap-2">
        <span className="inline-block bg-black text-white rounded-full w-8 h-8 flex items-center justify-center text-lg">{step}</span>
        {title}
      </div>
      <p className="text-lg leading-relaxed font-bold border-t-2 border-black pt-4">
        {desc}
      </p>
    </div>
  );
}
