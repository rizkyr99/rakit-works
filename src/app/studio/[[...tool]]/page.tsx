import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';
import { isSanityConfigured } from '@/sanity/env';

export const dynamic = 'force-static';
export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto max-w-lg px-6 py-24 text-[14px] leading-relaxed text-cal-600">
        <h1 className="font-cal mb-3 text-[28px] text-cal-900">Sanity is not set up yet</h1>
        <p>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and optionally <code>NEXT_PUBLIC_SANITY_DATASET</code>) in your
          environment, then rebuild. See <code>README</code> → Sanity CMS.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
