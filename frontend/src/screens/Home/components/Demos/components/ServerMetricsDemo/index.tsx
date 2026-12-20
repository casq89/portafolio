import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Window from '../../../../../../components/Window';
import { t } from '../../../../../../i18n';
import type { MetricsInfo, MetricsSample } from '../../../../../../lib/socket';
import MetricsChart from './components/MetricsChart';
import { laneValue, lanes, type Lane } from './lanes';
import { useServerMetrics } from './useServerMetrics';

const DEFAULT_INTERVAL_MS = 500;

// Static class names, so Tailwind generates them (and the color variables the canvas reads).
const dotClass: Record<Lane['id'], string> = {
  cpu: 'bg-metric-cpu',
  net: 'bg-metric-net',
  tcp: 'bg-metric-tcp',
  lag: 'bg-metric-lag',
};

function statusLabel(connected: boolean, info: MetricsInfo | null, latest: MetricsSample | null): string {
  if (!connected) return `○ ${t('connecting…')}`;
  if (!info) return `● ${t('live')}`;
  const tcp = latest?.tcp;
  const connections = tcp == null ? '' : ` · ${tcp === 1 ? t('1 tcp connection') : t('{{count}} tcp connections', { count: tcp })}`;
  return `● ${t('live')} · ${info.cores} vCPU${connections}`;
}

// Live chart of the resources of the server behind this portfolio, streamed over Socket.IO.
function ServerMetricsDemo({ className = '' }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const { samples, latest, info, received, connected } = useServerMetrics(onScreen);
  const intervalMs = info?.intervalMs ?? DEFAULT_INTERVAL_MS;

  // Only listen (and draw) while the card is on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: '200px' });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      <Window title="demo/02 — socket.io" meta={statusLabel(connected, info, latest)} highlighted>
        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-3xl font-bold">{t('Real time')}</h3>
            <Link
              to="/portfolio/maps-demo"
              className="group inline-flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-accent bg-canvas px-4 py-2 font-mono text-sm font-semibold text-accent shadow-layer-sm transition hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent hover:shadow-light-sm"
            >
              <span aria-hidden>◍</span>
              {t('One more demo')}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
          <p className="font-mono text-sm text-muted">
            {t('The server behind this site measures itself every {{ms}} ms and pushes each reading to your browser over a WebSocket. No polling, no reloads.', { ms: intervalMs })}
          </p>

          <div className="overflow-hidden rounded-[10px] border-[1.5px] border-edge bg-black font-mono">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-b-[1.5px] border-line px-3.5 py-2.5 text-[0.72rem]">
              {lanes.map((lane) => (
                <li key={lane.id} className="flex min-w-0 items-center gap-2">
                  <span aria-hidden className={`size-2 shrink-0 rounded-full ${dotClass[lane.id]}`} />
                  <span className="text-subtle">{t(lane.label)}</span>
                  <span className="ml-auto truncate text-fg tabular-nums">{laneValue(lane, latest)}</span>
                </li>
              ))}
            </ul>
            <MetricsChart samples={samples} intervalMs={intervalMs} running={onScreen} />
            <div className="flex justify-between gap-3 border-t-[1.5px] border-line px-3.5 py-2 text-[0.7rem] text-subtle">
              <span>
                <span className="text-accent">←</span> metrics:sample × {received}
              </span>
              <span>{t('last 30 s')}</span>
            </div>
          </div>
        </div>
      </Window>
    </div>
  );
}

export default ServerMetricsDemo;
