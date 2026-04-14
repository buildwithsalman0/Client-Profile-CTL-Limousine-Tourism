// src/lib/sanity/api.ts
// Async fetch wrapper functions ONLY — the single source components import from.
import { sanityClient } from 'sanity:client';
import {
  heroSectionQuery,
  fleetCategoryPageQuery,
  fleetCategorySlugQuery,
  navFleetCategoriesQuery,
  footerServicesQuery,
} from './queries';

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

// ─── Fleet Types ──────────────────────────────────────────────────────────────

export interface PricingTier {
  title: string;
  amount: number;
}

export interface FleetVehicleData {
  _id: string;
  vehicleName: string;
  fleetCategory: string;
  passengerCapacity: string;
  image: SanityImageField;
  showPriceToggle: boolean;
  pricing: PricingTier[];
}

export interface RelatedCategory {
  _id: string;
  categoryName: string;
  slug: string;
  description: string;
  heroImage: SanityImageField | null;
}

export interface FleetCategoryPage {
  categoryName: string;
  slug: string;
  description: string;
  heroImage: SanityImageField | null;
  secondBanner: (SanityImageField & {
    title?: string;
    description?: string;
  }) | null;
  seo: {
    metaTitle?: string;
    metaDescription?: string;
  } | null;
  vehicles: (FleetVehicleData | null)[] | null;
  relatedCategories: (RelatedCategory | null)[] | null;
}

// ─── Fleet Fetch Functions ────────────────────────────────────────────────────

/** Fetch a single fleet category page by slug */
export async function getFleetCategoryPage(
  slug: string,
): Promise<FleetCategoryPage | null> {
  return await sanityClient.fetch(fleetCategoryPageQuery, { slug });
}

// ─── Nav Types ────────────────────────────────────────────────────────────────

export interface NavFleetCategory {
  _id: string;
  categoryName: string;
  slug: string;
  description: string;
}

/** Lightweight fetch for header nav — returns active categories ordered by sortOrder */
export async function getFleetCategoriesNav(): Promise<NavFleetCategory[]> {
  const result: (NavFleetCategory | null)[] = await sanityClient.fetch(
    navFleetCategoriesQuery,
  );
  return (result ?? []).filter((c): c is NavFleetCategory => c !== null && Boolean(c.slug));
}

/** Fetch all active fleet category slugs for static path generation */
export async function getAllFleetCategorySlugs(): Promise<string[]> {
  const slugs: (string | null)[] = await sanityClient.fetch(
    fleetCategorySlugQuery,
  );
  return slugs.filter((s): s is string => Boolean(s));
}

// ─── Footer Types ─────────────────────────────────────────────────────────────

export interface FooterService {
  _id: string;
  title: string;
  slug: string;
}

/** Fetch all active service pages for footer — ordered by sortOrder */
export async function getFooterServices(): Promise<FooterService[]> {
  const result: (FooterService | null)[] = await sanityClient.fetch(
    footerServicesQuery,
  );
  return (result ?? []).filter(
    (s): s is FooterService => s !== null && Boolean(s.slug),
  );
}
