// src/lib/sanity/api.ts
// Async fetch wrapper functions ONLY — the single source components import from.
import { sanityClient } from 'sanity:client';
import {
  heroSectionQuery,
  fleetCategoryPageQuery,
  fleetCategorySlugQuery,
  navFleetCategoriesQuery,
  footerServicesQuery,
  servicePageQuery,
  servicePageSlugQuery,
  allServicesQuery,
  fleetOverviewQuery,
  featuredFleetQuery,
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

// ─── Fleet Overview Types + Fetch ────────────────────────────────────────────────

export interface FleetOverviewCategory {
  _id: string;
  categoryName: string;
  slug: string;
  description: string;
  heroImage: SanityImageField | null;
  vehicles: (FleetVehicleData | null)[];
}

/** Fetch all active categories with their vehicles for the /fleet overview page */
export async function getAllFleetCategories(): Promise<FleetOverviewCategory[]> {
  const result: (FleetOverviewCategory | null)[] = await sanityClient.fetch(fleetOverviewQuery);
  return (result ?? []).filter(
    (c): c is FleetOverviewCategory => c !== null && Boolean(c.slug)
  );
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
// ─── Service Types ────────────────────────────────────────────────────────────

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  title: string;
  slug: string;
  heroHeading?: string;
  heroSubheading?: string;
  heroImage: SanityImageField | null;
  content: any; // Type as needed for PortableText
  faqs?: FAQItem[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  relatedFleetCategories?: RelatedCategory[];
  relatedVehicles?: FleetVehicleData[];
}

export interface ServiceListingData {
  _id: string;
  title: string;
  slug: string;
  heroHeading?: string;
  heroSubheading?: string;
  heroImage: SanityImageField | null;
}

// ─── Service Fetch Functions ──────────────────────────────────────────────────

/** Fetch a single service page by slug */
export async function getServicePage(slug: string): Promise<ServicePageData | null> {
  return await sanityClient.fetch(servicePageQuery, { slug });
}

/** Fetch all active service slugs */
export async function getAllServiceSlugs(): Promise<string[]> {
  const slugs: (string | null)[] = await sanityClient.fetch(servicePageSlugQuery);
  return slugs.filter((s): s is string => Boolean(s));
}

/** Fetch all services for the listing page */
export async function getAllServices(): Promise<ServiceListingData[]> {
  const result: (ServiceListingData | null)[] = await sanityClient.fetch(allServicesQuery);
  return (result ?? []).filter((s): s is ServiceListingData => s !== null && Boolean(s.slug));
}

// ─── Home Page Featured Fleet ─────────────────────────────────────────────────

/** Fetch up to 6 featured vehicles for the homepage */
export async function getFeaturedFleet(): Promise<FleetVehicleData[]> {
  const result: (FleetVehicleData | null)[] = await sanityClient.fetch(featuredFleetQuery);
  return (result ?? []).filter((v): v is FleetVehicleData => v !== null);
}

