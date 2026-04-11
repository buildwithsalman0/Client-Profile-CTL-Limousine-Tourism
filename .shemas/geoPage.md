# GEO Page Schema

| Field Name | Title | Type | Group | Description / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `title` | Title (H1) | `string` | Content | Main page heading.. |
| `slug` | Slug | `slug` | Content | URL path segment.. |
| `geoType` | GEO Type | `string` | Content | Radio selection (Abu Dhabi Area / Inter-Emirates).. |
| `heroHeading` | Hero Heading | `string` | Content | Text for the banner headline.. |
| `heroSubheading` | Hero Subheading | `string` | Content | Supporting banner text.. |
| `content` | Main Content | `blockContent` | Content | Rich text body with Portable Text.. |
| `keyPoints` | Key Points / Benefits | `array` | Content | Simple list of strings.. |
| `mapEmbedUrl` | Maps Embed URL | `url` | Content | Google Maps <iframe> src URL.. |
| `faqs` | FAQs | `array` | Content | List of Question/Answer pairs.. |
| `heroImage` | Hero Image | `image` | Media | Background banner image.. |
| `seo` | SEO Meta | `seoMeta` | SEO | SEO settings object.. |
| `relatedServices` | Related Services | `array` | Linking | Links to relevant service pages. |
| `relatedFleetCategories` | Related Fleet Categories | `array` | Linking | References to fleet categories. |
| `crossLinkedGeoPages` | Cross-Linked Pages | `array` | Linking | Up to 2 related location pages. |
| `isActive` | Active / Published | `boolean` | Settings | Page visibility toggle. |
| `sortOrder` | Sort Order | `number` | Settings | Display order in hubs. |
