
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/dictionary";
import { Button } from "../ui/Button";

// TODO: replace with your real email address.
const START_LINK = "mailto:hello@example.com";

export function Contact({ t, locale }: { t: Dictionary; locale: Locale }) {
  const c = t.contact;

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const imageStyle = {
    opacity: visible ? 1 : 0,
    transition: "opacity 1200ms ease",
  };

  const textStyle = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateX(0)" : "translateX(-35px)",
    transition: `opacity 800ms ease ${delay}ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
  });

  const buttonStyle = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(30px)",
    transition: `opacity 800ms ease ${delay}ms, transform 800ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
  });
  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="overflow-hidden bg-panel px-5 py-16 text-cream md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <p
          style={textStyle(0)}
          className="mb-10 text-center font-display text-sm text-accent"
        >
          {t.badge}
        </p>

        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Text */}
          <div className="order-2 flex flex-col items-center text-center md:order-none">
            <h2 style={textStyle(150)} className="font-display text-2xl uppercase">
              {c.title}
            </h2>

            <p style={textStyle(300)} className="mt-4 font-display text-xl font-bold">
              {c.question}
            </p>

            <p style={textStyle(450)} className="max-w-sm font-display text-xl">
              {c.ask}
              <br />
              {c.text}
            </p>

            <div className="mt-10 flex w-full max-w-xs flex-col gap-3">
              <Button href={START_LINK} variant="light" className="contact-cta-rise">
                {t.cta.start}
              </Button>

              <Button
                href={`/${locale}#work`}
                variant="outline"
                className="contact-cta-rise contact-cta-rise-2"
              >
                {t.cta.work}
              </Button>

              <Button
                href={`/${locale}#services`}
                variant="link"
                className="self-center contact-cta-rise contact-cta-rise-3"
              >
                {t.cta.services}
              </Button>
            </div>
          </div>

          {/* Square image */}
          <div
            style={imageStyle}
            className="relative order-1 aspect-square w-full md:order-none"
          >
            <Image
              src="/images/contact.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </footer>
  );

}
