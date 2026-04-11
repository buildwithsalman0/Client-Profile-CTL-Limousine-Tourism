import { defineField, defineType } from 'sanity';

export const ctaBlock = defineType({
  name: 'ctaBlock',
  title: 'Call to Action Block',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Button Label',
      type: 'string',
      description: 'e.g. "Book Now", "View Fleet"',
      validation: (Rule) => Rule.max(50),
    }),
    defineField({
      name: 'url',
      title: 'Button URL',
      type: 'string',
      description: 'Relative path (e.g. /contact) or full URL',
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'url',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'CTA Block',
        subtitle: subtitle || 'No URL set',
      };
    },
  },
});
