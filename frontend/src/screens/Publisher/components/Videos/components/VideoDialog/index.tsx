import { useEffect, useRef } from 'react';
import type { PublisherVideo } from '../../../../../../data/publisher';
import { t } from '../../../../../../i18n';

interface VideoDialogProps {
  video: PublisherVideo;
  onClose: () => void;
}

// YouTube's player, already playing. Mounted only while open: nothing is asked of YouTube before.
function VideoDialog({ video, onClose }: VideoDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={video.title}
      onClose={onClose}
      className="m-auto max-h-none max-w-none overflow-hidden rounded-2xl border-[1.5px] border-edge bg-surface text-fg backdrop:bg-black/70"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-2 font-mono text-sm">
        <span>{video.title}</span>
        <button
          type="button"
          aria-label={t('Close')}
          onClick={() => ref.current?.close()}
          className="-mr-2 grid size-10 cursor-pointer place-items-center text-2xl text-muted hover:text-accent"
        >
          ×
        </button>
      </div>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
        title={video.title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        // YouTube refuses to play without knowing the site.
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block aspect-[9/16] w-[min(420px,92vw,calc((94dvh-4rem)*9/16))] border-0 bg-black"
      />
    </dialog>
  );
}

export default VideoDialog;
