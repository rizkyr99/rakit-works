'use client';

import { useCallback, useState } from 'react';
import { LangProvider } from './LangContext';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import { CaseModal, Work } from './Work';
import Process from './Process';
import { ProfileModal, Team } from './Team';
import Booking from './Booking';
import Footer from './Footer';
import type { CaseStudy, EstScale, EstType, TeamProfile } from '@/lib/copy';

type Props = {
  email: string;
  cases: CaseStudy[];
  team: TeamProfile[];
};

export default function SiteClient({ email, cases, team }: Props) {
  const [estType, setEstType] = useState<EstType>('software');
  const [estScale, setEstScale] = useState<EstScale>('s1');
  const [caseIndex, setCaseIndex] = useState<number | null>(null);
  const [profileIndex, setProfileIndex] = useState<number | null>(null);

  const closeCase = useCallback(() => setCaseIndex(null), []);
  const closeProfile = useCallback(() => setProfileIndex(null), []);

  // The hero shows the first case study that has a product UI screenshot.
  const featuredIndex = Math.max(0, cases.findIndex((c) => c.image.kind === 'ui'));
  const featured = cases[featuredIndex];

  return (
    <LangProvider>
      <Header />
      <main id="top">
        <Hero
          estType={estType}
          estScale={estScale}
          onEstType={setEstType}
          onEstScale={setEstScale}
          featured={featured}
          onOpenFeatured={() => setCaseIndex(featuredIndex)}
        />
        <Services />
        <Work cases={cases} onOpenCase={setCaseIndex} />
        <Process />
        <Team team={team} onOpenProfile={setProfileIndex} />
        <Booking email={email} estType={estType} estScale={estScale} />
      </main>
      <Footer />

      <CaseModal cases={cases} index={caseIndex} onClose={closeCase} />
      <ProfileModal team={team} index={profileIndex} onSelect={setProfileIndex} onClose={closeProfile} />
    </LangProvider>
  );
}
