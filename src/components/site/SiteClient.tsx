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
import type { EstScale, EstType } from '@/lib/copy';

type Props = {
  email: string;
  /** Team names from Keystatic, in card order (Rizky, engineer, retail partner). */
  teamNames: (string | undefined)[];
};

export default function SiteClient({ email, teamNames }: Props) {
  const [estType, setEstType] = useState<EstType>('software');
  const [estScale, setEstScale] = useState<EstScale>('s1');
  const [caseIndex, setCaseIndex] = useState<number | null>(null);
  const [profileIndex, setProfileIndex] = useState<number | null>(null);

  const closeCase = useCallback(() => setCaseIndex(null), []);
  const closeProfile = useCallback(() => setProfileIndex(null), []);

  return (
    <LangProvider>
      <Header />
      <main id="top">
        <Hero
          estType={estType}
          estScale={estScale}
          onEstType={setEstType}
          onEstScale={setEstScale}
          onOpenFeatured={() => setCaseIndex(0)}
        />
        <Services />
        <Work onOpenCase={setCaseIndex} />
        <Process />
        <Team names={teamNames} onOpenProfile={setProfileIndex} />
        <Booking email={email} estType={estType} estScale={estScale} />
      </main>
      <Footer />

      <CaseModal index={caseIndex} onClose={closeCase} />
      <ProfileModal index={profileIndex} names={teamNames} onSelect={setProfileIndex} onClose={closeProfile} />
    </LangProvider>
  );
}
