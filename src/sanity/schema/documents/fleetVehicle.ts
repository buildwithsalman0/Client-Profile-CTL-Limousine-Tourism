import { defineField, defineType } from 'sanity';

export const fleetVehicle = defineType({
  name: 'fleetVehicle',
  title: 'Fleet Vehicle',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'media', title: 'Media' },
    { name: 'pricing', title: 'Pricing' },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    // --- Content ---
    defineField({
      name: 'vehicleName',
      title: 'Vehicle Name',
      type: 'string',
      group: 'content',
      description: 'e.g. "Lexus ES300h"',
      validation: (Rule) => Rule.min(2).max(100),
    }),
    defineField({
      name: 'fleetCategory',
      title: 'Fleet Category',
      type: 'reference',
      group: 'content',
      to: [{ type: 'fleetCategory' }],
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'passengerCapacity',
      title: 'Passenger Capacity',
      type: 'string',
      group: 'content',
      description: 'e.g. "3" or "4–5"',
      validation: (Rule) => Rule,
    }),
    // --- Media ---
    defineField({
      name: 'mainImage',
      title: 'Main Vehicle Image',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule,
        }),
      ],
      validation: (Rule) => Rule,
    }),
    // --- Pricing ---
    defineField({
      name: 'showPriceToggle',
      title: 'Show Pricing on Frontend',
      type: 'boolean',
      group: 'pricing',
      description: 'Toggle to show or hide pricing details on the website',
      initialValue: false,
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'pricing',
      title: 'Pricing Tiers',
      type: 'array',
      group: 'pricing',
      description: 'Only displayed if "Show Pricing" is enabled',
      of: [{ type: 'pricingTier' }],
    }),
    // --- Settings ---
    defineField({
      name: 'isAvailable',
      title: 'Available / Visible',
      type: 'boolean',
      group: 'settings',
      description: 'Uncheck to hide this vehicle from the fleet listing',
      initialValue: true,
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      group: 'settings',
      description: 'Lower number = appears first within its category',
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'vehicleName',
      media: 'mainImage',
      category: 'fleetCategory.categoryName',
      isAvailable: 'isAvailable',
    },
    prepare({ title, media, category, isAvailable }) {
      return {
        title: title || 'Untitled Vehicle',
        subtitle: `${category || 'No category'} — ${isAvailable ? 'Available' : 'Unavailable'}`,
        media,
      };
    },
  },
});
