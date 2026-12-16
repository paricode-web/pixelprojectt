"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import type { Locale } from "@/content/dictionary";
import { useDismiss } from "@/app/hooks/useDismiss";

const options = [
  ["en", "English"],
  ["fa", "فارسی"],
  ["ar", "العربية"],
] as const;

const row = "flex items-center justify-between gap-3 rounded-lg px-3 py-2";

type Props = { locale: Locale; label: string; soon: string };

export function LanguageSwitcher({ locale, label, soon }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 items-center gap-3 rounded-full border border-current px-4 text-xs transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span>{locale.toUpperCase()}</span>
        <span
          aria-hidden="true"
          className={`inline-block transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          ⌄
        </span>
      </button>

      <ul
        className={`absolute start-0 top-full z-10 mt-3 w-48 rounded-xl border border-ink/15 bg-bg p-2 text-sm text-ink shadow-lg transition-all duration-200 md:start-auto md:end-0 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        {options.map(([code, name]) => (
          <li key={code}>
            {code === "ar" ? (
              <span className={`${row} opacity-50`}>
                <span className="text-xs">AR</span>
                <span>
                  {name} ({soon})
                </span>
              </span>
            ) : (
              <Link
                href={path.replace(/^\/(en|fa)(?=\/|$)/, `/${code}`)}
                onClick={close}
                aria-current={code === locale ? "page" : undefined}
                className={`${row} transition-colors hover:bg-ink/10 ${code === locale ? "bg-ink/10" : ""}`}
              >
                <span className="text-xs">{code.toUpperCase()}</span>
                <span>{name}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}