import { defineArrayMember, defineField, defineType } from 'sanity';

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'order', title: 'Order', type: 'number', initialValue: 10 }),
    defineField({
      name: 'icon',
      title: 'Card avatar',
      type: 'string',
      options: {
        list: [
          { title: 'Initials (dark)', value: 'avatar' },
          { title: 'Terminal icon', value: 'terminal' },
          { title: 'Store icon', value: 'store' },
        ],
        layout: 'radio',
      },
      initialValue: 'avatar',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      description: 'Portrait, at least 800×1000. Use the hotspot to keep the face in frame.',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({ name: 'avatar', title: 'Initials', description: 'e.g. RR', type: 'string' }),
    defineField({ name: 'tab', title: 'Profile tab label', type: 'localeString' }),
    defineField({ name: 'badge', title: 'Badge', description: 'e.g. ENGINEERING', type: 'localeString' }),
    defineField({ name: 'cardRole', title: 'Role (card)', type: 'localeString' }),
    defineField({ name: 'role', title: 'Role (profile)', type: 'localeString' }),
    defineField({ name: 'cardBio', title: 'Short bio (card)', type: 'localeText' }),
    defineField({
      name: 'tags',
      title: 'Focus tags',
      description: 'Plain words a business owner understands, not tool names.',
      type: 'localeStringList',
    }),
    defineField({ name: 'loc', title: 'Location line', type: 'localeString' }),
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'link',
          fields: [
            defineField({ name: 'label', title: 'Label', description: 'Use "LinkedIn" for the LinkedIn icon.', type: 'string' }),
            defineField({ name: 'url', title: 'URL', type: 'url', validation: (r) => r.uri({ scheme: ['https'] }) }),
          ],
        }),
      ],
    }),
    defineField({ name: 'about', title: 'About (profile)', type: 'localeText' }),
    defineField({ name: 'focus', title: 'Focus areas', type: 'localeStringList' }),
    defineField({ name: 'work', title: 'Recent work', type: 'localeStringList' }),
    defineField({ name: 'principle', title: 'Working principle', type: 'localeText' }),
  ],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'cardRole.id' } },
});
