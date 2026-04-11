---
name: Sanity + Astro Industry Standard Structure Protocol
description: Strict guidelines and industry standards for setting up clean, highly scalable, and decoupled data fetching with Sanity and Astro.
---

# Sanity + Astro: Industry Standard Data Fetching

This protocol dictates the **strict, industry-standard pattern** for fetching data from Sanity in an Astro project. 

## 🚫 What NOT to Do
- **NO INLINE GROQ:** Never write GROQ queries directly inside `.astro` files or UI components.
- **NO DIRECT CLIENT USAGE:** Do not import `sanityClient` directly into `.astro` layout/pages to execute fetches.

## ✅ The "Clean Code" Setup
Always separate concerns. We split Sanity data fetching into three exact files to ensure any future code edits are extremely fast, centralized, and scalable.

### 📂 Strict Folder Structure
```text
src/
└── lib/
    └── sanity/
        ├── client.ts    (Client setup ONLY)
        ├── queries.ts   (GROQ string definitions ONLY)
        └── api.ts       (Async fetch wrapper functions ONLY)
```

---

## 📝 1. `client.ts` (The Setup)
Setup the connection and export the raw client. Keep this isolated.

```ts
// src/lib/sanity/client.ts
import { sanityClient } from "sanity:client"; // Using @sanity/astro integration

// Export the initialized client. Image builders can also be set up here.
export const client = sanityClient;
```

---

## 🔍 2. `queries.ts` (GROQ Only)
This file holds **all** GROQ queries as exported string constants. 

**Naming Convention Rules:** Use highly descriptive, specific names that accurately define the context, specifically for homepages and featured products.
- `featuredProductsQuery` (Good)
- `homePageServicesQuery` (Good)
- `heroSectionQuery` (Good)
- `getProducts` (Bad -> implies a function)
- `query` (Bad -> too vague)

```ts
// src/lib/sanity/queries.ts

// 1. Reusable Fragment for High-Performance Images (LQIP/Blur-up)
export const imageFragment = `
  asset->{
    _id,
    url,
    metadata {
      lqip, // Returns tiny Base64 string for blur-up placeholder
      dimensions { width, height }
    }
  }
`;

// 2. Fetch specific featured products for the homepage
export const featuredProductsQuery = `
  *[_type == "product" && isFeatured == true] | order(_createdAt desc)[0...4] {
    _id,
    title,
    "slug": slug.current,
    "image": image {
       ${imageFragment},
       alt
    },
    price
  }
`;

// 3. Fetch homepage specific services
export const homePageServicesQuery = `
  *[_type == "service" && showOnHomePage == true] | order(order asc) {
    _id,
    title,
    description,
    "icon": icon {
       ${imageFragment},
       alt
    }
  }
`;
```

---

## 🚀 3. `api.ts` (The Fetch Hub)
This is the **ONLY** file that Astro components and pages should import to get data. We build typed async functions utilizing the client and the query strings.

```ts
// src/lib/sanity/api.ts
import { client } from "./client";
import { featuredProductsQuery, homePageServicesQuery } from "./queries";

// Define exact TypeScript interfaces for your expected Sanity data
export interface FeaturedProduct {
  _id: string;
  title: string;
  slug: string;
  imageUrl: string;
  price: number;
}

export interface HomePageService {
  _id: string;
  title: string;
  description: string;
  iconUrl: string;
}

// 1. Fetch Featured Products Endpoint
export async function getFeaturedProducts(): Promise<FeaturedProduct[]> {
  return await client.fetch(featuredProductsQuery);
}

// 2. Fetch Home Page Services Endpoint
export async function getHomePageServices(): Promise<HomePageService[]> {
  return await client.fetch(homePageServicesQuery);
}
```

---

## 🎨 4. Usage in Astro Pages
Import ONLY the fetch wrappers from `api.ts`. Your `.astro` files remain perfectly clean, lightweight, and focused strictly on structure and rendering logic.

```astro
---
// src/pages/index.astro
import { getFeaturedProducts, getHomePageServices } from "../lib/sanity/api";

const featuredProducts = await getFeaturedProducts();
const services = await getHomePageServices();
---

<main>
  <!-- UI Code goes here... your file isn't cluttered heavily with GROQ strings! -->
  <section>
    <h2>Featured Products</h2>
    {featuredProducts.map((p) => (
      <a href={`/products/${p.slug}`}>{p.title}</a>
    ))}
  </section>
</main>
```

---

## 🤖 AI ASSISTANT RULE REMINDER
Before implementing any new Sanity connections/queries for the user, the AI MUST ALWAYS adhere to the following strict process:

**STEP 1:** Ask the user: *"I will set up the industry-standard clean code structure for Sanity (`client.ts` -> `queries.ts` -> `api.ts`). This ensures your future edits are extremely fast. Is this clear code setup approved?"*
**STEP 2:** Once approved, STRICTLY obey the three-file split system as outlined above. Ensure variables reflect standard home-page context (`homePageServicesQuery`, `featuredProductsQuery`).
