"use client";

import { use, useState, type FormEvent } from "react";
import { notFound } from "next/navigation";
type Locale = "fa" | "en";

type FormData = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  services: string[];
  description: string;
  budget: string;
  timeline: string;
  extra: string;
};

const initialData: FormData = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  services: [],
  description: "",
  budget: "",
  timeline: "",
  extra: "",
};

const content = {
  en: {
    eyebrow: "PROJECT INQUIRY / 2026",
    title: "Let's build something meaningful.",
    intro: "Tell me a little about your project. This form will help me understand what you need and how we can work together.",
    step: "STEP",
    of: "OF",
    steps: ["About You", "Your Project", "Project Details", "Review"],
    required: "Required",
    optional: "Optional",
    name: "Your name",
    namePlaceholder: "Full name",
    email: "Email address",
    emailPlaceholder: "you@example.com",
    company: "Company or brand",
    companyPlaceholder: "Your company name",
    projectType: "What type of project do you have?",
    projectTypes: [
      "Business Website",
      "Personal Website / Portfolio",
      "E-commerce Website",
      "UI/UX Design",
      "Web Development",
      "Other",
    ],
    services: "What do you need help with?",
    serviceOptions: [
      "Website Design",
      "Website Development",
      "UI/UX Design",
      "Website Redesign",
      "Ongoing Support",
    ],
    description: "Tell me about your project",
    descriptionPlaceholder: "What are you building? What is the main goal of this project?",
    budget: "Estimated budget",
    budgets: [
      "5–10 Million Toman",
      "10–20 Million Toman",
      "20–30 Million Toman",
      "30–40 Million Toman",
      "40–50 Million Toman",
      "Above 50 Million Toman",
      "Not sure yet",
    ],
    timeline: "When would you like to start?",
    timelines: [
      "As soon as possible",
      "Within a month",
      "In 1–3 months",
      "In 3–6 months",
      "Just exploring",
    ],
    extra: "Anything else I should know?",
    extraPlaceholder: "References, ideas, features, or anything else...",
    reviewTitle: "Take a final look.",
    reviewText: "Make sure everything looks right before continuing.",
    edit: "Edit",
    back: "Back",
    next: "Continue",
    submit: "Submit inquiry",
    successTitle: "Your inquiry has been submitted.",
    successText: "Thank you. I'll review your project details and get back to you soon.",
    validationName: "Please enter your name.",
    validationEmail: "Please enter a valid email address.",
    validationType: "Please select a project type.",
    validationServices: "Please select at least one service.",
    validationDescription: "Please describe your project.",
    footer: "Pixel Project — Web Studio",
    privacy: "Your information will only be used to discuss your project.",
    sections: ["About You", "Your Project", "Project Details"],
    noAnswer: "Not specified",
  },
  fa: {
    eyebrow: "فرم درخواست پروژه / ۱۴۰۵",
    title: "بیایید چیزی ارزشمند بسازیم.",
    intro: "کمی درباره پروژه‌ات بگو. این فرم کمک می‌کند نیازهایت را بهتر بشناسم و درباره نحوه همکاری صحبت کنیم.",
    step: "مرحله",
    of: "از",
    steps: ["درباره شما", "درباره پروژه", "جزئیات پروژه", "بازبینی"],
    required: "ضروری",
    optional: "اختیاری",
    name: "نام و نام خانوادگی",
    namePlaceholder: "نام کامل",
    email: "آدرس ایمیل",
    emailPlaceholder: "you@example.com",
    company: "نام شرکت یا برند",
    companyPlaceholder: "نام کسب‌وکار شما",
    projectType: "چه نوع پروژه‌ای در ذهن داری؟",
    projectTypes: [
      "وب‌سایت شرکتی یا تجاری",
      "وب‌سایت شخصی یا پورتفولیو",
      "فروشگاه اینترنتی",
      "طراحی UI/UX",
      "توسعه وب‌سایت",
      "سایر",
    ],
    services: "در چه زمینه‌ای به کمک نیاز داری؟",
    serviceOptions: [
      "طراحی وب‌سایت",
      "توسعه وب‌سایت",
      "طراحی UI/UX",
      "بازطراحی وب‌سایت",
      "پشتیبانی و توسعه مداوم",
    ],
    description: "کمی درباره پروژه توضیح بده",
    descriptionPlaceholder: "چه چیزی قرار است ساخته شود؟ هدف اصلی این پروژه چیست؟",
    budget: "بودجه تقریبی پروژه",
    budgets: [
      "۵ تا ۱۰ میلیون تومان",
      "۱۰ تا ۲۰ میلیون تومان",
      "۲۰ تا ۳۰ میلیون تومان",
      "۳۰ تا ۴۰ میلیون تومان",
      "۴۰ تا ۵۰ میلیون تومان",
      "بیشتر از ۵۰ میلیون تومان",
      "هنوز مطمئن نیستم",
    ],
    timeline: "چه زمانی قصد شروع پروژه را داری؟",
    timelines: [
      "در اولین فرصت",
      "تا یک ماه آینده",
      "یک تا سه ماه آینده",
      "سه تا شش ماه آینده",
      "فعلاً در حال بررسی هستم",
    ],
    extra: "نکته دیگری هست که بهتر است بدانم؟",
    extraPlaceholder: "ایده‌ها، نمونه‌های موردعلاقه، امکانات موردنیاز و هر نکته دیگری...",
    reviewTitle: "یک بار دیگر بررسی کنیم.",
    reviewText: "قبل از ادامه، اطلاعات واردشده را مرور کن.",
    edit: "ویرایش",
    back: "بازگشت",
    next: "ادامه",
    submit: "ثبت درخواست",
    successTitle: "درخواستت با موفقیت ثبت شد.",
    successText: "ممنون از اعتمادت. اطلاعات پروژه‌ات رو بررسی می‌کنم و به‌زودی باهات تماس می‌گیرم.",
    validationName: "لطفاً نام خود را وارد کن.",
    validationEmail: "لطفاً یک ایمیل معتبر وارد کن.",
    validationType: "لطفاً نوع پروژه را انتخاب کن.",
    validationServices: "لطفاً حداقل یک خدمت را انتخاب کن.",
    validationDescription: "لطفاً توضیح کوتاهی درباره پروژه بنویس.",
    footer: "Pixel Project — Web Studio",
    privacy: "اطلاعات شما فقط برای بررسی و گفتگو درباره پروژه استفاده می‌شود.",
    sections: ["درباره شما", "درباره پروژه", "جزئیات پروژه"],
    noAnswer: "مشخص نشده",
  },
};

export default function StartProjectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: routeLocale } = use(params);
  const locale: Locale = routeLocale === "fa" ? "fa" : "en";
  const t = content[locale];
  const isFa = locale === "fa";

  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<string[]>([]);
  const [notice, setNotice] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const direction = isFa ? "rtl" : "ltr";

  const update = (key: keyof FormData, value: string) => {
    setData((current) => ({ ...current, [key]: value }));
    setErrors([]);
    setNotice(false);
  };

  const toggleService = (service: string) => {
    setData((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));
    setErrors([]);
  };

  const validateStep = () => {
    const nextErrors: string[] = [];

    if (step === 0) {
      if (!data.name.trim()) nextErrors.push(t.validationName);

      if (
        !data.email.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
      ) {
        nextErrors.push(t.validationEmail);
      }
    }

    if (step === 1) {
      if (!data.projectType) nextErrors.push(t.validationType);
      if (data.services.length === 0) nextErrors.push(t.validationServices);
      if (!data.description.trim()) nextErrors.push(t.validationDescription);
    }

    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((current) => Math.min(current + 1, 3));
    setErrors([]);
    setNotice(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 0));
    setErrors([]);
    setNotice(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateStep()) return;

    setIsSubmitting(true);
    setNotice(false);
    setErrors([]);

    try {
      const response = await fetch("/api/start-project", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Submission failed.");
      }

      setNotice(true);
    } catch (error) {
      console.error("Form submission error:", error);

      setErrors([
        isFa
          ? "ارسال درخواست انجام نشد. لطفاً دوباره تلاش کن."
          : "Your inquiry could not be submitted. Please try again.",
      ]);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ---------- Design tokens ---------- */

  const eyebrow = "text-xs text-accent ltr:tracking-[0.2em]";

  const inputClass =
    "w-full rounded-2xl border border-ink/15 bg-bg px-5 py-4 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15";

  const chipBase =
    "inline-flex min-h-12 items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const chipOn = "border-accent bg-accent text-white";
  const chipOff = "border-ink/15 text-ink/75 hover:border-ink/45 hover:text-ink";

  const FieldLabel = ({
    children,
    optional = false,
  }: {
    children: React.ReactNode;
    optional?: boolean;
  }) => (
    <div className="mb-3 flex items-center justify-between gap-3">
      <label className="text-base font-medium text-ink">{children}</label>
      <span className="rounded-full bg-ink/5 px-3 py-1 text-xs text-muted">
        {optional ? t.optional : t.required}
      </span>
    </div>
  );

  const singleChoice = (
    key: "projectType" | "budget" | "timeline",
    options: string[],
    clearable = false
  ) => (
    <div className="flex flex-wrap gap-2.5" role="group">
      {options.map((item) => {
        const on = data[key] === item;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={on}
            onClick={() => update(key, clearable && on ? "" : item)}
            className={`${chipBase} ${on ? chipOn : chipOff}`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );

  const stepHeader = (index: number) => (
    <div className="mb-10">
      <p className={`mb-3 ${eyebrow}`}>0{index + 1} / {t.steps[index]}</p>
      <h2 className="font-display text-4xl leading-[1.4] md:text-5xl">
        {t.steps[index]}
      </h2>
    </div>
  );

  const reviewRow = (label: string, value: string) => (
    <div className="flex flex-col gap-1.5 border-b border-ink/10 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <span className="shrink-0 text-sm text-muted">{label}</span>
      <span className="whitespace-pre-line text-base leading-8 text-ink sm:max-w-[65%]">
        {value || t.noAnswer}
      </span>
    </div>
  );

  const reviewHeading = (index: number) => (
    <div className="mt-8 flex items-center justify-between border-b border-ink/25 pb-3 first:mt-0">
      <h3 className="font-display text-2xl">{t.sections[index]}</h3>
      <button
        type="button"
        onClick={() => setStep(index)}
        className="rounded-full border border-ink/20 px-4 py-1.5 text-xs transition-colors hover:border-accent hover:text-accent"
      >
        {t.edit}
      </button>
    </div>
  );

  return (
    <main
      dir={direction}
      className="min-h-screen bg-bg px-5 pb-24 pt-32 font-sans text-ink md:px-10 md:pt-44 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Intro */}
          <aside className="lg:sticky lg:top-32 lg:h-fit">
            <p className={`mb-6 ${eyebrow}`}>{t.eyebrow}</p>

            <h1 className="max-w-xl font-display text-5xl leading-[1.25] md:text-6xl lg:text-7xl">
              {t.title}
            </h1>

            <p className="mt-8 max-w-md text-base leading-[2.1] text-ink/70">
              {t.intro}
            </p>

            <p className="mt-14 hidden border-t border-ink/15 pt-5 text-sm text-muted lg:block">
              {t.footer}
            </p>
          </aside>

          {/* Form card */}
          <section className="min-w-0 rounded-[2rem] border border-ink/10 bg-ink/[0.025] p-5 sm:p-8 md:p-12">
            {/* Progress */}
            <div className="mb-12">
              <div className="mb-4 flex items-center justify-between text-sm text-muted">
                <span>
                  {t.step} 0{step + 1} {t.of} 04
                </span>
                <span className="text-ink">{t.steps[step]}</span>
              </div>

              <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                {t.steps.map((item, index) => (
                  <span
                    key={item}
                    className={`h-1 rounded-full transition-colors duration-500 ${
                      index <= step ? "bg-accent" : "bg-ink/10"
                    }`}
                  />
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Step 1 */}
              {step === 0 && (
                <div>
                  {stepHeader(0)}

                  <div className="space-y-8">
                    <div>
                      <FieldLabel>{t.name}</FieldLabel>
                      <input
                        className={inputClass}
                        value={data.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder={t.namePlaceholder}
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <FieldLabel>{t.email}</FieldLabel>
                      <input
                        className={inputClass}
                        type="email"
                        value={data.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder={t.emailPlaceholder}
                        autoComplete="email"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <FieldLabel optional>{t.company}</FieldLabel>
                      <input
                        className={inputClass}
                        value={data.company}
                        onChange={(e) => update("company", e.target.value)}
                        placeholder={t.companyPlaceholder}
                        autoComplete="organization"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 1 && (
                <div>
                  {stepHeader(1)}

                  <div className="space-y-10">
                    <div>
                      <FieldLabel>{t.projectType}</FieldLabel>
                      {singleChoice("projectType", t.projectTypes)}
                    </div>

                    <div>
                      <FieldLabel>{t.services}</FieldLabel>
                      <div className="flex flex-wrap gap-2.5" role="group">
                        {t.serviceOptions.map((service) => {
                          const checked = data.services.includes(service);

                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              aria-pressed={checked}
                              className={`${chipBase} ${checked ? chipOn : chipOff}`}
                            >
                              {checked && <span aria-hidden="true">✓</span>}
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <FieldLabel>{t.description}</FieldLabel>
                      <textarea
                        className={`${inputClass} min-h-40 resize-y leading-8`}
                        value={data.description}
                        onChange={(e) => update("description", e.target.value)}
                        placeholder={t.descriptionPlaceholder}
                        rows={5}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 2 && (
                <div>
                  {stepHeader(2)}

                  <div className="space-y-10">
                    <div>
                      <FieldLabel optional>{t.budget}</FieldLabel>
                      {singleChoice("budget", t.budgets, true)}
                    </div>

                    <div>
                      <FieldLabel optional>{t.timeline}</FieldLabel>
                      {singleChoice("timeline", t.timelines, true)}
                    </div>

                    <div>
                      <FieldLabel optional>{t.extra}</FieldLabel>
                      <textarea
                        className={`${inputClass} min-h-40 resize-y leading-8`}
                        value={data.extra}
                        onChange={(e) => update("extra", e.target.value)}
                        placeholder={t.extraPlaceholder}
                        rows={5}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {step === 3 && (
                <div>
                  <p className={`mb-3 ${eyebrow}`}>04 / {t.steps[3]}</p>
                  <h2 className="font-display text-4xl leading-[1.4] md:text-5xl">
                    {t.reviewTitle}
                  </h2>
                  <p className="mb-10 mt-4 text-base leading-8 text-ink/70">
                    {t.reviewText}
                  </p>

                  {reviewHeading(0)}
                  {reviewRow(t.name, data.name)}
                  {reviewRow(t.email, data.email)}
                  {reviewRow(t.company, data.company)}

                  {reviewHeading(1)}
                  {reviewRow(t.projectType, data.projectType)}
                  {reviewRow(t.services, data.services.join(isFa ? "، " : ", "))}
                  {reviewRow(t.description, data.description)}

                  {reviewHeading(2)}
                  {reviewRow(t.budget, data.budget)}
                  {reviewRow(t.timeline, data.timeline)}
                  {reviewRow(t.extra, data.extra)}

                  <p className="mt-8 text-sm leading-7 text-muted">{t.privacy}</p>
                </div>
              )}

              {/* Validation errors */}
              {errors.length > 0 && (
                <div
                  role="alert"
                  className="mt-8 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4"
                >
                  {errors.map((error) => (
                    <p key={error} className="text-sm leading-7 text-ink">
                      {error}
                    </p>
                  ))}
                </div>
              )}

              {/* Submission notice */}
              {notice && (
                <div
                  role="status"
                  className="mt-8 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-5"
                >
                  <h3 className="mb-2 font-display text-2xl">{t.successTitle}</h3>
                  <p className="text-base leading-8 text-ink/75">{t.successText}</p>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-12 flex items-center justify-between gap-4 border-t border-ink/15 pt-7">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={previousStep}
                    className="min-h-12 rounded-full px-4 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {isFa ? "→ " : "← "}
                    {t.back}
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="group flex min-h-14 items-center gap-6 rounded-full bg-ink px-8 text-sm text-bg transition-colors hover:bg-accent hover:text-white"
                  >
                    {t.next}
                    <span aria-hidden="true">{isFa ? "←" : "→"}</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting || notice}
                    className="flex min-h-14 items-center gap-6 rounded-full bg-accent px-8 text-sm text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {t.submit}
                    <span aria-hidden="true">{isFa ? "←" : "→"}</span>
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>

        <p className="mt-20 border-t border-ink/15 pt-6 text-sm text-muted lg:hidden">
          {t.footer}
        </p>
      </div>
    </main>
  );
}
