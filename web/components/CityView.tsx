'use client';

import { useState } from 'react';
import type { City, NightlifeCategory } from '@/lib/types';
import CityMap from './CityMap';
import FilterBar from './FilterBar';

export default function CityView({ city }: { city: City }) {
  const [category, setCategory] = useState<NightlifeCategory>('bars');

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <FilterBar value={category} onChange={setCategory} />
        <div className="ml-auto text-xs text-muted">
          Live nightlife within 3km of downtown
        </div>
      </div>
      <CityMap city={city} category={category} />
    </section>
  );
}
