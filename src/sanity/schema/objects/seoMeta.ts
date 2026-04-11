import { defineField, defineType } from 'sanity';

export const seoMeta = defineType({
  name: 'seoMeta',
  title: 'SEO Meta',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Recommended: 50–60 characters',
      validation: (Rule) =>
        Rule.max(60)
          .warning('Meta title should be under 60 characters'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Recommended: 150–160 characters',
      validation: (Rule) =>
        Rule.max(160)
          .warning('Meta description should be under 160 characters'),
    }),
  ],
  preview: {
    select: {
      title: 'metaTitle',
      subtitle: 'metaDescription',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'No meta title set',
        subtitle: subtitle || 'No meta description set',
      };
    },
  },
});
