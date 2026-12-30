import { pageMetadata } from "@/content/seo";
import { notFound } from "next/navigation";
import { dictionaries, isLocale } from "@/content/dictionary";
import { contacts } from "@/content/contact";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata(params, "contact");

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    <main className="bg-bg px-5 pb-24 pt-32 font-sans text-ink md:px-12 md:pt-40 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:gap-24">
        <div>
          <h1 className="font-display text-4xl leading-[1.5] md:text-6xl">{t.contact.title}</h1>
          <p className="mt-8 text-xl">{t.contact.question} {t.contact.ask}</p>
          <p className="mt-4 max-w-xl leading-[2.1] text-ink/70">{t.contact.text}</p>
        </div>

        <ul className="border-t border-ink/20">
          {contacts.map((c) => (
            <li key={c.name} className="border-b border-ink/20">
              <a
                href={c.href}
                {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="flex flex-wrap items-center justify-between gap-2 py-6 transition-colors hover:text-accent"
              >
                <span className="text-lg">{c.name}</span>
                <span dir="ltr" className="break-all text-sm text-muted">{c.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}