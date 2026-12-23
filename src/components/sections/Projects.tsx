"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/dictionary";
import { Arrow } from "../ui/Arrow";

/* Soft entrance (opacity + movement only, cheap to animate) */
const reveal =
  "opacity-0 translate-y-8 transition-[opacity,translate] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 " +
  "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

export function Projects({ t, locale }: { t: Dictionary; locale: Locale }) {
  const projects = t.projects.items;
  const isFa = locale === "fa";
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const formatNumber = (n: number) =>
    n.toLocaleString(isFa ? "fa-IR" : "en-US", {
      minimumIntegerDigits: 2,
      maximumFractionDigits: 0,
    });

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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    section.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Pointer position inside the image: drives the cursor pill and a tiny parallax */
  const trackPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const el = e.currentTarget;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    el.style.setProperty("--px", `${(x / box.width - 0.5) * 2}`);
    el.style.setProperty("--py", `${(y / box.height - 0.5) * 2}`);
  };

  if (!projects.length) return null;

  return (
    <section
      ref={sectionRef}
      id="work"
      dir={isFa ? "rtl" : "ltr"}
      className="bg-bg px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <header className="mb-12 md:mb-16">
          <div
            data-reveal
            className={`${reveal} mb-6 flex items-center gap-3 border-b border-ink/15 pb-5`}
          >
            <span className="size-2 rounded-full bg-accent" />
            <span className="text-xs ltr:tracking-[0.2em]">PIXEL PROJECT</span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2
              data-reveal
              style={{ transitionDelay: "120ms" }}
              className={`${reveal} font-display text-5xl font-medium leading-[1.05] ltr:tracking-tight md:text-7xl lg:text-8xl`}
            >
              {t.projects.title}
              <span className="text-accent">.</span>
            </h2>

            <p
              data-reveal
              style={{ transitionDelay: "260ms" }}
              className={`${reveal} max-w-[320px] text-sm leading-7 text-ink/65`}
            >
              {isFa
                ? "منتخبی از پروژه‌های طراحی و توسعه وب."
                : "A selection of web design and development projects."}
            </p>
          </div>
        </header>

        {/* Project Grid: the card under the pointer stays bright, the others step back */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {projects.slice(0, 3).map((project, index) => (
            <div
              key={project.id}
              data-reveal
              style={{ transitionDelay: `${index * 140}ms` }}
              className={`${reveal} min-w-0`}
            >
              <Link
                href={`/${locale}/projects/${project.id}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                className={`group flex flex-col transition-opacity duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  active !== null && active !== index ? "opacity-45" : "opacity-100"
                }`}
              >
                {/* Image */}
                <div
                  onPointerMove={trackPointer}
                  className="relative aspect-[4/3] overflow-hidden bg-surface"
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ translate: "calc(var(--px, 0) * -8px) calc(var(--py, 0) * -8px)" }}
                    className="object-cover transition-[scale,translate] duration-500 ease-out group-hover:scale-[1.08] motion-reduce:transition-none"
                  />

                  {/* Project Number */}
                  <span className="absolute start-4 top-4 z-10 text-xs tabular-nums text-white mix-blend-difference">
                    {formatNumber(index + 1)}
                  </span>

                  {/* Cursor pill (mouse only) */}
                  <span
                    aria-hidden="true"
                    style={{
                      transform:
                        "translate(var(--x, 50%), var(--y, 50%)) translate(-50%, -50%)",
                    }}
                    className="pointer-events-none absolute start-0 top-0 z-10 hidden transition-[transform] duration-150 ease-out md:block"
                  >
                    <span className="flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm text-white opacity-0 scale-75 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      {isFa ? "مشاهده" : "View"}
                      <Arrow className="!text-current" />
                    </span>
                  </span>

                  {/* Touch devices: always-visible small arrow */}
                  <span className="absolute bottom-4 end-4 z-10 flex size-10 items-center justify-center rounded-full bg-accent text-white md:hidden">
                    <Arrow className="!text-current" />
                  </span>
                </div>

                {/* Project Info */}
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-medium leading-tight transition-colors duration-300 group-hover:text-accent md:text-3xl">
                      {project.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 max-w-[400px] text-sm leading-7 text-ink/60">
                      {project.text}
                    </p>
                  </div>

                  <span className="mt-1 shrink-0 text-xs text-ink/40">
                    {isFa ? "پروژه" : "PROJECT"}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          data-reveal
          className={`${reveal} mt-12 flex items-center justify-between gap-4 border-t border-ink/15 pt-6`}
        >
          <span className="text-xs text-ink/45">
            {formatNumber(projects.slice(0, 3).length)}{" "}
            {isFa ? "پروژه منتخب" : "SELECTED PROJECTS"}
          </span>

          <Link
            href={`/${locale}/projects`}
            className="text-sm text-ink/65 transition-colors hover:text-accent"
          >
            {t.cta.all}
          </Link>
        </div>
      </div>
    </section>
  );
}