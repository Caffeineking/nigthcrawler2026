import CityCard from './CityCard';
import { CITIES, getFeaturedCities } from '@/lib/cities';

export default function CityGrid() {
  const featured = getFeaturedCities();
  const rest = CITIES.filter((c) => !c.featured);

  return (
    <section id="cities" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-neon-copper">
            Featured tonight
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The best nights in America
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {featured.map((city, i) => (
          <CityCard key={city.slug} city={city} priority={i < 4} index={i} />
        ))}
      </div>

      <div className="mt-16 mb-8">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-neon-copper">
          All cities
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
          Everywhere Night Crawler covers
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {rest.map((city, i) => (
          <CityCard key={city.slug} city={city} index={i} />
        ))}
      </div>
    </section>
  );
}
