import Link from 'next/link';

export default function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2 group cursor-pointer animate-fade-in hover:scale-105 transition-transform">
            <div className="flex items-center group-hover:drop-shadow-[0_0_10px_var(--neon-green)] transition-all duration-300">
                <span className="font-bold text-xl tracking-tight text-[var(--neon-green)]">spark</span>
                <span className="font-bold text-xl tracking-tight text-[var(--neon-pink)] animate-blink">//</span>
                <span className="font-bold text-xl tracking-tight text-[var(--neon-cyan)]">Idea</span>
            </div>
        </Link>
    );
}
