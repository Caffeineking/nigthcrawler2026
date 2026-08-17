import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-copper/30 bg-ink-900/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-neon-copper animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-neon-mint opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-mint" />
            </span>
            Live tonight
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl animate-fade-up">
            Nightlife,
            <span className="ml-3 bg-gradient-to-r from-neon-amber via-neon-copper to-neon-violet bg-clip-text text-transparent">
              live.
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl animate-fade-up">
            The bars that are packed, the kitchens still open, the spots your friends haven't heard of yet.
            Pick a city — see it live.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up">
            <Link
              href="#cities"
              className="group inline-flex items-center gap-2 rounded-full bg-neon-copper px-6 py-3 text-sm font-semibold text-ink-950 shadow-glow transition-all hover:bg-neon-amber hover:scale-105"
            >
              Explore cities
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#about"
              className="rounded-full border border-ink-700 bg-ink-900/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-neon-copper/50 hover:text-neon-amber"
            >
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
