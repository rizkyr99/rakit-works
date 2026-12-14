import 'server-only';
import { createClient, groq } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from './env';
import { CASE_STUDIES, TEAM_PROFILES, type CaseStudy, type Lang, type TeamProfile } from '@/lib/copy';

export const FALLBACK_EMAIL = 'rakitworksteam@gmail.com';

/** Seconds before published Sanity changes show on the site. */
export const REVALIDATE_SECONDS = 60;

export type SiteContent = {
  email: string;
  cases: CaseStudy[];
  team: TeamProfile[];
  source: 'sanity' | 'fallback';
};

/* ---------- Raw Sanity shapes ---------- */

type LS = { en?: string; id?: string } | null | undefined;
type LL = { en?: string[]; id?: string[] } | null | undefined;

type RawCase = {
  title: string;
  tag?: string;
  imageKind?: 'ui' | 'photo';
  liveUrl?: string;
  image?: { alt?: string; url?: string; width?: number; height?: number } | null;
  cardTag?: LS;
  cardTime?: LS;
  cardDesc?: LS;
  summary?: LS;
  metrics?: { value?: LS; label?: LS }[] | null;
  bullets?: LL;
};

type RawMember = {
  name: string;
  icon?: TeamProfile['icon'];
  avatar?: string;
  photo?: { alt?: string; url?: string; hotspot?: { x?: number; y?: number } } | null;
  tab?: LS;
  badge?: LS;
  cardRole?: LS;
  role?: LS;
  cardBio?: LS;
  tags?: string[] | LL;
  loc?: LS;
  links?: { label?: string; url?: string }[] | null;
  about?: LS;
  focus?: LL;
  work?: LL;
  principle?: LS;
};

const QUERY = groq`{
  "email": *[_id == "siteSettings"][0].email,
  "cases": *[_type == "caseStudy" && defined(image.asset)] | order(order asc) {
    title, tag, imageKind, liveUrl, cardTag, cardTime, cardDesc, summary, metrics, bullets,
    "image": {
      "alt": image.alt,
      "url": image.asset->url,
      "width": image.asset->metadata.dimensions.width,
      "height": image.asset->metadata.dimensions.height
    }
  },
  "team": *[_type == "teamMember"] | order(order asc) {
    name, icon, avatar, tab,
    "photo": select(defined(photo.asset) => {
      "alt": photo.alt,
      "url": photo.asset->url,
      "hotspot": photo.hotspot
    }), badge, cardRole, role, cardBio, tags, loc, links, about, focus, work, principle
  }
}`;

/* ---------- Mapping helpers (fill a missing language from the other one) ---------- */

const str = (v: LS): Record<Lang, string> => ({ id: v?.id || v?.en || '', en: v?.en || v?.id || '' });
const list = (v: LL): Record<Lang, string[]> => ({
  id: v?.id?.length ? v.id : v?.en ?? [],
  en: v?.en?.length ? v.en : v?.id ?? [],
});

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

function toCase(raw: RawCase): CaseStudy {
  const kind = raw.imageKind === 'ui' ? 'ui' : 'photo';
  const width = raw.image?.width ?? 1440;
  const height = raw.image?.height ?? 900;
  const [cardTag, cardTime, cardDesc, summary] = [raw.cardTag, raw.cardTime, raw.cardDesc, raw.summary].map(str);
  const bullets = list(raw.bullets ?? null);
  const metrics = (raw.metrics ?? []).map((m) => ({ value: str(m.value ?? null), label: str(m.label ?? null) }));

  const text = (lang: Lang) => ({
    title: raw.title,
    cardTag: cardTag[lang],
    cardTime: cardTime[lang],
    cardDesc: cardDesc[lang],
    summary: summary[lang],
    metrics: metrics.map((m) => ({ value: m.value[lang], label: m.label[lang] })),
    bullets: bullets[lang],
  });

  return {
    tag: raw.tag || raw.title.toUpperCase(),
    // Only https links reach the page, even if older data slipped past the Studio check.
    liveUrl: raw.liveUrl?.startsWith('https://') ? raw.liveUrl : undefined,
    image: {
      // Sanity CDN resizes on the fly; cap the source so pages stay light.
      src: `${raw.image?.url}?w=${Math.min(width, 1600)}&auto=format`,
      alt: raw.image?.alt || raw.title,
      width: Math.min(width, 1600),
      height: Math.round((Math.min(width, 1600) / width) * height),
      kind,
    },
    en: text('en'),
    id: text('id'),
  };
}

function toMember(raw: RawMember): TeamProfile {
  const links = (raw.links ?? []).filter((l): l is { label: string; url: string } => Boolean(l.label && l.url));
  return {
    avatar: raw.avatar || initials(raw.name),
    icon: raw.icon ?? 'avatar',
    photo: raw.photo?.url
      ? {
          src: `${raw.photo.url}?w=900&auto=format`,
          alt: raw.photo.alt || raw.name,
          position: `${Math.round((raw.photo.hotspot?.x ?? 0.5) * 100)}% ${Math.round((raw.photo.hotspot?.y ?? 0.3) * 100)}%`,
        }
      : undefined,
    tab: raw.tab?.id || raw.tab?.en ? str(raw.tab) : { en: raw.name.split(' ')[0], id: raw.name.split(' ')[0] },
    badge: str(raw.badge ?? null),
    name: { en: raw.name, id: raw.name },
    cardRole: str(raw.cardRole ?? null),
    role: str(raw.role ?? raw.cardRole ?? null),
    cardBio: str(raw.cardBio ?? null),
    // Older documents stored tags as a plain list; use it for both languages.
    tags: Array.isArray(raw.tags) ? { en: raw.tags, id: raw.tags } : list(raw.tags),
    loc: str(raw.loc ?? null),
    links: links.length ? links : undefined,
    about: str(raw.about ?? null),
    focus: list(raw.focus ?? null),
    work: list(raw.work ?? null),
    principle: str(raw.principle ?? null),
  };
}

const FALLBACK: SiteContent = {
  email: FALLBACK_EMAIL,
  cases: CASE_STUDIES,
  team: TEAM_PROFILES,
  source: 'fallback',
};

/** Reads site content from Sanity. Falls back to the built-in copy when Sanity is not set up, empty, or down. */
export async function getSiteContent(): Promise<SiteContent> {
  if (!isSanityConfigured) return FALLBACK;

  try {
    // In dev, always read fresh data so Studio edits show on the next refresh.
    const dev = process.env.NODE_ENV === 'development';
    const client = createClient({ projectId, dataset, apiVersion, useCdn: !dev, perspective: 'published' });
    const data = await client.fetch<{ email?: string; cases: RawCase[]; team: RawMember[] }>(
      QUERY,
      {},
      dev ? { cache: 'no-store' } : { next: { revalidate: REVALIDATE_SECONDS } }
    );

    return {
      email: data.email || FALLBACK_EMAIL,
      cases: data.cases?.length ? data.cases.map(toCase) : CASE_STUDIES,
      team: data.team?.length ? data.team.map(toMember) : TEAM_PROFILES,
      source: 'sanity',
    };
  } catch (err) {
    console.error('[sanity] fetch failed, using built-in copy', err);
    return FALLBACK;
  }
}
