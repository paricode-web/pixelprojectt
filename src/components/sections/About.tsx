"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";

export function About({ t }: { t: Dictionary }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { locale } = useParams<{ locale: string }>();
  const isFa = locale === "fa";

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="relative overflow-hidden bg-bg px-5 py-20 font-sans text-ink md:px-12 md:py-32 lg:px-16"
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 border-t border-ink/25 pt-10 transition-all duration-700 ease-out motion-reduce:transition-none md:grid-cols-2 md:gap-16 lg:gap-24 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <Image
          src="/images/laptop3.png"
          alt={t.brand}
          width={675}
          height={1200}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="block h-auto w-full"
        />

        <div>
          <h2 className="text-3xl font-semibold leading-[1.6] ltr:tracking-tight md:text-4xl lg:text-5xl">
            {t.about.teaser.title}
            <span className="text-accent">.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-[2.1] text-ink/70 md:text-lg">
            {t.about.teaser.text}
          </p>

          <Link
            href={`/${locale}/about`}
            className="mt-10 inline-flex w-fit items-center gap-3 border-b border-ink/40 pb-2 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            {t.nav.studio}
            <span aria-hidden="true">{isFa ? "←" : "→"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}