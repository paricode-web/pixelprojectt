import type { Dictionary, Locale } from "@/content/dictionary";
import { Button } from "../ui/Button";

export function Hero({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section className="hero-section relative isolate flex min-h-svh flex-col overflow-hidden px-5 pb-10 pt-24">
      {/* Slow aurora background */}
      <div aria-hidden="true" className="hero-color-motion -z-10">
        <span className="hero-blob hero-blob--champagne" />
        <span className="hero-blob hero-blob--taupe" />
        <span className="hero-blob hero-blob--copper" />
        <span className="hero-blob hero-blob--bronze" />
      </div>

      {/* Main Heading */}
      <h1 className="my-auto flex flex-col items-center justify-center gap-6 text-center font-display text-4xl sm:text-5xl lg:flex-row lg:gap-16 xl:gap-24">
        {t.hero.lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>

      {/* Main Actions */}
      <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-6 sm:max-w-none">
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center sm:gap-5">
          <Button href={`/${locale}/start-project`}>{t.cta.start}</Button>

          <Button href={`/${locale}#work`} variant="outline">
            {t.cta.work}
          </Button>
        </div>

        <Button href={`/${locale}#services`} variant="link">
          {t.cta.services}
        </Button>
      </div>
    </section>
  );
}