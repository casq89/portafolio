import type { ReactNode } from 'react';
import CaseHero from '../../components/CaseHero';
import FeatureRow from '../../components/FeatureRow';
import type { CaseStudy, CaseStudyFeature } from '../../data/caseStudy';
import { konecta, konectaFeatures, type KonectaFeatureId } from '../../data/konecta';
import { localize } from '../../i18n';
import CampaignsMockup from './components/CampaignsMockup';
import CoverWindow from './components/CoverWindow';
import ReportsMockup from './components/ReportsMockup';
import WhatsAppMockup from './components/WhatsAppMockup';

// Case study of the KCRM project at Konecta.
function Konecta() {
  const visuals: Record<KonectaFeatureId, ReactNode> = {
    campaigns: <CampaignsMockup />,
    whatsapp: <WhatsAppMockup />,
    reports: <ReportsMockup />,
  };

  return (
    <>
      <CaseHero study={localize<CaseStudy>(konecta)} visual={<CoverWindow />} />

      <div className="mb-16 divide-y-[1.5px] divide-line border-t-[1.5px] border-line">
        {localize<CaseStudyFeature<KonectaFeatureId>[]>(konectaFeatures).map((feature, index) => (
          <FeatureRow key={feature.id} feature={feature} reversed={index % 2 === 1} visual={visuals[feature.id]} />
        ))}
      </div>
    </>
  );
}

export default Konecta;
