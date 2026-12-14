import { defineArrayMember, defineField, defineType } from 'sanity';

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Project name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'order',
      title: 'Order',
      description: 'Lower numbers show first. The first "Product UI" case also fills the hero.',
      type: 'number',
      initialValue: 10,
    }),
    defineField({ name: 'tag', title: 'Modal tag', description: 'e.g. RETAIL · CLIENT CASE STUDY', type: 'string' }),
    defineField({
      name: 'imageKind',
      title: 'Image style',
      type: 'string',
      options: {
        list: [
          { title: 'Product UI (tilted screenshot)', value: 'ui' },
          { title: 'Photo', value: 'photo' },
        ],
        layout: 'radio',
      },
      initialValue: 'photo',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      description: 'Screenshot: 16:10, e.g. 1440×900. Photo: 4:3, e.g. 1200×900.',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live URL',
      description: 'Optional. Public link to the running product, e.g. https://app.example.com',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['https'] }),
    }),
    defineField({ name: 'cardTag', title: 'Card label', description: 'e.g. RETAIL · POS', type: 'localeString' }),
    defineField({ name: 'cardTime', title: 'Card duration', description: 'e.g. 3 WEEKS', type: 'localeString' }),
    defineField({ name: 'cardDesc', title: 'Card description', type: 'localeText' }),
    defineField({ name: 'summary', title: 'Case study summary', type: 'localeText' }),
    defineField({
      name: 'metrics',
      title: 'Metrics',
      description: 'Up to 3. Only use real numbers.',
      type: 'array',
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'metric',
          fields: [
            defineField({ name: 'value', title: 'Value', type: 'localeString' }),
            defineField({ name: 'label', title: 'Label', type: 'localeString' }),
          ],
          preview: { select: { title: 'value.id', subtitle: 'label.id' } },
        }),
      ],
    }),
    defineField({ name: 'bullets', title: 'Key points', type: 'localeStringList' }),
  ],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'cardTag.id', media: 'image' } },
});
