/**
 * Updates case study text in Sanity from src/lib/copy.ts, matched by title.
 * Only text fields are patched: images, live URLs and order set in the Studio stay as they are.
 *
 *   npm run sanity:update-cases
 */
import { getCliClient } from 'sanity/cli';
import { CASE_STUDIES } from '../src/lib/copy';

const client = getCliClient({ apiVersion: '2025-01-01' });

async function main() {
  for (const cs of CASE_STUDIES) {
    const id = await client.fetch<string | null>(`*[_type == "caseStudy" && title == $t][0]._id`, { t: cs.en.title });
    if (!id) {
      console.log(`skipped (not in Sanity): ${cs.en.title}`);
      continue;
    }
    await client
      .patch(id)
      .set({
        tag: cs.tag,
        cardTag: { id: cs.id.cardTag, en: cs.en.cardTag },
        cardTime: { id: cs.id.cardTime, en: cs.en.cardTime },
        cardDesc: { id: cs.id.cardDesc, en: cs.en.cardDesc },
        summary: { id: cs.id.summary, en: cs.en.summary },
        metrics: cs.en.metrics.map((m, j) => ({
          _key: `k${j}`,
          _type: 'metric',
          value: { id: cs.id.metrics[j]?.value ?? m.value, en: m.value },
          label: { id: cs.id.metrics[j]?.label ?? m.label, en: m.label },
        })),
        bullets: { id: cs.id.bullets, en: cs.en.bullets },
      })
      .commit();
    console.log(`updated: ${cs.en.title}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
