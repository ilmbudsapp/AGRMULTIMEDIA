import { useRef } from "react";

export type PortfolioVideoClip = {
  id: string;
  src: string;
  poster: string;
  /** Vertical 9:16 clips (Reels) keep the full frame instead of a 16:9 crop. */
  portrait?: boolean;
};

type Props = {
  clips: PortfolioVideoClip[];
  clipAriaLabel: (index: number) => string;
};

export default function PortfolioVideoClipGrid({ clips, clipAriaLabel }: Props) {
  return (
    <div className="mt-6 grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
      {clips.map((clip, index) => (
        <PortfolioVideoClipCard key={clip.id} clip={clip} ariaLabel={clipAriaLabel(index + 1)} />
      ))}
    </div>
  );
}

function PortfolioVideoClipCard({
  clip,
  ariaLabel,
}: {
  clip: PortfolioVideoClip;
  ariaLabel: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stickPlayback = useRef(false);

  const playOnHover = () => {
    const el = videoRef.current;
    if (!el || stickPlayback.current) return;
    void el.play().catch(() => undefined);
  };

  const pauseOnLeave = () => {
    const el = videoRef.current;
    if (!el || stickPlayback.current) return;
    el.pause();
    el.currentTime = 0;
  };

  return (
    <figure
      className="group overflow-hidden rounded-xl border border-[var(--studio-border)] bg-black/40"
      onMouseEnter={playOnHover}
      onMouseLeave={pauseOnLeave}
      onPointerDown={() => {
        stickPlayback.current = true;
      }}
    >
      <video
        ref={videoRef}
        className={
          clip.portrait ? "aspect-[9/16] w-full bg-black object-contain" : "aspect-video w-full object-cover"
        }
        controls
        playsInline
        preload="metadata"
        poster={clip.poster}
        aria-label={ariaLabel}
        onPlay={(event) => {
          if (event.nativeEvent.isTrusted) stickPlayback.current = true;
        }}
        onEnded={() => {
          stickPlayback.current = false;
        }}
      >
        <source src={clip.src} type="video/mp4" />
      </video>
    </figure>
  );
}
