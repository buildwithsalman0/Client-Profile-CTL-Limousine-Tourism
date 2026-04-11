import { defineField, defineType } from 'sanity';

export const servicePage = defineType({
  name: 'servicePage',
  title: 'Service Page',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'media', title: 'Media' },
    { name: 'seo', title: 'SEO' },
    { name: 'linking', title: 'Linking & Relations' },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    // --- Content ---
    defineField({
      name: 'title',
      title: 'Title (H1)',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.min(3).max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'heroHeading',
      title: 'Hero Heading',
      type: 'string',
      group: 'content',
      description: 'Bold headline displayed in the hero banner',
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'heroSubheading',
      title: 'Hero Subheading',
      type: 'string',
      group: 'content',
      description: 'Supporting text beneath the hero heading',
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'content',
      title: 'Main Content',
      type: 'blockContent',
      group: 'content',
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          name: 'faqItem',
          title: 'FAQ Item',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule,
            }),
            defineField({
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule,
            }),
          ],
          preview: {
            select: { title: 'question' },
            prepare({ title }) {
              return { title: title || 'FAQ Item' };
            },
          },
        },
      ],
      validation: (Rule) => Rule,
    }),
    // --- Media ---
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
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
      name: 'relatedFleetCategories',
      title: 'Related Fleet Categories',
      type: 'array',
      group: 'linking',
      of: [{ type: 'reference', to: [{ type: 'fleetCategory' }] }],
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'relatedVehicles',
      title: 'Related Vehicles',
      type: 'array',
      group: 'linking',
      description: '1–3 recommended vehicles for this service',
      of: [{ type: 'reference', to: [{ type: 'fleetVehicle' }] }],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'relatedGeoPages',
      title: 'Related GEO Pages',
      type: 'array',
      group: 'linking',
      description: '1–2 relevant area/location pages',
      of: [{ type: 'reference', to: [{ type: 'geoPage' }] }],
      validation: (Rule) => Rule.max(2),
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
      description: 'Lower number = appears first on the services hub',
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'heroImage',
      isActive: 'isActive',
    },
    prepare({ title, media, isActive }) {
      return {
        title: title || 'Untitled Service Page',
        subtitle: isActive ? 'Active' : 'Inactive',
        media,
      };
    },
  },
});
