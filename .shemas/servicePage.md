# Service Page Schema

| Field Name | Title | Type | Group | Description / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `title` | Title (H1) | `string` | Content | Main page heading.. |
| `slug` | Slug | `slug` | Content | URL path segment.. |
| `heroHeading` | Hero Heading | `string` | Content | Text for the banner headline.. |
| `heroSubheading` | Hero Subheading | `string` | Content | Supporting banner text.. |
| `content` | Main Content | `blockContent` | Content | Rich text body with Portable Text.. |
| `faqs` | FAQs | `array` | Content | List of Question/Answer pairs.. |
| `heroImage` | Hero Image | `image` | Media | Background banner image.. |
| `seo` | SEO Meta | `seoMeta` | SEO | SEO settings object.. |
| `relatedFleetCategories` | Related Fleet Categories | `array` | Linking | References to fleet categories. |
| `relatedVehicles` | Related Vehicles | `array` | Linking | Up to 3 recommended vehicles. |
| `relatedGeoPages` | Related GEO Pages | `array` | Linking | Up to 2 relevant location pages. |
| `isActive` | Active / Published | `boolean` | Settings | Page visibility toggle. |
| `sortOrder` | Sort Order | `number` | Settings | Display order in hubs. |
