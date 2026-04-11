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

### 1. Create the Image Helper

Create `src/lib/sanity.ts` to initialize the builder. **Note:** Use the named export `{ createImageUrlBuilder }` to avoid deprecation warnings.

```ts
// src/lib/sanity.ts
import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from 'sanity:client'
import type { SanityImageSource } from '@sanity/image-url'

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}
```

> Sanity's CDN automatically serves WebP to supported browsers and includes LQIP/blurhash metadata.

---

## Phase 6 — Enable Visual Editing (Optional, SSR Only)

Visual Editing requires server-side rendering. Configure an SSR adapter first:

```js
// astro.config.mjs
import vercel from '@astrojs/vercel'

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [
    sanity({ useCdn: true, studioBasePath: '/admin', stega: { studioUrl: '/admin' } }),
    react(),
  ],
})
```

### Step 1 — Add `VisualEditing` to Your Layout

```astro
---
// src/layouts/Layout.astro
import { VisualEditing } from '@sanity/astro/visual-editing'
const visualEditingEnabled = import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true'
---

<html lang="en">
  <body>
    <slot />
    <VisualEditing enabled={visualEditingEnabled} zIndex={1000} />
  </body>
</html>
```

### Step 2 — Add Presentation Tool to Studio Config

Follow the [Presentation tool docs](https://www.sanity.io/docs/presentation) to add it to `sanity.config.ts`.

### Step 3 — Create a `loadQuery` Helper

```ts
// src/load-query.ts
import type { QueryParams } from 'sanity'
import { sanityClient } from 'sanity:client'

const visualEditingEnabled = import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true'
const token = import.meta.env.SANITY_API_READ_TOKEN

export async function loadQuery<T>({ query, params }: { query: string; params?: QueryParams }) {
  if (visualEditingEnabled && !token) {
    throw new Error('SANITY_API_READ_TOKEN is required for Visual Editing.')
  }

  const perspective = visualEditingEnabled ? 'drafts' : 'published'

  const { result, resultSourceMap } = await sanityClient.fetch<T>(query, params ?? {}, {
    filterResponse: false,
    perspective,
    resultSourceMap: visualEditingEnabled ? 'withKeyArraySelector' : false,
    stega: visualEditingEnabled,
    ...(visualEditingEnabled ? { token } : {}),
    useCdn: !visualEditingEnabled,
  })

  return { data: result, sourceMap: resultSourceMap, perspective }
}
```

### Step 4 — Add Environment Variables

```env
# .env.local
PUBLIC_SANITY_VISUAL_EDITING_ENABLED="true"
SANITY_API_READ_TOKEN="<your-read-token>"
```

**Get your read token:** [sanity.io/manage](https://sanity.io/manage) → Your project → **API** → **+ Add API token** → Name: `SANITY_API_READ_TOKEN`, Permissions: **Viewer**.

### Step 5 — Use `loadQuery` in Pages

```astro
---
// src/pages/movies.astro
import { loadQuery } from '../load-query'
const { data: movies } = await loadQuery<Array<{ title: string }>>({
  query: `*[_type == 'movie']`,
})
---

{movies.map(m => <p>{m.title}</p>)}
```

---

## Summary Checklist

- [ ] Install `@sanity/astro` and configure in `astro.config.mjs`
- [ ] Add `@sanity/astro/module` type reference to `env.d.ts`
- [ ] Query data using `sanityClient` from `sanity:client`
- [ ] (Optional) Create `sanity.config.ts` and set `studioBasePath` to embed Studio
- [ ] (Optional) Add CORS origins in Sanity Manage
- [ ] Use `astro-portabletext` for Portable Text / rich text fields
- [ ] Use `@sanity/image-url` for optimized image URLs
- [ ] (Optional) Configure SSR adapter and add `VisualEditing` for live previews
- [ ] (Optional) Create `loadQuery` helper and generate a read API token for Stega/Visual Editing
