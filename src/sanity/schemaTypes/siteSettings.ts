import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Contact email',
      description: 'Shown in the booking section with a copy button.',
      type: 'string',
      validation: (r) => r.required().email(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
});
