
"use client";

import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/content/dictionary";
import { Arrow } from "../ui/Arrow";

export function Projects({
  t,
  locale,
}: {
  t: Dictionary;
  locale: Locale;
}) {
  const projects = t.projects.items;
  const isFa = locale === "fa";

  const formatNumber = (n: number) =>
    n.toLocaleString(isFa ? "fa-IR" : "en-US", {
      minimumIntegerDigits: 2,
      maximumFractionDigits: 0,
    });

  if (!projects.length) return null;

  return (
    <section
      id="work"
      dir={isFa ? "rtl" : "ltr"}
      className="bg-bg px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <header className="mb-12 md:mb-16">
          <div className="mb-6 flex items-center gap-3 border-b border-ink/15 pb-5">
            <span className="size-2 rounded-full bg-accent" />
            <span className="text-[10px] tracking-[0.2em]">
              PIXEL PROJECT
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
              {t.projects.title}
              <span className="text-accent">.</span>
            </h2>

            <p className="max-w-[320px] text-xs leading-7 text-ink/65">
              {isFa
                ? "منتخبی از پروژه‌های طراحی و توسعه وب."
                : "A selection of web design and development projects."}
            </p>
          </div>
        </header>

        {/* Projects table */}
        <div className="border-t border-ink/20">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={`/${locale}/work/${project.id}`}
              className="group grid grid-cols-[88px_minmax(0,1fr)_24px] items-center gap-4 border-b border-ink/15 py-5 transition-colors duration-300 hover:bg-ink/[0.025] sm:grid-cols-[110px_minmax(0,1fr)_28px] sm:gap-6 md:grid-cols-[55px_180px_minmax(0,1fr)_32px] md:gap-8 md:py-7"
            >
              {/* Number */}
              <span className="hidden text-xs tabular-nums text-ink/40 md:block">
                {formatNumber(index + 1)}
              </span>

              {/* Project image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 88px, (max-width: 768px) 110px, 180px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Project information */}
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-[10px] tabular-nums text-ink/40 md:hidden">
                    {formatNumber(index + 1)}
                  </span>

                  <h3 className="font-display text-xl font-medium leading-tight transition-colors duration-300 group-hover:text-accent sm:text-2xl md:text-3xl lg:text-4xl">
                    {project.name}
                  </h3>
                </div>

                <p className="line-clamp-2 max-w-[600px] text-[11px] leading-6 text-ink/60 sm:text-xs sm:leading-7">
                  {project.text}
                </p>
              </div>

              {/* Arrow */}
              <span className="flex size-8 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white md:size-10">
                <Arrow className="!text-current" />
              </span>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <span className="text-[10px] text-ink/45">
            {formatNumber(projects.length)}{" "}
            {isFa ? "پروژه" : "PROJECTS"}
          </span>

          <Link
            href={`/${locale}#work`}
            className="text-xs text-ink/65 transition-colors hover:text-accent"
          >
            {t.cta.all}
          </Link>
        </div>
      </div>
    </section>
  );
}
