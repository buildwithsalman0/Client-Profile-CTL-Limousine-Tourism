import { defineField, defineType } from 'sanity';

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Gallery Image',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    // --- Content ---
    defineField({
      name: 'title',
      title: 'Title / Caption',
      type: 'string',
      group: 'content',
      description: 'Used as alt text and visible caption in the gallery',
      validation: (Rule) => Rule.min(3).max(120),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'content',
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
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Fleet', value: 'fleet' },
          { title: 'Events', value: 'events' },
          { title: 'Airport', value: 'airport' },
          { title: 'General', value: 'general' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'relatedVehicle',
      title: 'Related Vehicle',
      type: 'reference',
      group: 'content',
      to: [{ type: 'fleetVehicle' }],
      description: 'Optional: link this image to a specific vehicle',
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      group: 'content',
      validation: (Rule) => Rule,
    }),
    // --- Settings ---
    defineField({
      name: 'isFeatured',
      title: 'Featured Image',
      type: 'boolean',
      group: 'settings',
      description: 'Pin this image to the top of the gallery',
      initialValue: false,
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      group: 'settings',
      description: 'Lower number = appears first',
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'isActive',
      title: 'Active / Visible',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      category: 'category',
      isFeatured: 'isFeatured',
    },
    prepare({ title, media, category, isFeatured }) {
      return {
        title: title || 'Untitled Image',
        subtitle: `${category || 'No category'}${isFeatured ? ' ★ Featured' : ''}`,
        media,
      };
    },
  },
});
