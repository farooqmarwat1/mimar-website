"use client";

import Link from "@/components/ui/Link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { withoutTrailingSlash } from "@/lib/trailing-slash";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import LanguageSwitcher from "./LanguageSwitcher";
import { OPEN_QUOTE_EVENT } from "@/components/quote/open-quote";

// Hrefs match `navigation` in site-config; labels come from the dictionary so
// they follow the page language.
const navItems = [
  { key: "projects", href: "/projects" },
  { key: "services", href: "/services" },
  { key: "aboutUs", href: "/about-us" },
  { key: "contact", href: "/contact" },
] as const;

/**
 * Matches the Figma header: a slim 56px bar with a small centered wordmark
 * and a hamburger toggle that opens a full nav overlay - not an inline nav
 * row. The start slot is "Get a quote" on every page and every screen size
 * (it used to be hidden below 420px, so phones had no quote link; audit of
 * 25 Nov 2026). It and the menu's quote button carry `data-quote`, so they
 * open the quote pop-up (QuoteModalProvider) while keeping /contact/ as a
 * plain link for crawlers and visitors without JavaScript.
 */
export default function Header({ lang = "en", dict }: { lang?: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const isHome = pathname === "/" || withoutTrailingSlash(pathname) === "/ar";
  const isAr = lang === "ar";
  // Tajawal at the English 11px tracked-caps size is too small; Arabic nav text is a plain 14px.
  const labelClass = isAr ? "text-sm font-medium" : "eyebrow";
  const hasFullScreenHero = isHome;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showAnimatedLogo, setShowAnimatedLogo] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= window.innerHeight - 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowAnimatedLogo(false), 4100);
    return () => window.clearTimeout(timer);
  }, []);

  // The quote pop-up opening (from the menu's button or anywhere else) closes the menu.
  useEffect(() => {
    const closeMenu = () => setOpen(false);
    window.addEventListener(OPEN_QUOTE_EVENT, closeMenu);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, closeMenu);
  }, []);

  const dark = !hasFullScreenHero || scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 isolate transition-colors duration-500 ${dark ? "bg-paper" : "bg-transparent"}`}>
      <div className="container-page relative flex h-14 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href={localeHref(lang, "/contact")}
            data-quote="header"
            // Below 360px the label would touch the centred logo, so Arabic drops one size and English
            // tightens its letter spacing there only (`!`: .eyebrow is outside Tailwind's layers).
            className={`${labelClass} block ${isAr ? "max-[359px]:text-xs" : "max-[359px]:tracking-[.08em]!"} ${dark ? "text-ink" : "text-paper"}`}
          >
            {dict.header.getQuote}
          </Link>
        </div>

        <Link
          href={localeHref(lang, "/")}
          onClick={() => setOpen(false)}
          aria-label={dict.header.homeLabel}
          className="absolute left-1/2 h-10 w-28 -translate-x-1/2 sm:w-36"
        >
          <AnimatePresence initial={false} mode="wait">
            {isHome && showAnimatedLogo ? (
              <motion.span
                key="animated-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 block"
              >
                <Image
                  // Animated WebP (473 KB) made from the old 2 MB GIF at 4x the shown size.
                  // Not preloaded (no priority/preload/eager: React preloads eager images),
                  // so it no longer competes with the hero; it is in the header, so it still
                  // loads straight away.
                  src="/logos/animation-transparent.webp"
                  alt={lang === "ar" ? "شعار استوديوهات معمار" : "Mimar Studios logo"}
                  fill
                  unoptimized
                  sizes="144px"
                  className="scale-125 object-contain"
                />
              </motion.span>
            ) : (
              <motion.span
                key="static-logo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 block"
              >
                <Image
                  src="/logos/white.png"
                  alt={lang === "ar" ? "شعار استوديوهات معمار" : "Mimar Studios logo"}
                  fill
                  priority={isHome}
                  sizes="144px"
                  className={`object-contain transition-opacity duration-500 ${dark ? "opacity-0" : "opacity-100"}`}
                />
                <Image
                  src="/logos/black.png"
                  alt={lang === "ar" ? "شعار استوديوهات معمار" : "Mimar Studios logo"}
                  fill
                  sizes="144px"
                  className={`object-contain transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-0"}`}
                />
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <div className="ms-auto flex items-center gap-4">
        <LanguageSwitcher lang={lang} dict={dict} dark={dark} />
        <button
          aria-label={open ? dict.header.closeMenu : dict.header.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex min-h-11 min-w-11 items-center justify-end gap-3"
        >
          <span className={`${labelClass} hidden sm:inline ${dark ? "text-ink" : "text-paper"}`}>
            {open ? dict.header.close : dict.header.menu}
          </span>
          <span className="flex h-4 w-7 flex-col items-end justify-center gap-[6px] rtl:items-start">
            <span
              className={`h-px w-full transition-all duration-300 ${dark ? "bg-ink" : "bg-paper"} ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-4 transition-all duration-300 ${dark ? "bg-ink" : "bg-paper"} ${
                open ? "-translate-y-[3.5px] w-full -rotate-45" : ""
              }`}
            />
          </span>
        </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="max-h-[calc(100svh-3.5rem)] overflow-y-auto border-b border-line bg-paper"
          >
            <nav className="container-page flex flex-col gap-1 py-4 sm:py-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={localeHref(lang, item.href)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-line py-3 text-2xl tracking-tight text-ink transition-colors hover:text-accent last:border-0"
                >
                  {dict.nav[item.key]}
                </Link>
              ))}
              <Link
                href={localeHref(lang, "/contact")}
                data-quote="menu"
                onClick={() => setOpen(false)}
                className="button-pill mt-4 text-ink"
              >
                {dict.header.getQuote}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
