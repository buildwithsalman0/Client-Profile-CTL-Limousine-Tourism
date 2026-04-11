---
description: latest setup create and embed sanity in astro
---

# Sanity + Astro Integration Workflow

A step-by-step guide covering the best method to integrate Sanity CMS into an Astro project — from installation through Visual Editing.

---

## Overview

| Feature | Tool/Package |
|---|---|
| Sanity Client | `@sanity/astro`, `@sanity/client` |
| Embedded Studio | `sanity`, `@astrojs/react` |
| Rich Text Rendering | `astro-portabletext` |
| Image Handling | `@sanity/image-url` |
| Visual Editing | `VisualEditing` component + Stega |

---

## Phase 1 — Installation

### Option A: Automatic (Recommended)

```bash
pnpm astro add @sanity/astro @astrojs/react
```

> `@astrojs/react` is only needed if you plan to embed Sanity Studio in your project.

### Option B: Manual

```bash
pnpm add @astrojs/react @sanity/astro @sanity/client sanity \
  @types/react-dom @types/react-is @types/react \
  react-dom react-is react styled-components
```

### Add TypeScript Types

In `src/env.d.ts`, add the `@sanity/astro` module reference:

```ts
/// <reference types="astro/client" />
/// <reference types="@sanity/astro/module" />
```

> Restart your TS Server in your editor after updating this file.

---

## Phase 2 — Configure the Sanity Client

Edit `astro.config.mjs` to register the integration:

```js
// astro.config.mjs
import sanity from '@sanity/astro'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [
    sanity({
      projectId: '<YOUR-PROJECT-ID>',
      dataset: '<YOUR-DATASET-NAME>',
      useCdn: false, // Set to true for production SSR; false for static builds
    }),
  ],
})
```

### Query Data in `.astro` Files

```astro
---
// src/pages/blog/index.astro
import { sanityClient } from "sanity:client";

const posts = await sanityClient.fetch(
  `*[_type == "post" && defined(slug)] | order(publishedAt desc)`
);
---

<h1>Blog</h1>
<ul>
  {posts.map((post) => (
    <li>
      <a href={'/posts/' + post.slug.current}>{post.title}</a>
    </li>
  ))}
</ul>
```

---

## Phase 3 — Embed Sanity Studio

### 1. Create Studio Config

Create `sanity.config.ts` in your project root:

```ts
// sanity.config.ts
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

export default defineConfig({
  name: 'project-name',
  title: 'Project Name',
  projectId: '<YOUR-PROJECT-ID>',
  dataset: '<YOUR-DATASET-NAME>',
  plugins: [structureTool()],
  schema: {
    types: [
      /* your content types here */
    ],
  },
})
```

### 2. Update `astro.config.mjs`

Add `studioBasePath` and the React integration:

```js
import sanity from '@sanity/astro'
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

export default defineConfig({
  integrations: [
    sanity({
      projectId: '<YOUR-PROJECT-ID>',
      dataset: '<YOUR-DATASET-NAME>',
      useCdn: false,
      studioBasePath: '/admin', // Access studio at your.url/admin
    }),
    react(),
  ],
})
```

### 3. Configure CORS

In [sanity.io/manage](https://sanity.io/manage), go to your project → **API** tab → **CORS Origins** and add:
- `http://localhost:4321` (local dev)
- `https://your-production-domain.com`

> Only enable authenticated requests for domains you control.

---

## Phase 4 — Render Rich Text (Portable Text)

Sanity stores rich text as JSON (Portable Text). Use `astro-portabletext` to render it:

```astro
---
// src/components/PortableText.astro
import { PortableText as PortableTextInternal } from "astro-portabletext"
import CallToActionBox from "./CallToActionBox.astro"
import Code from "./Code.astro"
import SanityImage from "./SanityImage.astro"
import YouTube from "./YouTube.astro"
import InternalLink from "./InternalLink.astro"

const components = {
  type: {
    callToActionBox: CallToActionBox,
    code: Code,
    image: SanityImage,
    youtube: YouTube,
  },
  mark: {
    internalLink: InternalLink,
  },
}
---

<PortableTextInternal value={Astro.props.value} components={components} />
```

> Map any custom block/annotation types to your own Astro components.

---

## Phase 5 — Present Sanity Images

Use `@sanity/image-url` to generate optimized image URLs from Sanity's asset pipeline:

```bash
pnpm add @sanity/image-url
```

```astro
---
// src/components/SanityImage.astro
import imageUrlBuilder from '@sanity/image-url'
import { sanityClient } from 'sanity:client'

const builder = imageUrlBuilder(sanityClient)
const { value } = Astro.props

const src = builder.image(value).width(800).auto('format').url()
---

<img src={src} alt={value.alt ?? ''} />
```

> Sanity's CDN automatically serves WebP to supported browsers and includes LQIP/blurhash metadata.

---


## Summary Checklist

- [ ] Install `@sanity/astro` and configure in `astro.config.mjs`
- [ ] Add `@sanity/astro/module` type reference to `env.d.ts`
- [ ] Query data using `sanityClient` from `sanity:client`
- [ ] (Optional) Create `sanity.config.ts` and set `studioBasePath` to embed Studio
- [ ] (Optional) Add CORS origins in Sanity Manage
- [ ] Use `astro-portabletext` for Portable Text / rich text fields
- [ ] Use `@sanity/image-url` for optimized image URLs
