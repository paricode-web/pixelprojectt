import Image from "next/image";
import type { Dictionary, Locale } from "@/content/dictionary"
import { from } from "node:stream/iter";

const PHOTO = "/images/laptop.png";

export function Why({ t, locale }: { t: Dictionary; locale: Locale }) {
  const isFa = locale === "fa";
  const w = t.why;

  const format = (n: number) =>
    n.toLocaleString(isFa ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 });

  return (
    <section
      id="studio"
      dir={isFa ? "rtl" : "ltr"}
      className="bg-sand px-5 py-16 text-ink md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-5xl text-center">
        {/* Header */}
        <p className="font-display text-sm text-accent">
          {isFa ? "رویکرد ما" : "Our Approach"}
        </p>
        <h2 className="mt-4 font-display text-2xl uppercase md:text-3xl">
          {w.title}
        </h2>
        <p className="mx-auto mt-3 max-w-md font-display text-lg leading-8 text-ink/65">
          {isFa
            ? "اصولی که در طراحی و توسعه هر پروژه دنبال می‌کنیم."
            : "The principles behind the way we design and build."}
        </p>

        {/* Wide photo */}
   <div className="relative mx-auto mt-10 aspect-square w-full max-w-2xl overflow-hidden md:mt-14">
          <Image
            src={PHOTO}
            alt=""
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Reasons: flex keeps an incomplete last row centered */}
        <ol className="mt-4 flex flex-wrap justify-center">
          {w.reasons.map(([title, description], i) => (
            <li
              key={`${title}-${i}`}
              className="w-full border-b border-ink/15 px-6 py-8 sm:w-1/2 lg:w-1/3"
            >
              <span className="font-display text-sm text-accent">
                {format(i + 1)}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">
                {title}
              </h3>
              <p className="mx-auto mt-2 max-w-[260px] text-xs leading-6 text-ink/60">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}