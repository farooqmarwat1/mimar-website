"use client";

import { useState, type ReactNode } from "react";

/**
 * "How we design" as a before/after: drag (or use the arrow keys on) the handle to take one view from a
 * grey model to the finished render. The same picture sits in both layers, the lower one drained of colour.
 * The frame is always left-to-right so the handle and its labels behave the same in Arabic.
 */
export default function RenderReveal({ model, render, labels, ariaLabel }: { model: ReactNode; render: ReactNode; labels: [string, string]; ariaLabel: string }) {
  const [value, setValue] = useState(40);
  return (
    <div dir="ltr" className="relative aspect-[4/3] select-none overflow-hidden bg-ink/5 md:aspect-[21/9]">
      <div className="absolute inset-0 [&_img]:contrast-[1.05] [&_img]:grayscale [&_img]:brightness-110">{model}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${value}%)` }}>{render}</div>
      <span className="eyebrow pointer-events-none absolute start-4 top-4 bg-paper px-3 py-1.5 text-ink shadow-sm">{labels[0]}</span>
      <span className="eyebrow pointer-events-none absolute end-4 top-4 bg-paper px-3 py-1.5 text-ink shadow-sm">{labels[1]}</span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-paper" style={{ left: `${value}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper bg-accent text-paper shadow-lg">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 5 2 10l5 5M13 5l5 5-5 5" /></svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={value}
        aria-label={ariaLabel}
        onChange={(event) => setValue(Number(event.target.value))}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
