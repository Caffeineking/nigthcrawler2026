import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { CITIES, getCityBySlug } from '@/lib/cities';
import CityView from '@/components/CityView';
import type { Metadata } from 'next';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return CITIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const city = getCityBySlug(params.slug);
  if (!city) return {};
  return {
    title: `${city.name}, ${city.state} · Nightlife tonight`,
    description: `${city.tagline}. Bars, clubs, late night eats, and live music in ${city.name} right now.`
  };
}

export default function CityPage({ params }: { params: Params }) {
  const city = getCityBySlug(params.slug);
  if (!city) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[38vh] min-h-[280px] w-full">
          {city.image ? (
            <Image
              src={city.image}
              alt={`${city.name} at night`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950" aria-hidden>
              <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(circle_at_30%_20%,rgba(213,149,99,0.55),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(139,109,216,0.4),transparent_60%)]" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/30" />
        </div>
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
            <Link
              href="/#cities"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neon-copper transition-colors hover:text-neon-amber"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All cities
            </Link>
            <div className="mt-3 flex items-center gap-3">
              <span className="rounded-full border border-neon-copper/40 bg-ink-900/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neon-copper backdrop-blur-sm">
                {city.state}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-ink-900/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-neon-mint opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon-mint" />
                </span>
                Live
              </span>
            </div>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {city.name}
            </h1>
            <p className="mt-2 max-w-2xl text-base text-white/80 sm:text-lg">{city.tagline}</p>
          </div>
        </div>
      </section>

      <CityView city={city} />
    </>
  );
}
