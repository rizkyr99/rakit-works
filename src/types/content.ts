export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteSettings {
  availabilityEn: string;
  availabilityId: string;
  heroIntroEn: string;
  heroIntroId: string;
  email: string;
  footerLocationEn: string;
  footerLocationId: string;
  socials: readonly SocialLink[];
}

export interface ProjectMetric {
  value: string;
  labelEn: string;
  labelId: string;
}

export interface ProjectModule {
  code: string;
  nameEn: string;
  nameId: string;
  descEn: string;
  descId: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  order: string;
  client: string;
  category: string;
  year: string;
  scopeIndex: number | null;
  summaryEn: string;
  summaryId: string;
  scopeEn: string;
  scopeId: string;
  stack: string;
  outcomeEn: string;
  outcomeId: string;
  challengeEn: string;
  challengeId: string;
  approachEn: string;
  approachId: string;
  metrics: readonly ProjectMetric[];
  modules: readonly ProjectModule[];
  deliverablesEn: readonly string[];
  deliverablesId: readonly string[];
}

export interface TeamMember {
  slug: string;
  name: string;
  code: string;
  roleEn: string;
  roleId: string;
  focusEn: string;
  focusId: string;
  bioEn: string;
  bioId: string;
}
