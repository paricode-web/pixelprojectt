import { pageMetadata } from "@/content/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/content/dictionary";
import { projects } from "@/content/projects";

const glows = [
  ["#d9cfc4", "#e8548a", "#f2c230"],
  ["#14223a", "#b98a55", "#2f4f7f"],
  ["#e9ddcc", "#c4572e", "#f0b48a"],
];

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata(params, "projects");

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const isFa = locale === "fa";

  return (
    <main className="bg-[#DDD3C0] px-4 pb-28 pt-32 font-sans text-ink md:px-10 md:pt-44">
      <header className="mx-auto mb-16 max-w-6xl text-center md:mb-28">
        <h1 className="font-display text-5xl leading-[1.25] md:text-8xl">
          {isFa ? "کارهای منتخب" : "Selected work"}
        </h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-8 text-muted md:text-base">
          {isFa ? "ایده‌هایی که به تجربه‌ی دیجیتال تبدیل شدند." : "Ideas turned into digital experiences."}
        </p>
      </header>

      <ul className="mx-auto max-w-6xl space-y-20 md:space-y-32">
        {projects.map((p, i) => {
          const [base, first, second] = glows[i % glows.length];
          return (
            <li key={p.slug}>
              <Link
                href={`/${locale}/projects/${p.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
              >
                <div
                  className="relative overflow-hidden rounded-[2rem] px-5 py-10 md:rounded-[3rem] md:px-24 md:py-20"
                  style={{
                    background: `radial-gradient(60% 70% at 15% 20%, ${first}99, transparent 70%), radial-gradient(55% 65% at 90% 90%, ${second}b3, transparent 70%), ${base}`,
                  }}
                >
                  <div className="relative aspect-[8/5] overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgba(30,15,5,0.55)] ring-1 ring-white/30 transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-2 md:rounded-2xl">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 768px) 90vw, 960px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 px-2 md:mt-8 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h2 className="font-display text-4xl leading-[1.4] transition-colors group-hover:text-accent md:text-6xl">
                      {p.name}
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-7 text-muted">{p.intro[locale]}</p>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <span className="rounded-full border border-ink/20 px-4 py-2">{p.tag[locale]}</span>
                    <span className="rounded-full border border-ink/20 px-4 py-2">
                      {p.year}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}