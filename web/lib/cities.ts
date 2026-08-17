import type { City } from './types';

// Party cities + majors. Ordered by nightlife reputation for the featured strip.
export const CITIES: City[] = [
  { slug: 'las-vegas',     name: 'Las Vegas',     state: 'NV', lat: 36.1699, lng: -115.1398, tagline: 'The city that literally never sleeps',        featured: true,
    image: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=1600&q=80' },
  { slug: 'miami',         name: 'Miami',         state: 'FL', lat: 25.7617, lng:  -80.1918, tagline: 'Rooftops, beach clubs, sunrise sets',         featured: true,
    image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=1600&q=80' },
  { slug: 'new-orleans',   name: 'New Orleans',   state: 'LA', lat: 29.9511, lng:  -90.0715, tagline: 'Bourbon Street to Frenchmen jazz',           featured: true,
    image: 'https://images.unsplash.com/photo-1571893544028-06b07af6dade?w=1600&q=80' },
  { slug: 'nashville',     name: 'Nashville',     state: 'TN', lat: 36.1627, lng:  -86.7816, tagline: 'Live music on every block of Broadway',       featured: true,
    image: 'https://images.unsplash.com/photo-1544361126-cf1a1e0e6a4c?w=1600&q=80' },
  { slug: 'austin',        name: 'Austin',        state: 'TX', lat: 30.2672, lng:  -97.7431, tagline: 'Sixth Street and Rainey warehouse bars',     featured: true,
    image: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=1600&q=80' },
  { slug: 'los-angeles',   name: 'Los Angeles',   state: 'CA', lat: 34.0522, lng: -118.2437, tagline: 'DTLA speakeasies to Hollywood clubs',         featured: true,
    image: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=1600&q=80' },
  { slug: 'new-york',      name: 'New York',      state: 'NY', lat: 40.7128, lng:  -74.0060, tagline: 'LES to Bushwick until sunrise',              featured: true,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1600&q=80' },
  { slug: 'chicago',       name: 'Chicago',       state: 'IL', lat: 41.8781, lng:  -87.6298, tagline: 'Wicker Park dives to River North lounges',   featured: true,
    image: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=1600&q=80' },
  { slug: 'atlanta',       name: 'Atlanta',       state: 'GA', lat: 33.7490, lng:  -84.3880, tagline: 'Buckhead clubs, Old Fourth Ward cocktails' },
  { slug: 'san-diego',     name: 'San Diego',     state: 'CA', lat: 32.7157, lng: -117.1611, tagline: 'Gaslamp Quarter to North Park breweries' },
  { slug: 'san-francisco', name: 'San Francisco', state: 'CA', lat: 37.7749, lng: -122.4194, tagline: 'Mission cocktail dens, SoMa clubs' },
  { slug: 'seattle',       name: 'Seattle',       state: 'WA', lat: 47.6062, lng: -122.3321, tagline: 'Capitol Hill nights, Belltown lounges' },
  { slug: 'portland',      name: 'Portland',      state: 'OR', lat: 45.5152, lng: -122.6784, tagline: 'Weird bars, better cocktails' },
  { slug: 'denver',        name: 'Denver',        state: 'CO', lat: 39.7392, lng: -104.9903, tagline: 'RiNo warehouses, LoDo late-night' },
  { slug: 'boston',        name: 'Boston',        state: 'MA', lat: 42.3601, lng:  -71.0589, tagline: 'Seaport rooftops, Fenway pours' },
  { slug: 'philadelphia',  name: 'Philadelphia',  state: 'PA', lat: 39.9526, lng:  -75.1652, tagline: 'Fishtown dives, Rittenhouse lounges' },
  { slug: 'washington-dc', name: 'Washington',    state: 'DC', lat: 38.9072, lng:  -77.0369, tagline: 'H Street to U Street until 3am' },
  { slug: 'dallas',        name: 'Dallas',        state: 'TX', lat: 32.7767, lng:  -96.7970, tagline: 'Deep Ellum shows, Uptown patios' },
  { slug: 'houston',       name: 'Houston',       state: 'TX', lat: 29.7604, lng:  -95.3698, tagline: 'Midtown nights, Washington Ave' },
  { slug: 'phoenix',       name: 'Phoenix',       state: 'AZ', lat: 33.4484, lng: -112.0740, tagline: 'Old Town Scottsdale, Roosevelt Row' },
  { slug: 'minneapolis',   name: 'Minneapolis',   state: 'MN', lat: 44.9778, lng:  -93.2650, tagline: 'North Loop cocktails, dive-bar warmth' },
  { slug: 'detroit',       name: 'Detroit',       state: 'MI', lat: 42.3314, lng:  -83.0458, tagline: 'Corktown revival, techno roots' },
  { slug: 'kansas-city',   name: 'Kansas City',   state: 'MO', lat: 39.0997, lng:  -94.5786, tagline: 'Power & Light, Westport late-night' },
  { slug: 'milwaukee',     name: 'Milwaukee',     state: 'WI', lat: 43.0389, lng:  -87.9065, tagline: 'Third Ward bars, Bay View gems' },
  { slug: 'raleigh',       name: 'Raleigh',       state: 'NC', lat: 35.7796, lng:  -78.6382, tagline: 'Warehouse District, Glenwood South' },
  { slug: 'charlotte',     name: 'Charlotte',     state: 'NC', lat: 35.2271, lng:  -80.8431, tagline: 'NoDa, Plaza Midwood, Uptown' },
  { slug: 'tampa',         name: 'Tampa',         state: 'FL', lat: 27.9506, lng:  -82.4572, tagline: 'Ybor City historic nightlife' },
  { slug: 'orlando',       name: 'Orlando',       state: 'FL', lat: 28.5383, lng:  -81.3792, tagline: 'Wall Street Plaza, Mills 50' }
];

export function getCityBySlug(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export function getFeaturedCities(): City[] {
  return CITIES.filter((c) => c.featured);
}
