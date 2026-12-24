
import type { Metadata, Viewport } from "next";

import { notFound } from "next/navigation";

import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";

import "@fontsource/parastoo/400.css";
import "@fontsource/parastoo/600.css";
import "@fontsource/parastoo/700.css";

import "@fontsource-variable/inter";
import "@fontsource-variable/vazirmatn";

import "../globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  dictionaries,
  isLocale,
  locales,
} from "@/content/dictionary";

/* ========================================
   STATIC PARAMS
======================================== */
export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.map((locale) => ({ locale }));

/* ========================================
   VIEWPORT
======================================== */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/* ========================================
   METADATA
======================================== */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const t = dictionaries[locale];
  const description = t.about.paragraphs[0];

  return {
    metadataBase: new URL("https://pixelprojecte.ir"),

    title: {
      default: t.brand,
      template: `%s | ${t.brand}`,
    },

    description,

    applicationName: t.brand,

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "website",
      siteName: t.brand,
      title: t.brand,
      description,
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },
  };
}
/* ========================================
   THEME INITIALIZATION
======================================== */

const themeScript = `
  try {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";

    document.documentElement.classList.toggle("dark", isDark);
  } catch (error) {}
`;

/* ========================================
   ROOT LAYOUT
======================================== */

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const isPersian = locale === "fa";
return (
  <html
    lang={locale}
    dir={isPersian ? "rtl" : "ltr"}
    suppressHydrationWarning
  >
    <head>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </head>

    <body className="w-full overflow-x-clip">
      <Header key={locale} locale={locale} t={dictionaries[locale]} />
     
      {children}
        <Footer locale={locale} />
    </body>
  </html>
);
}
