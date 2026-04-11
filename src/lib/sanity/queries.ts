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
