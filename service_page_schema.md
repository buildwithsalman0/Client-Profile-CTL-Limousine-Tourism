# Service Page Schema Definition

This document outlines the fields defined in `src/sanity/schema/documents/servicePage.ts`.

| Field Name | Title / Label | Type | Description |
| :--- | :--- | :--- | :--- |
| **`title`** | Title (H1) | `string` | The main title of the service. |
| **`slug`** | Slug | `slug` | URL identifier generated from the title. |
| **`heroHeading`** | Hero Heading | `string` | Bold headline displayed in the hero banner. |
| **`heroSubheading`**| Hero Subheading | `string` | Supporting text beneath the hero heading. |
| **`content`** | Main Content | `blockContent`| Rich text area for the main service details. |
| **`faqs`** | FAQs | `array` | List of questions and answers. |
| **`heroImage`** | Hero Image | `image` | Main visual for the top of the page. |
| **`seo`** | SEO Meta | `seoMeta` | Meta titles, descriptions, and social tags. |
| **`relatedFleetCategories`** | Related Fleet Categories | `array` | Links to categories like "SUV" or "Sedan". |
| **`relatedVehicles`** | Related Vehicles | `array` | 1–3 recommended vehicles for this service. |
| **`relatedGeoPages`** | Related GEO Pages | `array` | 1–2 relevant area or location pages. |
| **`isActive`** | Active / Published| `boolean` | Toggle to show/hide the page. |
| **`sortOrder`** | Sort Order | `number` | Determines display priority (Lower = Higher). |

***

### 📝 Edit Instructions
If you wish to modify this schema, please specify:
1. **Field Name:** New or existing field key.
2. **Current Description:** The help text shown to editors.
3. **Change:** What should be updated?
