// src/lib/sanity/api.ts
// Async fetch wrapper functions ONLY — the single source components import from.
import { sanityClient } from 'sanity:client';
import { heroSectionQuery } from './queries';

// ─── TypeScript Interfaces ────────────────────────────────────────────────────

export interface SanityImageAsset {
  _id: string;
  url: string;
  metadata: {
    lqip?: string;
    dimensions: {
      width: number;
      height: number;
      aspectRatio: number;
    };
  };
}

export interface SanityImageField {
  asset: SanityImageAsset;
  alt: string;
  hotspot?: { x: number; y: number };
}

export interface HomePageHero {
  heroImage: SanityImageField;
}

// ─── Fetch Functions ──────────────────────────────────────────────────────────

/** Fetches the hero section data from the single homePage Sanity document */
export async function getHomePageHero(): Promise<HomePageHero | null> {
  return await sanityClient.fetch(heroSectionQuery);
}
