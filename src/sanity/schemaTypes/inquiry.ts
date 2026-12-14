import { defineField, defineType } from 'sanity';

/** A message sent from the contact form. Created by /api/contact; only `status` and `notes` are meant to be edited. */
export const inquiry = defineType({
  name: 'inquiry',
  title: 'Inquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'New', value: 'new' },
          { title: 'Replied', value: 'replied' },
          { title: 'Done', value: 'done' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'new',
    }),
    defineField({ name: 'name', title: 'Name', type: 'string', readOnly: true }),
    defineField({ name: 'contact', title: 'Email or WhatsApp', type: 'string', readOnly: true }),
    defineField({ name: 'date', title: 'Preferred day', type: 'date', readOnly: true }),
    defineField({ name: 'slot', title: 'Preferred time', type: 'string', readOnly: true }),
    defineField({ name: 'lang', title: 'Site language', type: 'string', readOnly: true }),
    defineField({ name: 'receivedAt', title: 'Received', type: 'datetime', readOnly: true }),
    defineField({ name: 'notes', title: 'Notes', description: 'Private notes for the team.', type: 'text', rows: 3 }),
  ],
  orderings: [{ title: 'Newest first', name: 'receivedDesc', by: [{ field: 'receivedAt', direction: 'desc' }] }],
  preview: {
    select: { name: 'name', contact: 'contact', date: 'date', slot: 'slot', status: 'status' },
    prepare: ({ name, contact, date, slot, status }) => ({
      title: `${status === 'new' ? '● ' : ''}${name ?? 'Unknown'}`,
      subtitle: [contact, date && `${date} ${slot ?? ''}`].filter(Boolean).join(' · '),
    }),
  },
});
