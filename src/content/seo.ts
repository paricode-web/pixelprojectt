import type { Metadata } from "next";
import { dictionaries, isLocale, type Locale } from "@/content/dictionary";

const defaultImage = "/images/og.jpg";

export const pages = {
  home: {
    path: "",
    fa: ["طراحی و توسعه وب‌سایت | پیکسل پروژه", "پیکسل پروژه، استودیوی طراحی و توسعه‌ی وب در تهران؛ طراحی رابط کاربری و ساخت وب‌سایت‌های شرکتی، شخصی و نمونه‌کار."],
    en: ["Web Design & Development | Pixel Project", "Pixel Project is a web design and development studio in Tehran, building business, personal and portfolio websites."],
  },
  about: {
    path: "/about",
    fa: ["درباره پیکسل پروژه | استودیو طراحی وب", "با پیکسل پروژه آشنا شوید: استودیویی کوچک در تهران که طراحی رابط کاربری و توسعه‌ی وب را کنار هم پیش می‌برد."],
    en: ["About Pixel Project | Web Studio", "Meet Pixel Project, a small Tehran studio that brings interface design and frontend development together."],
  },
  projects: {
    path: "/projects",
    fa: ["نمونه‌کارهای طراحی و توسعه وب | پیکسل پروژه", "نمونه‌کارهای پیکسل پروژه: وب‌سایت‌هایی که برای هنر، صنعت و رسانه طراحی و توسعه داده شده‌اند."],
    en: ["Selected Web Design Projects | Pixel Project", "Selected work by Pixel Project: websites designed and developed for art, industry and news."],
  },
  contact: {
    path: "/contact",
    fa: ["تماس با پیکسل پروژه | شروع همکاری", "راه‌های تماس با پیکسل پروژه برای گفت‌وگو درباره‌ی طراحی یا توسعه‌ی وب‌سایت شما."],
    en: ["Contact Pixel Project | Start a Conversation", "Get in touch with Pixel Project to talk about designing or developing your website."],
  },
  startProject: {
    path: "/start-project",
    fa: ["ثبت درخواست طراحی وب‌سایت | پیکسل پروژه", "نوع پروژه، نیازها و زمان‌بندی خود را بنویسید تا درباره‌ی ساخت وب‌سایتتان گفت‌وگو کنیم."],
    en: ["Start a Project | Pixel Project", "Tell us about your project type, needs and timeline so we can talk about building your website."],
  },
} as const;

export function buildMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image: string = defaultImage,
): Metadata {
const url = `https://pixelprojecte.ir/${locale}${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
  fa: `https://pixelprojecte.ir/fa${path}`,
  en: `https://pixelprojecte.ir/en${path}`,
  "x-default": `https://pixelprojecte.ir/fa${path}`,
},
    },
    openGraph: {
      type: "website",
      siteName: dictionaries[locale].brand,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      title,
      description,
      url,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export async function pageMetadata(
  params: Promise<{ locale: string }>,
  key: keyof typeof pages,
): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const page = pages[key];
  const [title, description] = page[locale];
  return buildMetadata(locale, page.path, title, description);
}
