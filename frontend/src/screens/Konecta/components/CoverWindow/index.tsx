import Window from '../../../../components/Window';
import type { Screenshot } from '../../../../data/caseStudy';
import { konectaCover } from '../../../../data/konecta';
import { localize } from '../../../../i18n';

// KCRM cover image framed as a window, for the case-study header.
function CoverWindow() {
  const cover = localize<Screenshot>(konectaCover);

  return (
    <>
      <Window title="kcrm-cover.webp" meta="konecta" highlighted>
        <img src={cover.src} alt={cover.alt} className="block aspect-[4/3] w-full object-cover" />
      </Window>
      <span className="absolute -right-2 -bottom-4 rotate-3 rounded-lg border-[1.5px] border-canvas bg-accent px-2.5 py-0.5 font-mono text-[0.72rem] font-bold text-on-accent">
        full stack
      </span>
    </>
  );
}

export default CoverWindow;
