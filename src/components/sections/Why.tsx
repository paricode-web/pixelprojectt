"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Layers, Target, Wrench, Sparkles, MessageCircle } from "lucide-react";
import type { Dictionary, Locale } from "@/content/dictionary";

const PHOTO = "/images/laptop.png";

const reasonIcons = [Layers, Target, Wrench, Sparkles, MessageCircle];

/* Soft entrance: toggled by data-visible="true" from the observer */
const reveal =
  "opacity-0 translate-y-6 transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 " +
  "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

const delay = (ms: number) => ({ transitionDelay: `${ms}ms` }) as React.CSSProperties;

export function Why({ t, locale }: { t: Dictionary; locale: Locale }) {
  const isFa = locale === "fa";
  const w = t.why;
  const sectionRef = useRef<HTMLElement>(null);

  const format = (n: number) =>
    n.toLocaleString(isFa ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    section.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* The glow inside each card follows the pointer */
  const trackPointer = (e: React.PointerEvent<HTMLLIElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="why"
      dir={isFa ? "rtl" : "ltr"}
      className="bg-sand px-5 py-16 text-ink md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-5xl text-center">
        {/* Header */}
        <p data-reveal style={delay(0)} className={`${reveal} font-display text-sm text-accent`}>
          {isFa ? "رویکرد ما" : "Our Approach"}
        </p>
        <h2 data-reveal style={delay(150)} className={`${reveal} mt-4 font-display text-2xl uppercase md:text-3xl`}>
          {w.title}
        </h2>
        <p data-reveal style={delay(300)} className={`${reveal} mx-auto mt-3 max-w-md font-display text-lg leading-8 text-ink/65`}>
          {isFa
            ? "اصولی که در طراحی و توسعه هر پروژه دنبال می‌کنیم."
            : "The principles behind the way we design and build."}
        </p>

        {/* Photo: settles from a slight zoom */}
        <div
          data-reveal
          style={delay(200)}
          className={`${reveal} group relative mx-auto mt-10 aspect-square w-full max-w-2xl overflow-hidden md:mt-14`}
        >
          <Image
            src={PHOTO}
            alt=""
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="scale-110 object-cover transition-transform duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[visible=true]:scale-100 motion-reduce:scale-100 motion-reduce:transition-none"
          />
        </div>

        {/* Reasons: flex keeps an incomplete last row centered */}
        <ol className="mt-4 flex flex-wrap justify-center">
          {w.reasons.map(([title, description], i) => {
            const Icon = reasonIcons[i % reasonIcons.length];

            return (
              <li
                key={`${title}-${i}`}
                data-reveal
                style={delay(i * 120)}
                onPointerMove={trackPointer}
                className={`${reveal} group relative w-full overflow-hidden border-b border-ink/15 px-6 py-8 sm:w-1/2 lg:w-1/3`}
              >
                {/* Pointer glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--color-accent, #c4572e) 14%, transparent), transparent 70%)",
                  }}
                />

                {/* Line that draws itself on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 bottom-0 h-px origin-center scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <div className="relative">
                  <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>

                  <span className="mt-4 block font-display text-sm text-accent">
                    {format(i + 1)}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold transition-colors duration-300 group-hover:text-accent">
                    {title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[260px] text-xs leading-6 text-ink/60 transition-colors duration-300 group-hover:text-ink/80">
                    {description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}