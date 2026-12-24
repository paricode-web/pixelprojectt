import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/content/dictionary";
import type { Locale } from "@/content/dictionary";
import { getProjectBySlug, projects } from "@/content/projects";

type ProjectDetailPageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) return {};

  const project = getProjectBySlug(slug);

  if (!project) return {};

  const title = project.name;
  const description = project.intro[locale];

  return {
    title,
    description,

    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: {
        fa: `/fa/projects/${slug}`,
        en: `/en/projects/${slug}`,
        "x-default": `/fa/projects/${slug}`,
      },
    },

    openGraph: {
      type: "website",
      title,
      description,
      url: `/${locale}/projects/${slug}`,
      images: [
        {
          url: project.image,
          alt: project.name,
        },
      ],
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.image],
    },
  };
}
export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const isFa = locale === "fa";
  const lang = isFa ? "fa" : "en";
  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

  return (
    <main dir={isFa ? "rtl" : "ltr"} className="bg-bg px-5 pb-24 pt-32 font-sans text-ink md:px-10 md:pt-44">
      <article className="mx-auto max-w-5xl">
        <Link href={`/${locale}/projects`} className="text-sm text-muted transition-colors hover:text-accent">
          {isFa ? "همه‌ی پروژه‌ها" : "All projects"}
        </Link>

        <h1 className="mt-10 font-display text-5xl leading-[1.3] md:text-8xl">{project.name}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-[2] text-ink/70">{project.intro[lang]}</p>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
          <span>{project.category[lang]}</span>
          <span>{project.tag[lang]}</span>
          <span>{project.year}</span>
        </p>

        <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-2xl bg-ink/5">
          <Image
            src={project.image}
            alt={project.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-top"
          />
        </div>

        <div className="mx-auto mt-20 max-w-2xl md:mt-28">
          <p className="text-lg leading-[2.2] md:text-xl">{project.description[lang]}</p>

          <h2 className="mt-16 font-display text-3xl">{isFa ? "امکانات" : "Features"}</h2>
          <ul className="mt-6">
            {project.features.map((feature, index) => (
              <li key={index} className="border-t border-ink/15 py-5 leading-8 text-ink/80">
                {feature[lang]}
              </li>
            ))}
          </ul>
        </div>

        <Link href={`/${locale}/projects/${next.slug}`} className="group mt-24 block border-t border-ink/15 pt-8 text-center">
          <span className="text-sm text-muted">{isFa ? "پروژه‌ی بعدی" : "Next project"}</span>
          <span className="mt-3 block font-display text-4xl transition-colors group-hover:text-accent md:text-6xl">
            {next.name}
          </span>
        </Link>
      </article>
    </main>
  );
}