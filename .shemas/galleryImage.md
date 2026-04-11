# Gallery Image Schema

| Field Name | Title | Type | Group | Description / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `title` | Title / Caption | `string` | Content | Visible caption and alt text.. |
| `image` | Image | `image` | Content | The photo itself. Includes Alt Text field.. |
| `category` | Category | `string` | Content | Radio selection (Fleet, Events, Airport, General).. |
| `relatedVehicle` | Related Vehicle | `reference` | Content | Link to a specific `fleetVehicle`. |
| `publishedAt` | Published At | `datetime` | Content | Date for sorting/meta.. |
| `isFeatured` | Featured Image | `boolean` | Settings | Pins image to top of gallery. |
| `sortOrder` | Sort Order | `number` | Settings | Manual display order (lower = first).. |
| `isActive` | Active / Visible | `boolean` | Settings | Visibility toggle. |
