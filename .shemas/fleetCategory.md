# Fleet Category Schema

| Field Name | Title | Type | Group | Description / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `categoryName` | Category Name | `string` | Content | e.g. "Sedans", "SUVs". (2-80 chars). |
| `slug` | Slug | `slug` | Content | Generated from `categoryName`. |
| `description` | Description | `text` | Content | Intro and hub snippet. (Max 250 chars). |
| `heroImage` | Hero / Banner Image | `image` | Media | Main banner image for the category. Includes Alt Text. |
| `secondBanner` | Secondary Banner | `image` | Media | Image field with inner `title`, `description`, and `alt`. |
| `seo` | SEO Meta | `seoMeta` | SEO | Shared object for meta title, desc, and ogImage. |
| `featuredVehicles` | Featured Vehicles | `array` | Linking | References to `fleetVehicle` to highlight in this category. |
| `featuredCategory` | Related Categories | `array` | Linking | References to other `fleetCategory` documents for cross-linking. |
| `isActive` | Active / Published | `boolean` | Settings | Visibility toggle (defaults to true). |
| `sortOrder` | Sort Order | `number` | Settings | Controls display order on fleet hub (lower = first). |

## Image Content Structure (AI Generation Guide)

Use the following structure to define the requirements for each banner. This ensures consistency while allowing for different content per category.

### 1. Hero Image Structure
| Component | Description |
| :--- | :--- |
| **Primary Subject** | The specific vehicle type (e.g. "White Mercedes S-Class"). |
| **Environment** | Cinematic urban background (e.g., "Dubai Financial Center (DIFC) skyscrapers at night"). |
| **Style** | Hyperrealistic, Professional Automotive Photography, Editorial. |
| **Lighting** | Soft evening light, realistic car body reflections, global illumination. |
| **Technical** | 8K Res, Wide Angle (35mm), 16:9 Aspect Ratio. |

### 2. Secondary Banner Structure
| Component | Description |
| :--- | :--- |
| **Primary Subject** | Service/Lifestyle focus (e.g. "Chauffeur in uniform opening a black luxury car door"). |
| **Environment** | Luxury hotel portico or private driveway with subtle bokeh. |
| **Style** | Product Photography, Sophisticated, High-Contrast. |
| **Lighting** | Volumetric lighting, warm hotel lobby glow in the background. |
| **Technical** | 8K Res, Detail Shot (85mm lens), 16:9 Aspect Ratio. |

---

### AI Prompt Template
> When generating images, use: `[Subject] in [Environment], [Style], [Lighting], [Technical Parameters] --ar 16:9 --style raw --v 6.0`
