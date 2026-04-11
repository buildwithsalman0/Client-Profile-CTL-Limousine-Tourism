import { defineField, defineType } from 'sanity';

export const fleetCategory = defineType({
  name: 'fleetCategory',
  title: 'Fleet Category',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'media', title: 'Media' },
    { name: 'seo', title: 'SEO' },
    { name: 'linking', title: 'Linking' },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    // --- Content ---
    defineField({
      name: 'categoryName',
      title: 'Category Name',
      type: 'string',
      group: 'content',
      description: 'e.g. "Sedans", "SUVs", "Luxury MPV"',
      validation: (Rule) => Rule.min(2).max(80),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'categoryName', maxLength: 96 },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      group: 'content',
      rows: 4,
      description: 'Introduction and hub card snippet (max 250 characters)',
      validation: (Rule) => Rule.max(250),
    }),
    // --- Media ---
    defineField({
      name: 'heroImage',
      title: 'Hero / Banner Image',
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
    defineField({
      name: 'secondBanner',
      title: 'Secondary Banner',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'title',
          title: 'Banner Title',
          type: 'string',
        }),
        defineField({
          name: 'description',
          title: 'Banner Description',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule,
        }),
      ],
      validation: (Rule) => Rule,
    }),
    // --- SEO ---
    defineField({
      name: 'seo',
      title: 'SEO Meta',
      type: 'seoMeta',
      group: 'seo',
      validation: (Rule) => Rule,
    }),
    // --- Linking ---
    defineField({
      name: 'featuredVehicles',
      title: 'Featured Vehicles',
      type: 'array',
      group: 'linking',
      description: 'Vehicles to highlight on this category page',
      of: [{ type: 'reference', to: [{ type: 'fleetVehicle' }] }],
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'featuredCategory',
      title: 'Related Categories',
      type: 'array',
      group: 'linking',
      description: 'Cross-link to other fleet categories',
      of: [{ type: 'reference', to: [{ type: 'fleetCategory' }] }],
      validation: (Rule) => Rule,
    }),
    // --- Settings ---
    defineField({
      name: 'isActive',
      title: 'Active / Published',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      group: 'settings',
      description: 'Lower number = appears first on the fleet hub',
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'categoryName',
      media: 'heroImage',
      isActive: 'isActive',
    },
    prepare({ title, media, isActive }) {
      return {
        title: title || 'Untitled Category',
        subtitle: isActive ? 'Active' : 'Inactive',
        media,
      };
    },
  },
});
