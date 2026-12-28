import { useEffect, useRef, useState } from "react";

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
  /** Equal vertical reels: 2 columns on small screens, 3 from large screens. */
  layout?: "packed" | "reels" | "lead";
};

/** Put each next clip in the shorter column so a tall reel does not leave a hole beside a wide clip. */
function packColumns(clips: PortfolioVideoClip[]) {
  const columns: { clip: PortfolioVideoClip; index: number }[][] = [[], []];
  const heights = [0, 0];

  clips.forEach((clip, index) => {
    const col = heights[0] <= heights[1] ? 0 : 1;
    columns[col].push({ clip, index });
    heights[col] += clip.portrait ? 16 / 9 : 9 / 16;
  });

  return columns;
}

function useSmUp() {
  const [smUp, setSmUp] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 640px)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setSmUp(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return smUp;
}

export default function PortfolioVideoClipGrid({ clips, clipAriaLabel, layout = "packed" }: Props) {
  const smUp = useSmUp();

  if (layout === "reels") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {clips.map((clip, index) => (
          <PortfolioVideoClipCard key={clip.id} clip={clip} ariaLabel={clipAriaLabel(index + 1)} />
        ))}
      </div>
    );
  }

  if (layout === "lead") {
    return (
      <div className="mt-6 grid grid-cols-1 gap-4">
        {clips.map((clip, index) => (
          <PortfolioVideoClipCard key={clip.id} clip={clip} ariaLabel={clipAriaLabel(index + 1)} />
        ))}
      </div>
    );
  }

  if (!smUp) {
    return (
      <div className="mt-6 flex flex-col gap-4">
        {clips.map((clip, index) => (
          <PortfolioVideoClipCard key={clip.id} clip={clip} ariaLabel={clipAriaLabel(index + 1)} />
        ))}
      </div>
    );
  }

  const columns = packColumns(clips);

  return (
    <div className="mt-6 grid grid-cols-2 items-start gap-4">
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-4">
          {column.map(({ clip, index }) => (
            <PortfolioVideoClipCard key={clip.id} clip={clip} ariaLabel={clipAriaLabel(index + 1)} />
          ))}
        </div>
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
