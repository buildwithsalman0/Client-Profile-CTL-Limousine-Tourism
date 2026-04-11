import { defineField, defineType } from 'sanity';

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroImage',
      title: 'Hero Banner Image',
      type: 'image',
      options: {
        hotspot: true,
      },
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
  ],
  preview: {
    select: {
      media: 'heroImage',
    },
    prepare({ media }) {
      return {
        title: 'Home Page',
        subtitle: 'Hero Banner Image Only',
        media,
      };
    },
  },
});
