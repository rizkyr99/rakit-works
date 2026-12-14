import { defineField, defineType } from 'sanity';

/** Indonesian + English pairs. Indonesian comes first because it is the site's default language. */

export const localeString = defineType({
  name: 'localeString',
  title: 'Text (ID / EN)',
  type: 'object',
  options: { columns: 2 },
  fields: [
    defineField({ name: 'id', title: 'Indonesia', type: 'string' }),
    defineField({ name: 'en', title: 'English', type: 'string' }),
  ],
});

export const localeText = defineType({
  name: 'localeText',
  title: 'Paragraph (ID / EN)',
  type: 'object',
  fields: [
    defineField({ name: 'id', title: 'Indonesia', type: 'text', rows: 3 }),
    defineField({ name: 'en', title: 'English', type: 'text', rows: 3 }),
  ],
});

export const localeStringList = defineType({
  name: 'localeStringList',
  title: 'List (ID / EN)',
  type: 'object',
  fields: [
    defineField({ name: 'id', title: 'Indonesia', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'en', title: 'English', type: 'array', of: [{ type: 'string' }] }),
  ],
});
