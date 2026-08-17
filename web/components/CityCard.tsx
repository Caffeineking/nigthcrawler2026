import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { City } from '@/lib/types';

export default function CityCard({
  city,
  priority = false,
  index = 0
}: {
  city: City;
  priority?: boolean;
  index?: number;
}) {
  return (
    <Link
      href={`/city/${city.slug}`}
      className="nc-card group block h-full animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
      aria-label={`Explore nightlife in ${city.name}, ${city.state}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {city.image ? (
          <Image
            src={city.image}
            alt={`${city.name} skyline at night`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            priority={priority}
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950"
            aria-hidden
          >
            <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_30%_20%,rgba(213,149,99,0.45),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(139,109,216,0.35),transparent_55%)]" />
            <div className="absolute inset-0 flex items-center justify-center font-display text-6xl font-black tracking-tight text-white/5">
              {city.name.slice(0, 1)}
            </div>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" />

        {/* Content overlay */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neon-copper/90">
              {city.state}
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white">
              {city.name}
            </h3>
            <p className="mt-1 text-xs text-white/70">{city.tagline}</p>
          </div>
          <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-white/60 transition-all group-hover:text-neon-amber group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        {/* Live pulse dot */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-ink-950/70 px-2.5 py-1 backdrop-blur-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-neon-mint opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon-mint" />
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-white/80">Live</span>
        </div>
      </div>
    </Link>
  );
}
