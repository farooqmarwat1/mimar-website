"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";

type Group = { year: string; events: { note: string; text: string }[] };

/** Where each year's dot sits below the top of its row (the `top-3` offset plus half the dot). */
const DOT = 18;

/**
 * The timeline on a centre rail, tied to scrolling: a large dot travels down the line from the first year to
 * the last, the line behind it turns terracotta, and each year lights up as the dot reaches it. Every event
 * is in the page and readable from the start; only the markers and the year numbers change.
 */
export default function TimelineRail({ groups }: { groups: Group[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const [span, setSpan] = useState(0);
  const [reached, setReached] = useState(0);
  const reduceMotion = useReducedMotion();

  // The dot rides the line at 60% of the screen height, from the first year's dot to the last one's.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 60%", "end 60%"] });
  const spring = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const progress = reduceMotion ? scrollYProgress : spring;
  const top = useTransform(progress, (value) => `${value * 100}%`);

  const light = (value: number) => {
    const y = value * span + 2;
    let last = 0;
    rows.current.forEach((row, index) => {
      if (row?.parentElement && row.parentElement.offsetTop <= y) last = index;
    });
    setReached(last);
  };
  useMotionValueEvent(progress, "change", light);

  // The line runs from the first dot to the last, so its length follows the rows (fonts, resizes).
  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const measure = () => setSpan(rows.current[rows.current.length - 1]?.parentElement?.offsetTop ?? 0);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [groups.length]);

  return (
    <div ref={rail} className="relative mx-auto mt-10 max-w-5xl md:mt-16">
      <div ref={track} aria-hidden="true" className="absolute start-3 w-px bg-line md:start-1/2" style={{ top: DOT, height: span }}>
        <motion.span className="absolute inset-0 origin-top bg-accent" style={{ scaleY: progress }} />
        <motion.span className="absolute left-1/2 z-10 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-paper bg-accent shadow-[0_0_0_5px_rgb(198_78_49/.22)]" style={{ top }} />
      </div>
      {groups.map((group, index) => {
        const flip = index % 2 === 1;
        const on = index <= reached;
        return (
          <Reveal key={group.year} delay={Math.min(index * 0.03, 0.12)} className="relative pb-10 last:pb-0">
            <div ref={(node) => { rows.current[index] = node; }} className="ps-10 md:grid md:grid-cols-2 md:gap-x-16 md:ps-0">
              <span aria-hidden="true" className={`absolute start-3 top-3 size-3 rounded-full border-2 ring-4 ring-paper transition-colors duration-300 ltr:-translate-x-1/2 rtl:translate-x-1/2 md:start-1/2 ${on ? "border-accent bg-accent" : "border-muted/50 bg-paper"}`} />
              <p className={`text-5xl leading-none tracking-[-.04em] transition-colors duration-300 md:pt-1 ${on ? "text-accent" : "text-muted/55"} ${flip ? "md:order-2 md:text-start" : "md:order-1 md:text-end"}`}>{group.year}</p>
              <ul className={`mt-4 space-y-3 md:mt-0 ${flip ? "md:order-1 md:text-end" : "md:order-2 md:text-start"}`}>
                {group.events.map((event) => (
                  <li key={`${event.note}-${event.text}`} className="leading-snug">
                    {event.note && <span className="eyebrow me-3 text-muted">{event.note}</span>}
                    {event.text}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
