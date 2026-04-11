import { defineField, defineType } from 'sanity';

export const pricingTier = defineType({
  name: 'pricingTier',
  title: 'Pricing Tier',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Tier Label',
      type: 'string',
      description: 'e.g. "Per Hour", "Per Day", "Airport Rate"',
      validation: (Rule) => Rule,
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      description: 'Price in AED',
      validation: (Rule) => Rule.positive(),
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      initialValue: 'AED',
      validation: (Rule) => Rule,
    }),
  ],
  preview: {
    select: {
      title: 'label',
      price: 'price',
      currency: 'currency',
    },
    prepare({ title, price, currency }) {
      return {
        title: title || 'Pricing Tier',
        subtitle: price ? `${currency || 'AED'} ${price}` : 'No price set',
      };
    },
  },
});
