import { pageMetadata } from "@/content/seo";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Why } from "@/components/sections/Why";
import { dictionaries, type Locale } from "@/content/dictionary";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) =>
  pageMetadata(params, "home");

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = dictionaries[locale];
  return (
    <>
      <main>
        <Hero t={t} locale={locale} />
        <About t={t} />
        <Services t={t} locale={locale} />
        <Projects t={t} locale={locale} />
        <Why t={t} locale={locale} />
      </main>
      <Contact t={t} locale={locale} />
  
    </>
  );
}
