// src/lib/sanity/queries.ts
// GROQ string definitions ONLY — no client or fetch logic here.

/** Reusable image fragment: expands asset ref with LQIP + dimensions for blur-up */
export const imageFragment = `
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions { width, height, aspectRatio }
    }
  }
`;

/** Fetch the single homePage document's hero image */
export const heroSectionQuery = `
  *[_type == "homePage"][0] {
    "heroImage": heroImage {
      ${imageFragment},
      alt,
      hotspot
    }
  }
`;

// ─── Fleet Category Page ──────────────────────────────────────────────────────

/**
 * Fetch a single fleet category page by slug, including:
 * - Hero image, secondary banner
 * - All available featured vehicles (with pricing)
 * - Related categories for cross-linking
 */
export const fleetCategoryPageQuery = `
  *[_type == "fleetCategory" && slug.current == $slug && isActive == true][0] {
    categoryName,
    "slug": slug.current,
    description,
    "heroImage": heroImage {
      ${imageFragment},
      alt,
      hotspot
    },
    "secondBanner": secondBanner {
      ${imageFragment},
      alt,
      title,
      description
    },
    seo {
      metaTitle,
      metaDescription
    },
    "vehicles": *[
      _type == "fleetVehicle" &&
      fleetCategory._ref == ^._id &&
      isAvailable == true
    ] | order(sortOrder asc) {
      _id,
      vehicleName,
      "fleetCategory": fleetCategory->categoryName,
      passengerCapacity,
      "image": mainImage {
        ${imageFragment},
        alt,
        hotspot
      },
      showPriceToggle,
      "pricing": pricing[] {
        "title": label,
        "amount": price
      }
    },
    "relatedCategories": featuredCategory[defined(@->)][]->[isActive == true] {
      _id,
      categoryName,
      "slug": slug.current,
      description,
      "heroImage": heroImage {
        ${imageFragment},
        alt
      }
    }
  }
`;

/** Fetch all active fleet category slugs — used for static path generation */
export const fleetCategorySlugQuery = `
  *[_type == "fleetCategory" && isActive == true].slug.current
`;

/** Lightweight fleet category list for the header navigation dropdown */
export const navFleetCategoriesQuery = `
  *[_type == "fleetCategory" && isActive == true] | order(sortOrder asc) {
    _id,
    categoryName,
    "slug": slug.current,
    description
  }
`;

// ─── Footer ───────────────────────────────────────────────────────────────────

/** Fetch all active service pages for the footer services column */
export const footerServicesQuery = `
  *[_type == "servicePage" && isActive == true] | order(sortOrder asc) {
    _id,
    title,
    "slug": slug.current
  }
`;
