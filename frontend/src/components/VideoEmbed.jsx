import React, { useState } from "react";
import { Play, Youtube } from "lucide-react";

/**
 * VideoEmbed — privacy-first YouTube embed.
 *
 * Renders a styled poster with a Play button. The iframe only mounts when
 * the user clicks Play (no third-party requests on initial page load).
 *
 * Props
 * ─────
 * src       — full YouTube embed URL (https://www.youtube.com/embed/...)
 * title     — accessible title for the iframe
 * poster?   — optional poster image; falls back to a styled card
 * aspect?   — Tailwind aspect class, defaults to aspect-video
 */
export default function VideoEmbed({
  src,
  title = "Efforts Solutions IT — Video",
  poster,
  aspect = "aspect-video",
  className = "",
  testId = "video-embed"
}) {
  const [active, setActive] = useState(false);
  const thumbnail = poster || getLocalYouTubePoster(src);

  // Append autoplay=1 only after user click.
  const finalSrc = active
    ? `${src}${src.includes("?") ? "&" : "?"}autoplay=1&rel=0`
    : null;

  return (
    <div
      className={`cine-frame relative ${aspect} overflow-hidden ${className}`}
      data-testid={testId}
    >
      {!active && (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 z-20 flex items-center justify-center"
          aria-label={`Play: ${title}`}
          data-testid={`${testId}-play`}
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt=""
              loading="lazy"
              onError={(event) => {
                if (!event.currentTarget.dataset.fallbackApplied) {
                  event.currentTarget.dataset.fallbackApplied = "true";
                  event.currentTarget.src = DEFAULT_LOCAL_POSTER;
                }
              }}
              className="absolute inset-0 h-full w-full object-cover opacity-95 transition-opacity duration-500 group-hover:opacity-100"
            />
          ) : (
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-br from-cobalt/30 via-obsidian/80 to-plum/30" />
              <div className="absolute inset-0 dot-grid opacity-50" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />

          <span className="relative z-10 flex flex-col items-center gap-4">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 backdrop-blur-xl transition-all duration-500 group-hover:scale-[1.02] group-hover:border-gold group-hover:bg-gold/15">
              <Play className="h-8 w-8 translate-x-0.5 fill-vellum text-vellum group-hover:fill-gold group-hover:text-gold transition-colors duration-300" />
            </span>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-vellum/80">
              <Youtube className="h-3.5 w-3.5 text-[#ff0033]" />
              Watch on YouTube · {title}
            </span>
          </span>
        </button>
      )}
      {active && (
        <iframe
          src={finalSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
          data-testid={`${testId}-iframe`}
        />
      )}
    </div>
  );
}

const DEFAULT_LOCAL_POSTER = "/legacy/images/video-still-04-4k.webp";

const LOCAL_YOUTUBE_POSTERS = {
  JQ0kyszIof0: "/legacy/images/Targeted_AI_Activation.jpg",
  vjcqGSb6KSE: "/legacy/images/video71sec-4k.webp"
};

function getLocalYouTubePoster(src = "") {
  const embedMatch = src.match(/youtube\.com\/embed\/([^?&/]+)/i);
  const watchMatch = src.match(/[?&]v=([^?&/]+)/i);
  const shortMatch = src.match(/youtu\.be\/([^?&/]+)/i);
  const id = embedMatch?.[1] || watchMatch?.[1] || shortMatch?.[1];
  return (id && LOCAL_YOUTUBE_POSTERS[id]) || DEFAULT_LOCAL_POSTER;
}
