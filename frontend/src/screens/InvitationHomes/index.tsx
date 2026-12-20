import type { ReactNode } from 'react';
import CaseHero from '../../components/CaseHero';
import FeatureRow from '../../components/FeatureRow';
import PhoneFan from '../../components/PhoneFan';
import PhonePair from '../../components/PhonePair';
import type { CaseStudy, CaseStudyFeature } from '../../data/caseStudy';
import {
  invitationHomes,
  invitationHomesDisclaimer,
  invitationHomesFeatures,
  invitationHomesScreens,
  type InvitationHomesFeatureId,
  type InvitationHomesScreens,
} from '../../data/invitationHomes';
import { localize } from '../../i18n';
import ArchitectureMockup from './components/ArchitectureMockup';
import MapMockup from './components/MapMockup';

// Case study of the Invitation Homes mobile app.
function InvitationHomes() {
  const screens = localize<InvitationHomesScreens>(invitationHomesScreens);
  const visuals: Record<InvitationHomesFeatureId, ReactNode> = {
    map: <MapMockup />,
    tours: <PhonePair shots={[screens.search, screens.tour]} />,
    residents: <PhonePair shots={[screens.checklist, screens.payments]} />,
    architecture: <ArchitectureMockup />,
  };

  return (
    <>
      <CaseHero
        study={localize<CaseStudy>(invitationHomes)}
        visual={<PhoneFan shots={[screens.search, screens.cover, screens.payments]} badge="react native" />}
      />

      <div className="mb-16 divide-y-[1.5px] divide-line border-t-[1.5px] border-line">
        {localize<CaseStudyFeature<InvitationHomesFeatureId>[]>(invitationHomesFeatures).map((feature, index) => (
          <FeatureRow key={feature.id} feature={feature} reversed={index % 2 === 1} visual={visuals[feature.id]} />
        ))}
      </div>

      <p className="mb-16 max-w-[720px] font-mono text-xs text-subtle">{localize<string>(invitationHomesDisclaimer)}</p>
    </>
  );
}

export default InvitationHomes;
