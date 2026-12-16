
"use client";
import Image from "next/image";
import { useState } from "react";
import type { Dictionary, Locale } from "@/content/dictionary"
import { Arrow } from "../ui/Arrow";

export function Services({ t, locale }: { t: Dictionary; locale: Locale }) {
  const [active, setActive] = useState(1);
  const s = t.services;

  return (
    <section id="services" className="bg-sand px-5 py-16 md:px-12 lg:px-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex justify-between text-sm text-muted">
        </div>

       <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="font-display text-7xl font-semibold sm:text-8xl xl:text-9xl">
              {s.title}
            </h2>

            <p className="mt-6 text-sm text-muted">{s.noun}</p>
            <p className="mt-2 max-w-xs font-display text-lg">{s.definition}</p>

            <ol className="mt-10">
              {s.items.map((item, i) => (
                <li key={item.name}>
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="flex min-h-12 w-full items-center gap-4 py-1 text-start md:gap-8"
                  >
                    <span
                      className={`size-2 shrink-0 bg-accent ${
                        active === i ? "" : "opacity-0"
                      }`}
                    />

                    <span className="w-6 text-xs text-muted">
                      {(i + 1).toLocaleString(
                        locale === "fa" ? "fa-IR" : "en-US",
                        { minimumIntegerDigits: 2 }
                      )}
                    </span>

                    <span
                      className={`font-display text-2xl md:text-3xl ${
                        active === i ? "font-bold" : ""
                      }`}
                    >
                      {item.name}
                    </span>

                    <span
                      className={`ms-auto hidden text-xs text-muted sm:block ${
                        active === i ? "" : "invisible"
                      }`}
                    >
                      {item.note}
                    </span>

                    {active === i && <Arrow className="ms-auto sm:hidden" />}
                  </button>
                </li>
              ))}
            </ol>
          </div>
<figure>
  <div className="relative aspect-[4/5] w-full overflow-hidden">
    <Image
      src="/images/servises.png"
      alt={s.items[active].name}
      fill
      priority
      className="object-cover"
      sizes="(max-width: 1024px) 100vw, 40vw"
    />
  </div>

  <figcaption className="mt-4">
    <p className="font-display text-xl italic">{s.quote}</p>
    <p className="mt-2 text-xs uppercase text-muted">{s.meta}</p>
  </figcaption>
</figure>
        </div>
      </div>
    </section>
  );
}
