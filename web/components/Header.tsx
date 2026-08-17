import Link from 'next/link';
import { Moon } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-700/40 bg-ink-950/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <Moon className="h-6 w-6 text-neon-amber moon-glow transition-transform group-hover:rotate-12" strokeWidth={1.5} />
          <div className="leading-tight">
            <div className="font-display text-lg font-bold tracking-tight text-white">Night Crawler</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-neon-copper/80">Nightlife, live</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted sm:flex">
          <Link href="/#cities" className="transition-colors hover:text-white">Cities</Link>
          <Link href="/#about" className="transition-colors hover:text-white">About</Link>
          <Link href="/#contact" className="transition-colors hover:text-white">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
