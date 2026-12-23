"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import type { Dictionary, Locale } from "@/content/dictionary";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { useDismiss } from "@/app/hooks/useDismiss";

type HeaderProps = { locale: Locale; t: Dictionary };

export function Header({ locale, t }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useDismiss(headerRef, open, closeMenu);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", closeMenu, { passive: true });
    return () => window.removeEventListener("scroll", closeMenu);
  }, [open, closeMenu]);

  const home = `/${locale}`;
  const links = [
    { label: t.nav.work, href: `${home}/projects` },
    { label: t.nav.studio, href: `${home}/about` },
    { label: t.nav.contact, href: `${home}/contact` },
  ];

  const cta = (
    <Link
      href={`${home}/start-project`}
      onClick={closeMenu}
      className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-4 text-sm text-bg transition-colors hover:bg-accent hover:text-white md:px-6"
    >
      {t.cta.start}
    </Link>
  );

  const controls = (
    <div className="flex items-center gap-3">
      <ThemeToggle label={t.nav.theme} />
      <LanguageSwitcher locale={locale} label={t.nav.language} soon={t.nav.soon} />
    </div>
  );

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b text-ink transition-colors duration-300 ${
       scrolled ? "border-ink/10 bg-bg/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3 md:px-12 lg:px-16">
        <Link href={home} onClick={closeMenu} aria-label="Pixel Project homepage" className="brand-logo flex flex-col items-start leading-none">
          <span className="font-display text-2xl md:text-3xl">{t.brand}</span>
          <span className={`mt-1 font-display text-sm ${locale === "en" ? "tracking-[0.12em]" : ""}`}>{t.badge}</span>
        </Link>

        <nav className="hidden items-center gap-8 font-display text-2xl font-semibold md:flex lg:gap-10">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap transition-colors hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          {controls}
          {cta}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {cta}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="min-h-11 min-w-11 shrink-0 font-display text-xl transition-colors hover:text-accent"
        >
          {open ? t.nav.close : t.nav.menu}
        </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute end-5 top-full mt-1 w-[min(360px,calc(100%-2.5rem))] rounded-2xl border border-ink/10 bg-bg p-6 text-ink shadow-lg md:hidden">
          <nav className="mb-6 flex flex-col gap-5 font-display text-3xl">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu} className="transition-colors hover:text-accent">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-ink/10 pt-5">{controls}</div>
        </div>
      )}
    </header>
  );
}