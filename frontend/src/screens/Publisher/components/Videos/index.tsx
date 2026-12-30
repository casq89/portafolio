import { useState } from 'react';
import type { PublisherVideo } from '../../../../data/publisher';
import { t } from '../../../../i18n';
import VideoDialog from './components/VideoDialog';

// The tutorials: their pictures, which open each one in a window.
function Videos({ videos }: { videos: PublisherVideo[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = videos.find((video) => video.id === openId);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 p-6 md:grid-cols-5">
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              aria-label={t('Watch the video: {{title}}', { title: video.title })}
              onClick={() => setOpenId(video.id)}
              className="group block w-full cursor-pointer text-left"
            >
              <span className="relative block overflow-hidden rounded-xl border-[1.5px] border-edge transition-colors group-hover:border-accent">
                <img src={video.poster} alt="" width={450} height={800} loading="lazy" className="block h-auto w-full" />
                <span className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-accent text-on-accent">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-8">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="mt-3 block font-bold text-fg">{video.title}</span>
              <span className="block text-xs text-subtle">{t('{{seconds}} s, in Spanish', { seconds: video.seconds })}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && <VideoDialog video={open} onClose={() => setOpenId(null)} />}
    </>
  );
}

export default Videos;
