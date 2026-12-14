/**
 * Copies the built-in site content (src/lib/copy.ts) into Sanity, images included.
 * Safe to run again: documents use fixed IDs and are replaced, not duplicated.
 *
 *   npm run sanity:seed
 */
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { getCliClient } from 'sanity/cli';
import { CASE_STUDIES, TEAM_PROFILES, type Lang } from '../src/lib/copy';

const client = getCliClient({ apiVersion: '2025-01-01' });

const pair = <T,>(v: Record<Lang, T>) => ({ id: v.id, en: v.en });
const key = (i: number) => `k${i}`;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function uploadImage(publicSrc: string) {
  const file = path.join(process.cwd(), 'public', publicSrc);
  const asset = await client.assets.upload('image', createReadStream(file), { filename: path.basename(file) });
  return asset._id;
}

async function main() {
  const tx = client.transaction();

  tx.createOrReplace({ _id: 'siteSettings', _type: 'siteSettings', email: 'rakitworksteam@gmail.com' });

  for (const [i, cs] of CASE_STUDIES.entries()) {
    const assetId = await uploadImage(cs.image.src);
    tx.createOrReplace({
      _id: `caseStudy-${slug(cs.en.title)}`,
      _type: 'caseStudy',
      title: cs.en.title,
      order: (i + 1) * 10,
      tag: cs.tag,
      imageKind: cs.image.kind,
      image: { _type: 'image', alt: cs.image.alt, asset: { _type: 'reference', _ref: assetId } },
      cardTag: { id: cs.id.cardTag, en: cs.en.cardTag },
      cardTime: { id: cs.id.cardTime, en: cs.en.cardTime },
      cardDesc: { id: cs.id.cardDesc, en: cs.en.cardDesc },
      summary: { id: cs.id.summary, en: cs.en.summary },
      metrics: cs.en.metrics.map((m, j) => ({
        _key: key(j),
        _type: 'metric',
        value: { id: cs.id.metrics[j]?.value ?? m.value, en: m.value },
        label: { id: cs.id.metrics[j]?.label ?? m.label, en: m.label },
      })),
      bullets: { id: cs.id.bullets, en: cs.en.bullets },
    });
    console.log(`case study: ${cs.en.title}`);
  }

  for (const [i, p] of TEAM_PROFILES.entries()) {
    tx.createOrReplace({
      _id: `teamMember-${slug(p.name.en)}`,
      _type: 'teamMember',
      name: p.name.en,
      order: (i + 1) * 10,
      icon: p.icon,
      avatar: p.avatar,
      tab: pair(p.tab),
      badge: pair(p.badge),
      cardRole: pair(p.cardRole),
      role: pair(p.role),
      cardBio: pair(p.cardBio),
      tags: pair(p.tags),
      loc: pair(p.loc),
      links: (p.links ?? []).map((l, j) => ({ _key: key(j), _type: 'link', ...l })),
      about: pair(p.about),
      focus: pair(p.focus),
      work: pair(p.work),
      principle: pair(p.principle),
    });
    console.log(`team member: ${p.name.en}`);
  }

  await tx.commit();
  console.log('Done. Open /studio to edit.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
