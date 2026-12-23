"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Code2, PanelsTopLeft, Building2, UserRound } from "lucide-react";
import type { Dictionary, Locale } from "@/content/dictionary";

const serviceIcons = [Code2, PanelsTopLeft, Building2, UserRound];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Services({ t, locale }: { t: Dictionary; locale: Locale }) {
  const s = t.services;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="bg-sand px-5 py-16 md:px-12 md:py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          {/* Services List */}
          <div>
            <h2
              data-reveal
              style={delay(0)}
              className="svc-reveal font-display text-7xl font-semibold sm:text-8xl xl:text-9xl"
            >
              {s.title}
            </h2>

            <p data-reveal style={delay(200)} className="svc-reveal mt-6 text-sm text-muted">
              {s.noun}
            </p>

            <p data-reveal style={delay(350)} className="svc-reveal mt-2 max-w-xs font-display text-lg">
              {s.definition}
            </p>

            <ol className="mt-10">
              {s.items.map((item, i) => {
                const Icon = serviceIcons[i % serviceIcons.length];

                return (
                  <li
                    key={item.name}
                    data-reveal
                    style={delay(450 + i * 180)}
                    className="svc-row group relative"
                  >
                    <div className="flex min-h-20 items-center gap-4 py-4 md:gap-6">
                      <span className="svc-part w-6 shrink-0 text-xs tabular-nums text-muted" style={delay(450 + i * 180 + 150)}>
                        {(i + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 })}
                      </span>

                      <Icon
                        size={21}
                        strokeWidth={1.5}
                        style={delay(450 + i * 180 + 250)}
                        className="svc-part shrink-0 text-ink/70 transition-colors duration-300 group-hover:text-accent"
                      />

                      <span
                        style={delay(450 + i * 180 + 350)}
                        className="svc-part font-display text-xl transition-colors duration-300 group-hover:text-accent md:text-3xl"
                      >
                        {item.name}
                      </span>

                      <span style={delay(450 + i * 180 + 500)} className="svc-part ms-auto text-xs text-muted">
                        {item.note}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Image */}
          <figure data-reveal style={delay(300)} className="svc-reveal svc-figure">
            <div className="svc-frame relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/servises.png"
                alt={s.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="svc-photo object-cover"
              />
            </div>

            <figcaption className="svc-caption mt-4">
              <p className="font-display text-xl italic">{s.quote}</p>
              <p className="mt-2 text-xs uppercase text-muted">{s.meta}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}