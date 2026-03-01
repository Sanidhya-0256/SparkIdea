import Link from 'next/link';
import { Sparkles, Shield, Zap, CheckCircle } from 'lucide-react';
import Logo from '@/components/Logo';
import Button from '@/components/Button';

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg text-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-purple-600/10 blur-[120px] -z-10" />

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-purple-400 transition-colors">
            Login
          </Link>
          <Link href="/signup">
            <Button className="py-2 px-5 h-auto text-sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
          <Sparkles className="text-purple-400 w-4 h-4" />
          <span>The world's first AI originality checker for builders</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Stop Building <span className="gradient-text">Duplicates</span>.<br />
          Start Building <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">Innovation</span>.
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Instantly verify if your hackathon idea has been done before.
          Our AI scans 50,000+ past projects from major hackathons worldwide.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Link href="/signup">
            <Button className="h-16 px-10 text-lg rounded-2xl group">
              Check Your Idea Now
              <Zap className="ml-2 w-5 h-5 group-hover:fill-current transition-all" />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="h-16 px-10 text-lg rounded-2xl">
              View Dashboard
            </Button>
          </Link>
        </div>

        {/* Features Preview */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 text-left animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <FeatureCard
            icon={<Shield className="text-blue-400" />}
            title="Privacy First"
            description="Your ideas are encrypted. We never train our AI on your submissions."
          />
          <FeatureCard
            icon={<Zap className="text-purple-400" />}
            title="Instant Results"
            description="Get a detailed novelty report in under 5 seconds with AI analysis."
          />
          <FeatureCard
            icon={<CheckCircle className="text-indigo-400" />}
            title="Global Database"
            description="Scans Devpost, GitHub, and private hackathon archives globally."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center text-gray-500 text-sm">
        <p>© 2026 Hackathon Idea Novelty Checker. Built for innovators.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="glass-card p-8 group hover:bg-white/[0.07] transition-all">
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}
