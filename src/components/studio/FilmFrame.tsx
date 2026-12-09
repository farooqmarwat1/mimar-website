"use client";

import { useState, type ReactNode } from "react";

/**
 * A YouTube film in the site's own tile style: our picture, caption and pill button until the visitor presses
 * play, then the player. Nothing is requested from YouTube before that.
 */
export default function FilmFrame({ videoId, title, caption, playLabel, poster, corners = "rounded-2xl" }: { videoId: string; title: string; caption: string; playLabel: string; poster: ReactNode; corners?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    // Phones get a slightly taller cover so the button and the title never touch; the player itself is 16:9.
    <div className={`relative overflow-hidden bg-ink text-paper md:aspect-video ${corners} ${playing ? "aspect-video" : "aspect-[4/3]"}`}>
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${playLabel}: ${title}`} className="motion-media group absolute inset-0 block h-full w-full text-start">
          {poster}
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
          <span className="absolute inset-0 flex items-center justify-center pb-16 md:pb-0">
            <span className="button-pill gap-3 bg-ink/40 backdrop-blur-sm transition-colors group-hover:border-accent group-hover:bg-accent">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3 w-3 fill-current"><path d="M8 5v14l11-7z" /></svg>
              {playLabel}
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 block p-5 md:p-8">
            <span className="eyebrow hidden text-paper/70 md:block">{caption}</span>
            <span className="mt-1.5 block text-base tracking-tight md:text-2xl"><bdi>{title}</bdi></span>
          </span>
        </button>
      )}
    </div>
  );
}
