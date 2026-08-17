'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
  useMapsLibrary
} from '@vis.gl/react-google-maps';
import { Loader2 } from 'lucide-react';
import type { City, NightlifeCategory, Venue } from '@/lib/types';
import { getCategoryById } from '@/lib/categories';

const DARK_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#263c3f' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#6b9a76' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#38414e' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#212a37' }] },
  { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#9ca5b3' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#746855' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#1f2835' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#f3d19c' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#2f3948' }] },
  { featureType: 'transit.station', elementType: 'labels.text.fill', stylers: [{ color: '#d59563' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#17263c' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#515c6d' }] },
  { featureType: 'water', elementType: 'labels.text.stroke', stylers: [{ color: '#17263c' }] }
];

export default function CityMap({ city, category }: { city: City; category: NightlifeCategory }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return (
      <div className="flex h-[560px] w-full items-center justify-center rounded-2xl border border-ink-700 bg-ink-900 text-center text-sm text-muted">
        <div className="max-w-sm p-8">
          <div className="font-display text-lg font-semibold text-white">Map key not configured</div>
          <p className="mt-2">
            Add <code className="rounded bg-ink-800 px-1.5 py-0.5 text-neon-amber">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to
            {' '}<code className="rounded bg-ink-800 px-1.5 py-0.5 text-neon-amber">.env.local</code> and restart the dev server.
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['places']}>
      <div className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-ink-700 shadow-card">
        <Map
          mapId="nightcrawler-dark"
          defaultCenter={{ lat: city.lat, lng: city.lng }}
          defaultZoom={13}
          styles={DARK_STYLE}
          gestureHandling="greedy"
          disableDefaultUI={false}
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl
          zoomControl
        />
        <NightlifeLayer city={city} category={category} />
      </div>
    </APIProvider>
  );
}

function NightlifeLayer({ city, category }: { city: City; category: NightlifeCategory }) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Venue | null>(null);

  const cat = useMemo(() => getCategoryById(category), [category]);

  useEffect(() => {
    if (!map || !placesLib) return;
    setLoading(true);
    setVenues([]);
    setSelected(null);

    const svc = new placesLib.PlacesService(map);
    const type = cat.placesTypes[0];

    svc.nearbySearch(
      {
        location: { lat: city.lat, lng: city.lng },
        radius: 3000,
        type,
        keyword: cat.placesKeyword
      },
      (results, status) => {
        setLoading(false);
        if (status !== placesLib.PlacesServiceStatus.OK || !results) return;
        const mapped: Venue[] = results
          .filter((p) => p.geometry?.location && p.name)
          .map((p) => ({
            id: p.place_id ?? crypto.randomUUID(),
            name: p.name ?? 'Unknown',
            vicinity: p.vicinity ?? '',
            rating: p.rating,
            userRatingsTotal: p.user_ratings_total,
            openNow: p.opening_hours?.open_now,
            priceLevel: p.price_level,
            lat: p.geometry!.location!.lat(),
            lng: p.geometry!.location!.lng(),
            types: p.types ?? []
          }));
        setVenues(mapped);
      }
    );
  }, [map, placesLib, city.lat, city.lng, cat]);

  return (
    <>
      {loading && (
        <div className="pointer-events-none absolute left-1/2 top-4 z-10 -translate-x-1/2 rounded-full bg-ink-900/90 px-4 py-2 text-xs text-neon-amber shadow-glow backdrop-blur-sm">
          <Loader2 className="mr-2 inline h-3.5 w-3.5 animate-spin" />
          Loading nightlife…
        </div>
      )}

      {venues.map((v) => (
        <AdvancedMarker
          key={v.id}
          position={{ lat: v.lat, lng: v.lng }}
          onClick={() => setSelected(v)}
        >
          <VenuePin openNow={v.openNow} />
        </AdvancedMarker>
      ))}

      {selected && (
        <InfoWindow
          position={{ lat: selected.lat, lng: selected.lng }}
          onCloseClick={() => setSelected(null)}
          pixelOffset={[0, -40]}
        >
          <VenueCard v={selected} />
        </InfoWindow>
      )}
    </>
  );
}

function VenuePin({ openNow }: { openNow?: boolean }) {
  const color = openNow === false ? '#e07a7a' : '#d59563';
  return (
    <div className="relative">
      <svg width="28" height="36" viewBox="0 0 28 36" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M14 0C6.3 0 0 6.3 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.3 21.7 0 14 0z"
          fill={color}
        />
        <circle cx="14" cy="14" r="5" fill="#0a0d14" />
      </svg>
      {openNow && (
        <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-neon-mint opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-ink-950 bg-neon-mint" />
        </span>
      )}
    </div>
  );
}

function VenueCard({ v }: { v: Venue }) {
  return (
    <div className="min-w-[220px] max-w-[260px] p-1 text-ink-950">
      <div className="font-display text-base font-bold leading-tight">{v.name}</div>
      {v.vicinity && <div className="mt-1 text-xs text-ink-800">{v.vicinity}</div>}
      <div className="mt-2 flex items-center gap-3 text-xs">
        {typeof v.rating === 'number' && (
          <div className="flex items-center gap-1 font-semibold text-ink-950">
            <span className="text-amber-500">★</span>
            {v.rating.toFixed(1)}
            <span className="font-normal text-ink-800">({v.userRatingsTotal ?? 0})</span>
          </div>
        )}
        {typeof v.openNow === 'boolean' && (
          <span className={v.openNow ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'}>
            {v.openNow ? 'Open now' : 'Closed'}
          </span>
        )}
      </div>
    </div>
  );
}
