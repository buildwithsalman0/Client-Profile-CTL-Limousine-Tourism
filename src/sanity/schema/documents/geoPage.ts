import { defineField, defineType } from 'sanity';

export const geoPage = defineType({
  name: 'geoPage',
  title: 'GEO / Area Landing Page',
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
      name: 'geoType',
      title: 'GEO Type',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Abu Dhabi Area', value: 'abu-dhabi-area' },
          { title: 'Inter-Emirates', value: 'inter-emirates' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'heroHeading',
      title: 'Hero Heading',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: 'heroSubheading',
      title: 'Hero Subheading',
      type: 'string',
      group: 'content',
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
      name: 'keyPoints',
      title: 'Key Points / Benefits',
      type: 'array',
      group: 'content',
      description: 'Bullet-point list of key benefits for this area/route',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url',
      group: 'content',
      description: 'Paste the Google Maps embed src URL here',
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
      name: 'relatedServices',
      title: 'Related Services',
      type: 'array',
      group: 'linking',
      description: 'Links to relevant service pages (required)',
      of: [{ type: 'reference', to: [{ type: 'servicePage' }] }],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'relatedFleetCategories',
      title: 'Related Fleet Categories',
      type: 'array',
      group: 'linking',
      of: [{ type: 'reference', to: [{ type: 'fleetCategory' }] }],
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'crossLinkedGeoPages',
      title: 'Cross-Linked GEO Pages',
      type: 'array',
      group: 'linking',
      description: '2 related area/route pages for internal linking',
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
      description: 'Lower number = appears first on the areas-we-serve hub',
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'heroImage',
      geoType: 'geoType',
      isActive: 'isActive',
    },
    prepare({ title, media, geoType, isActive }) {
      return {
        title: title || 'Untitled GEO Page',
        subtitle: `${geoType || 'No type'} — ${isActive ? 'Active' : 'Inactive'}`,
        media,
      };
    },
  },
});
