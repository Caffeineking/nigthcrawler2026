export type NightlifeCategory = 'bars' | 'clubs' | 'late-eats' | 'live-music';

export interface City {
  slug: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  image?: string;
  tagline: string;
  featured?: boolean;
}

export interface Venue {
  id: string;
  name: string;
  vicinity: string;
  rating?: number;
  userRatingsTotal?: number;
  openNow?: boolean;
  priceLevel?: number;
  lat: number;
  lng: number;
  types: string[];
}
