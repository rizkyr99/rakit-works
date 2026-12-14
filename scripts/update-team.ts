/**
 * Updates the team text in Sanity from src/lib/copy.ts.
 * Only text fields are patched: photos and anything else edited in the Studio stay as they are.
 *
 *   npm run sanity:update-team
 */
import { getCliClient } from 'sanity/cli';
import { TEAM_PROFILES, type Lang } from '../src/lib/copy';

const client = getCliClient({ apiVersion: '2025-01-01' });

const pair = <T,>(v: Record<Lang, T>) => ({ id: v.id, en: v.en });
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function main() {
  const tx = client.transaction();
  for (const [i, p] of TEAM_PROFILES.entries()) {
    const _id = `teamMember-${slug(p.name.en)}`;
    tx.createIfNotExists({ _id, _type: 'teamMember', name: p.name.en, order: (i + 1) * 10 });
    tx.patch(_id, (patch) =>
      patch.set({
        name: p.name.en,
        icon: p.icon,
        avatar: p.avatar,
        tab: pair(p.tab),
        badge: pair(p.badge),
        cardRole: pair(p.cardRole),
        role: pair(p.role),
        cardBio: pair(p.cardBio),
        tags: pair(p.tags),
        loc: pair(p.loc),
        links: (p.links ?? []).map((l, j) => ({ _key: `k${j}`, _type: 'link', ...l })),
        about: pair(p.about),
        focus: pair(p.focus),
        work: pair(p.work),
        principle: pair(p.principle),
      })
    );
    console.log(`team member: ${p.name.en}`);
  }
  await tx.commit();
  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
