import type { ReactNode } from 'react';
import CaseHero from '../../components/CaseHero';
import FeatureRow from '../../components/FeatureRow';
import PhoneFan from '../../components/PhoneFan';
import PhonePair from '../../components/PhonePair';
import type { CaseStudy, CaseStudyFeature } from '../../data/caseStudy';
import {
  britishAirways,
  britishAirwaysDisclaimer,
  britishAirwaysFeatures,
  britishAirwaysScreens,
  type BritishAirwaysFeatureId,
  type BritishAirwaysScreens,
} from '../../data/britishAirways';
import { localize } from '../../i18n';
import ArchitectureMockup from './components/ArchitectureMockup';

// Case study of the British Airways mobile app.
function BritishAirways() {
  const screens = localize<BritishAirwaysScreens>(britishAirwaysScreens);
  const visuals: Record<BritishAirwaysFeatureId, ReactNode> = {
    architecture: <ArchitectureMockup />,
    booking: <PhonePair shots={[screens.booking, screens.manage]} />,
    dayOfTravel: <PhonePair shots={[screens.dayOfTravel, screens.liveActivity]} />,
  };

  return (
    <>
      <CaseHero
        study={localize<CaseStudy>(britishAirways)}
        visual={<PhoneFan shots={[screens.booking, screens.cover, screens.dayOfTravel]} badge="react native" />}
      />

      <div className="mb-16 divide-y-[1.5px] divide-line border-t-[1.5px] border-line">
        {localize<CaseStudyFeature<BritishAirwaysFeatureId>[]>(britishAirwaysFeatures).map((feature, index) => (
          <FeatureRow key={feature.id} feature={feature} reversed={index % 2 === 1} visual={visuals[feature.id]} />
        ))}
      </div>

      <p className="mb-16 max-w-[720px] font-mono text-xs text-subtle">{localize<string>(britishAirwaysDisclaimer)}</p>
    </>
  );
}

export default BritishAirways;
