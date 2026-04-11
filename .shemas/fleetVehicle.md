# Fleet Vehicle Schema

| Field Name | Title | Type | Group | Description / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `vehicleName` | Vehicle Name | `string` | Content | e.g. "Lexus ES300h". (2-100 chars). |
| `fleetCategory` | Fleet Category | `reference` | Content | Link to the parent category document.. |
| `passengerCapacity` | Passenger Capacity | `string` | Content | e.g. "3" or "4–5".. |
| `mainImage` | Main Vehicle Image | `image` | Media | Primary photo of the vehicle. Includes Alt Text.. |
| `showPriceToggle` | Show Pricing | `boolean` | Pricing | Toggle to show/hide pricing on the website. |
| `pricing` | Pricing Tiers | `array` | Pricing | List of pricing tiers (`pricingTier` object). |
| `isAvailable` | Available / Visible | `boolean` | Settings | Visibility toggle (defaults to true). |
| `sortOrder` | Sort Order | `number` | Settings | Order within the category (lower = first).. |
