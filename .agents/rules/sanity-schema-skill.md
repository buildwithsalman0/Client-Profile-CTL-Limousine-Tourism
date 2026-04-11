---
trigger: always_on
---

---
name: Sanity Studio Schema Structure Protocol
description: Strict guidelines and industry standards for structuring, organizing, and defining Sanity schemas.
---

# Sanity Studio: Industry Standard Schema Setup

This protocol dictates the **strict, industry-standard pattern** for structuring and writing Schema definitions within Sanity Studio.

## 📂 Strict Folder Structure
Do not dump all schemas into a single folder. Separate them into logical domains (`documents` for page-level items and `objects` for reusable blocks).

```text
sanity/
└── schemas/
    ├── index.ts           (Registers and exports all schemas)
    ├── documents/         (Standalone recognizable Sanity documents)
    │   ├── page.ts
    │   ├── product.ts
    │   └── homePageFeature.ts
    └── objects/           (Reusable structures nested inside documents)
        ├── seo.ts
        ├── callToAction.ts
        └── blockContent.ts
```

---

## 🏗️ Schema Definition Rules

When creating new schemas within the Sanity Studio, ALWAYS use the `defineType` and `defineField` helpers. This ensures perfect TypeScript support, validation tracking, and highly scalable data structures.

### Key Rules:
1. **Always use helper functions:** `defineType` and `defineField`. Do not use raw objects.
2. **Use Field Groups:** For larger schemas, organize fields logically using `groups` (e.g., `'Content'`, `'Media'`, `'SEO'`).
3. **Always Add Previews:** Customize the `preview` object so it looks professional in the Sanity Studio list views.
4. **Validation is Mandatory:** Essential fields must have basic `.validation(Rule => Rule.required())`.

---

## 📝 Document Example (`schemas/documents/homePageFeature.ts`):

```ts
import { defineField, defineType } from 'sanity';

export const homePageFeature = defineType({
  name: 'homePageFeature',
  title: 'Home Page Feature/Service',
  type: 'document',
  // 1. Grouping makes the editor UI much cleaner
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'media', title: 'Media' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().min(3).max(100),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      group: 'content',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon / Image',
      type: 'image',
      group: 'media',
      options: { hotspot: true }, // Important for responsive images
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'content',
    }),
  ],
  // 2. Customizing the studio preview
  preview: {
    select: {
      title: 'title',
      media: 'icon',
      order: 'order',
    },
    prepare({ title, media, order }) {
      return {
        title,
        subtitle: order ? `Order: ${order}` : 'No order set',
        media,
      };
    },
  },
});
```

---

## 🧩 The Schema Index (`schemas/index.ts`)
Always export an array containing all your schemas so they can be easily loaded into `sanity.config.ts`.

```ts
import { homePageFeature } from './documents/homePageFeature';
import { product } from './documents/product';
import { seo } from './objects/seo';

export const schemaTypes = [
  // Documents
  homePageFeature,
  product,
  // Objects
  seo,
];
```

---

## 🤖 AI ASSISTANT RULE REMINDER
Before building new schemas, the AI MUST ALWAYS adhere to the following strict process:

**STEP 1:** Ask the user: *"I will set up the industry-standard clean folder structure for Sanity schemas (`documents/`, `objects/`, `index.ts`) and use `defineType`/`defineField`. Is this schema architecture approved?"*
**STEP 2:** Once approved, STRICTLY obey the folder split and export structure.
**STEP 3:** Ensure all new documents contain `groups` for organization and a customized `preview` object.
