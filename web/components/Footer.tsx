import Link from 'next/link';
import { Twitter, Instagram, Facebook, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-ink-700/40 bg-ink-950/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="font-display text-2xl font-bold tracking-tight text-white">Night Crawler</div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Discover bars, clubs, and late-night eats across America's best nightlife cities.
            Real venues, real hours, real vibe.
          </p>
        </div>

        <div id="about">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neon-copper">About</h3>
          <p className="text-sm leading-relaxed text-muted">
            Yelp is a review site. Google Maps is a navigation tool. Night Crawler is what you open
            at 10pm when the plan is falling apart and you need to find the next spot — fast.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neon-copper">Follow</h3>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Twitter"   className="text-muted transition-colors hover:text-white"><Twitter   className="h-5 w-5" /></Link>
            <Link href="#" aria-label="Instagram" className="text-muted transition-colors hover:text-white"><Instagram className="h-5 w-5" /></Link>
            <Link href="#" aria-label="Facebook"  className="text-muted transition-colors hover:text-white"><Facebook  className="h-5 w-5" /></Link>
            <Link href="https://github.com/Caffeineking/nigthcrawler2026" aria-label="GitHub" className="text-muted transition-colors hover:text-white"><Github className="h-5 w-5" /></Link>
          </div>
          <p className="mt-6 text-xs text-muted/70">© {new Date().getFullYear()} Night Crawler</p>
        </div>
      </div>
    </footer>
  );
}
