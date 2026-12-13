import { config, fields, collection, singleton } from '@keystatic/core';

const useGitHubStorage =
  process.env.NODE_ENV === 'production' &&
  Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO);

const githubRepo = (process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO || 'owner/rakit-works') as `${string}/${string}`;

export default config({
  storage: useGitHubStorage
    ? {
        kind: 'github',
        repo: githubRepo,
      }
    : {
        kind: 'local',
      },

  ui: {
    brand: { name: 'Rakit Works' },
  },

  singletons: {
    siteSettings: singleton({
      label: 'Site Copy & Contact',
      path: 'src/content/site/settings',
      format: { data: 'json' },
      schema: {
        availabilityEn: fields.text({
          label: 'Availability Badge (EN)',
          defaultValue: 'OPEN FOR NEW PROJECTS',
        }),
        availabilityId: fields.text({
          label: 'Availability Badge (ID)',
          defaultValue: 'TERSEDIA UNTUK PROYEK BARU',
        }),
        heroIntroEn: fields.text({
          label: 'Hero Intro (EN)',
          multiline: true,
        }),
        heroIntroId: fields.text({
          label: 'Hero Intro (ID)',
          multiline: true,
        }),
        email: fields.text({
          label: 'Contact Email',
          defaultValue: 'hello@rakitworks.com',
        }),
        footerLocationEn: fields.text({
          label: 'Footer Location (EN)',
          defaultValue: 'INDONESIA — BUILT PIECE BY PIECE',
        }),
        footerLocationId: fields.text({
          label: 'Footer Location (ID)',
          defaultValue: 'INDONESIA — DIRAKIT SATU PER SATU',
        }),
        socials: fields.array(
          fields.object({
            label: fields.text({ label: 'Platform' }),
            href: fields.url({ label: 'Profile URL' }),
          }),
          {
            label: 'Social Links',
            itemLabel: (props) => props.fields.label.value || 'Social Link',
          }
        ),
      },
    }),
  },

  collections: {
    projects: collection({
      label: 'Selected Work',
      slugField: 'name',
      path: 'src/content/projects/*',
      format: { data: 'json' },
      schema: {
        name: fields.slug({ name: { label: 'Project Name' } }),
        order: fields.text({ label: 'Index (e.g. 01)' }),
        client: fields.text({ label: 'Client' }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'SaaS Platform', value: 'SaaS Platform' },
            { label: 'Retail POS System', value: 'Retail POS System' },
            { label: 'Brand & Web', value: 'Brand & Web' },
          ],
          defaultValue: 'SaaS Platform',
        }),
        year: fields.text({ label: 'Year' }),
        scopeIndex: fields.integer({
          label: 'Default Contact Scope Index (0=Product, 1=Design, 2=Custom Tool)',
          defaultValue: 0,
        }),
        summaryEn: fields.text({ label: 'Summary (EN)', multiline: true }),
        summaryId: fields.text({ label: 'Summary (ID)', multiline: true }),
        scopeEn: fields.text({ label: 'Scope (EN)' }),
        scopeId: fields.text({ label: 'Scope (ID)' }),
        stack: fields.text({ label: 'Tech Stack' }),
        outcomeEn: fields.text({ label: 'Outcome (EN)', multiline: true }),
        outcomeId: fields.text({ label: 'Outcome (ID)', multiline: true }),
        challengeEn: fields.text({ label: 'Challenge (EN)', multiline: true }),
        challengeId: fields.text({ label: 'Challenge (ID)', multiline: true }),
        approachEn: fields.text({ label: 'Architecture & Assembly (EN)', multiline: true }),
        approachId: fields.text({ label: 'Architecture & Assembly (ID)', multiline: true }),
        metrics: fields.array(
          fields.object({
            value: fields.text({ label: 'Metric Value (e.g. 62%)' }),
            labelEn: fields.text({ label: 'Label (EN)' }),
            labelId: fields.text({ label: 'Label (ID)' }),
          }),
          {
            label: 'Key Metrics',
            itemLabel: (props) => props.fields.value.value || 'Metric',
          }
        ),
        modules: fields.array(
          fields.object({
            code: fields.text({ label: 'Code (e.g. M1)' }),
            nameEn: fields.text({ label: 'Module Name (EN)' }),
            nameId: fields.text({ label: 'Module Name (ID)' }),
            descEn: fields.text({ label: 'Description (EN)' }),
            descId: fields.text({ label: 'Description (ID)' }),
          }),
          {
            label: 'System Modules',
            itemLabel: (props) => props.fields.nameEn.value || 'Module',
          }
        ),
        deliverablesEn: fields.array(fields.text({ label: 'Deliverable (EN)' }), {
          label: 'Deliverables (EN)',
        }),
        deliverablesId: fields.array(fields.text({ label: 'Deliverable (ID)' }), {
          label: 'Deliverables (ID)',
        }),
      },
    }),

    team: collection({
      label: 'Team',
      slugField: 'name',
      path: 'src/content/team/*',
      format: { data: 'json' },
      schema: {
        name: fields.slug({ name: { label: 'Display Name / Title' } }),
        code: fields.text({ label: 'Code (e.g. M—01)' }),
        roleEn: fields.text({ label: 'Role (EN)' }),
        roleId: fields.text({ label: 'Role (ID)' }),
        focusEn: fields.text({ label: 'Focus Area (EN)' }),
        focusId: fields.text({ label: 'Focus Area (ID)' }),
        bioEn: fields.text({ label: 'Bio (EN)', multiline: true }),
        bioId: fields.text({ label: 'Bio (ID)', multiline: true }),
      },
    }),
  },
});
