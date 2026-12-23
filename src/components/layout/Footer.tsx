import Link from "next/link";
import type { Locale } from "@/content/dictionary";
import { contacts } from "@/content/contact";

export function Footer({ locale }: { locale: Locale }) {
  const isFa = locale === "fa";
  const pick = (fa: string, en: string) => (isFa ? fa : en);
  const home = `/${locale}`;
  const heading = "mb-6 text-xs text-muted ltr:tracking-[0.16em]";
  const linkClass = "inline-block text-sm text-ink/80 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  const links = [
    { label: pick("صفحه اصلی", "Home"), href: home },
    { label: pick("استودیو", "Studio"), href: `${home}/about` },
    { label: pick("کارها", "Work"), href: `${home}/projects` },
    { label: pick("تماس", "Contact"), href: `${home}/contact` },
    { label: pick("شروع پروژه", "Start a project"), href: `${home}/start-project` },
  ];

  return (
    <footer dir={isFa ? "rtl" : "ltr"} className="border-t border-ink/15 bg-bg px-5 pb-6 pt-14 text-ink md:px-12 md:pt-20 lg:px-16">
      <div className="grid gap-12 pb-12 md:grid-cols-[1.4fr_1fr_1fr] md:pb-16">
        <div>
          <Link href={home} className="font-display text-3xl">
            {pick("پیکسل پروژه", "Pixel Project")}<span className="text-accent">.</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
            {pick("طراحی و توسعه وب با نگاه دقیق‌تر.", "Thoughtful web design & development.")}
          </p>
        </div>

        <nav aria-label={pick("لینک‌های فوتر", "Footer navigation")}>
          <h3 className={heading}>{pick("دسترسی سریع", "Explore")}</h3>
          <ul className="space-y-4">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className={heading}>{pick("ارتباط با ما", "Get in touch")}</h3>
          <ul className="space-y-4">
            {contacts.map((c) => (
              <li key={c.name}>
                <a href={c.href} className={linkClass} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="border-t border-ink/15 pt-6 text-xs text-muted">
        © {new Date().getFullYear()} Pixel Project. {pick("تمام حقوق محفوظ است.", "All rights reserved.")}
      </p>
    </footer>
  );
}
