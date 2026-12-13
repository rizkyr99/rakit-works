import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import RakitWorksClient from '@/components/RakitWorksClient';
import type { ProjectItem, SiteSettings, TeamMember } from '@/types/content';

export const dynamic = 'force-dynamic';

const reader = createReader(process.cwd(), keystaticConfig);

const FALLBACK_SITE: SiteSettings = {
  availabilityEn: 'OPEN FOR NEW PROJECTS',
  availabilityId: 'TERSEDIA UNTUK PROYEK BARU',
  heroIntroEn:
    'Rakit Works is an independent software studio in Indonesia led by engineers and business operators. We assemble modular digital products, clear interfaces, and custom tools built for real-world operations.',
  heroIntroId:
    'Rakit Works adalah studio perangkat lunak independen di Indonesia yang digerakkan oleh engineer dan praktisi bisnis. Kami merakit produk digital modular, antarmuka jernih, dan perkakas khusus untuk operasional nyata.',
  email: 'hello@rakitworks.com',
  footerLocationEn: 'INDONESIA — BUILT PIECE BY PIECE',
  footerLocationId: 'INDONESIA — DIRAKIT SATU PER SATU',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],
};

export default async function HomePage() {
  const [siteData, rawProjects, rawTeam] = await Promise.all([
    reader.singletons.siteSettings.read(),
    reader.collections.projects.all(),
    reader.collections.team.all(),
  ]);

  const site: SiteSettings = siteData
    ? {
        ...FALLBACK_SITE,
        ...siteData,
        socials: siteData.socials.map((s) => ({
          label: s.label,
          href: s.href || 'https://github.com',
        })),
      }
    : FALLBACK_SITE;

  const projects: ProjectItem[] = rawProjects
    .map((p) => ({
      slug: p.slug,
      ...p.entry,
    }))
    .sort((a, b) => a.order.localeCompare(b.order));

  const team: TeamMember[] = rawTeam
    .map((m) => ({
      slug: m.slug,
      ...m.entry,
    }))
    .sort((a, b) => a.code.localeCompare(b.code));

  return <RakitWorksClient site={site} projects={projects} team={team} />;
}
