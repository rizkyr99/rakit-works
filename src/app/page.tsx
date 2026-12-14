import SiteClient from '@/components/site/SiteClient';
import { getSiteContent } from '@/sanity/content';

// Re-check Sanity at most once a minute (keep in sync with REVALIDATE_SECONDS).
export const revalidate = 60;

export default async function HomePage() {
  const { email, cases, team } = await getSiteContent();
  return <SiteClient email={email} cases={cases} team={team} />;
}
