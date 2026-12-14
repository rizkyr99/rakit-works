import type { StructureResolver } from 'sanity/structure';

/** Site Settings is a single fixed document; the rest are normal lists. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Rakit Works')
    .items([
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      S.documentTypeListItem('caseStudy').title('Case Studies'),
      S.documentTypeListItem('teamMember').title('Team'),
      S.divider(),
      S.listItem()
        .title('Inquiries')
        .child(
          S.documentTypeList('inquiry')
            .title('Inquiries')
            .defaultOrdering([{ field: 'receivedAt', direction: 'desc' }])
        ),
    ]);
