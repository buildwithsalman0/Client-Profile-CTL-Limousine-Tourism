// Documents
import { servicePage } from './documents/servicePage';
import { fleetVehicle } from './documents/fleetVehicle';
import { fleetCategory } from './documents/fleetCategory';
import { geoPage } from './documents/geoPage';
import { galleryImage } from './documents/galleryImage';
import { homePage } from './documents/homePage';

// Objects (shared/reusable)
import { seoMeta } from './objects/seoMeta';
import { ctaBlock } from './objects/ctaBlock';
import { pricingTier } from './objects/pricingTier';
import { blockContent } from './objects/blockContent';

export const schemaTypes = [
  // --- Documents ---
  servicePage,
  fleetVehicle,
  fleetCategory,
  geoPage,
  galleryImage,
  homePage,

  // --- Objects ---
  seoMeta,
  ctaBlock,
  pricingTier,
  blockContent,
];
