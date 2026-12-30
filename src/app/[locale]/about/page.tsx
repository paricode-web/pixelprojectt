import { pageMetadata } from "@/content/seo";
import Image from "next/image";
import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/content/dictionary";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata(params, "about");

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    <main className="bg-bg px-5 pb-24 pt-32 font-sans text-ink md:px-12 md:py-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-center gap-3 border-t border-ink/25 pt-5 md:mb-20">
          <span className="size-2 rounded-full bg-accent" />
          <span className="text-xs text-muted">{t.badge}</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
          <Image
            src="/images/laptop3.png"
            alt={t.brand}
            width={675}
            height={1200}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="block h-auto w-full"
          />

          <div>
            <h1 className="text-3xl font-semibold leading-[1.6] ltr:tracking-tight md:text-4xl lg:text-5xl">
              {t.about.title}
              <span className="text-accent">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-xl leading-[2] text-ink md:text-2xl">
              {t.about.lead}
            </p>

            {t.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-7 max-w-xl text-base leading-[2.1] text-ink/70 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}