import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import SiteClient from '@/components/site/SiteClient';

const reader = createReader(process.cwd(), keystaticConfig);

const FALLBACK_EMAIL = 'rakitworksteam@gmail.com';

export default async function HomePage() {
  const [site, team] = await Promise.all([
    reader.singletons.siteSettings.read(),
    reader.collections.team.all(),
  ]);

  // Team cards are ordered by the Keystatic "code" field (M-01, M-02, M-03).
  const teamNames = team
    .map((m) => m.entry)
    .sort((a, b) => a.code.localeCompare(b.code))
    .map((m) => m.name);

  return <SiteClient email={site?.email || FALLBACK_EMAIL} teamNames={teamNames} />;
}
