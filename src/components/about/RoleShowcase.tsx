"use client";

import { useState, type ReactNode } from "react";

type Item = { key: string; role: string; body: ReactNode; image: ReactNode };

/** Team roles as a list: pick a role (hover, focus or tap) and its picture and description open beside it. */
export default function RoleShowcase({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.15fr] md:gap-12">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 md:order-2 md:aspect-auto md:min-h-[30rem]">
        {items.map((item, index) => (
          <div key={item.key} aria-hidden={index !== active} className={`absolute inset-0 transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}>
            {item.image}
          </div>
        ))}
      </div>
      <div className="md:order-1">
        {items.map((item, index) => {
          const on = index === active;
          return (
            <div key={item.key} className="border-t border-line last:border-b" onMouseEnter={() => setActive(index)}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`role-body-${item.key}`}
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-start"
              >
                <span className={`text-2xl leading-tight tracking-[-.02em] transition-colors md:text-3xl ${on ? "text-ink" : "text-muted"}`}>{item.role}</span>
                <span aria-hidden="true" className={`h-px shrink-0 bg-accent transition-all duration-500 ${on ? "w-10" : "w-4 bg-line"}`} />
              </button>
              <div id={`role-body-${item.key}`} className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="section-body max-w-md pb-6">{item.body}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
