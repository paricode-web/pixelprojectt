
"use client";

import { use, useState, type FormEvent } from "react";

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
      "Under $500",
      "$500 – $1,000",
      "$1,000 – $2,500",
      "$2,500 – $5,000",
      "$5,000+",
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
      "کمتر از ۵۰۰ دلار",
      "۵۰۰ تا ۱۰۰۰ دلار",
      "۱۰۰۰ تا ۲۵۰۰ دلار",
      "۲۵۰۰ تا ۵۰۰۰ دلار",
      "بیشتر از ۵۰۰۰ دلار",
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
  const FieldLabel = ({
    children,
    optional = false,
  }: {
    children: React.ReactNode;
    optional?: boolean;
  }) => (
    <div className="mb-3 flex items-center justify-between gap-3">
      <label className="text-sm font-medium text-ink">{children}</label>
      <span className="text-[11px] text-muted">
        {optional ? t.optional : t.required}
      </span>
    </div>
  );

  const inputClass =
    "w-full rounded-none border-b border-ink/25 bg-transparent px-0 py-4 text-base text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

  const selectClass =
    "w-full appearance-none rounded-none border-b border-ink/25 bg-transparent px-0 py-4 text-base text-ink outline-none transition-colors focus:border-accent";

  const reviewRow = (label: string, value: string) => (
    <div className="flex flex-col gap-2 border-b border-ink/10 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <span className="shrink-0 text-sm text-muted">{label}</span>
      <span className="text-sm leading-7 text-ink sm:max-w-[65%]">
        {value || t.noAnswer}
      </span>
    </div>
  );

  return (
    <main
      dir={direction}
      className="min-h-screen bg-bg px-5 pb-20 pt-32 text-ink md:px-12 md:pt-40 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-28">
          {/* Intro */}
          <aside className="lg:sticky lg:top-32 lg:h-fit">
            <p className="mb-6 text-[11px] tracking-[0.2em] text-accent">
              {t.eyebrow}
            </p>

            <h1 className="max-w-xl font-display text-5xl leading-[1.25] md:text-6xl lg:text-7xl">
              {t.title}
            </h1>

            <p className="mt-8 max-w-md text-sm leading-8 text-muted md:text-base">
              {t.intro}
            </p>

            <div className="mt-14 hidden border-t border-ink/15 pt-5 lg:block">
              <p className="text-xs text-muted">{t.footer}</p>
            </div>
          </aside>

          {/* Form */}
          <section className="min-w-0">
            {/* Progress */}
            <div className="mb-12">
              <div className="mb-5 flex items-center justify-between text-xs text-muted">
                <span>
                  {t.step} 0{step + 1} {t.of} 04
                </span>
                <span>{Math.round(((step + 1) / 4) * 100)}%</span>
              </div>

              <div className="h-[2px] w-full bg-ink/10">
                <div
                  className="h-full bg-accent transition-all duration-500"
                  style={{ width: `${((step + 1) / 4) * 100}%` }}
                />
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {t.steps.map((item, index) => (
                  <div
                    key={item}
                    className={`text-[10px] leading-5 transition-colors sm:text-xs ${
                      index <= step ? "text-ink" : "text-muted/60"
                    }`}
                  >
                    <span
                      className={`mb-2 block h-1 w-full ${
                        index <= step ? "bg-accent" : "bg-ink/10"
                      }`}
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1 */}
              {step === 0 && (
                <div className="animate-in fade-in duration-500">
                  <p className="mb-3 text-xs tracking-widest text-accent">
                    01 / {t.steps[0]}
                  </p>
                  <h2 className="mb-10 font-display text-3xl md:text-4xl">
                    {t.steps[0]}
                  </h2>

                  <div className="space-y-9">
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
                  <p className="mb-3 text-xs tracking-widest text-accent">
                    02 / {t.steps[1]}
                  </p>
                  <h2 className="mb-10 font-display text-3xl md:text-4xl">
                    {t.steps[1]}
                  </h2>

                  <div className="space-y-10">
                    <div>
                      <FieldLabel>{t.projectType}</FieldLabel>
                      <select
                        className={selectClass}
                        value={data.projectType}
                        onChange={(e) => update("projectType", e.target.value)}
                      >
                        <option value="" disabled>
                          {isFa ? "انتخاب نوع پروژه" : "Select project type"}
                        </option>
                        {t.projectTypes.map((item) => (
                          <option key={item} value={item} className="bg-bg">
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <FieldLabel>{t.services}</FieldLabel>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {t.serviceOptions.map((service) => {
                          const checked = data.services.includes(service);

                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              aria-pressed={checked}
                              className={`flex min-h-14 items-center justify-between gap-3 border px-4 py-3 text-start text-sm transition-colors ${
                                checked
                                  ? "border-accent bg-accent/5 text-ink"
                                  : "border-ink/15 text-muted hover:border-ink/50"
                              }`}
                            >
                              <span>{service}</span>
                              <span
                                className={`flex size-4 shrink-0 items-center justify-center border text-[10px] ${
                                  checked
                                    ? "border-accent bg-accent text-white"
                                    : "border-ink/30"
                                }`}
                              >
                                {checked ? "✓" : ""}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <FieldLabel>{t.description}</FieldLabel>
                      <textarea
                        className={`${inputClass} min-h-36 resize-y leading-8`}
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
                  <p className="mb-3 text-xs tracking-widest text-accent">
                    03 / {t.steps[2]}
                  </p>
                  <h2 className="mb-10 font-display text-3xl md:text-4xl">
                    {t.steps[2]}
                  </h2>

                  <div className="space-y-10">
                    <div>
                      <FieldLabel optional>{t.budget}</FieldLabel>
                      <select
                        className={selectClass}
                        value={data.budget}
                        onChange={(e) => update("budget", e.target.value)}
                      >
                        <option value="" className="bg-bg">
                          {t.noAnswer}
                        </option>
                        {t.budgets.map((item) => (
                          <option key={item} value={item} className="bg-bg">
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <FieldLabel optional>{t.timeline}</FieldLabel>
                      <select
                        className={selectClass}
                        value={data.timeline}
                        onChange={(e) => update("timeline", e.target.value)}
                      >
                        <option value="" className="bg-bg">
                          {t.noAnswer}
                        </option>
                        {t.timelines.map((item) => (
                          <option key={item} value={item} className="bg-bg">
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <FieldLabel optional>{t.extra}</FieldLabel>
                      <textarea
                        className={`${inputClass} min-h-36 resize-y leading-8`}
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
                  <p className="mb-3 text-xs tracking-widest text-accent">
                    04 / {t.steps[3]}
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl">
                    {t.reviewTitle}
                  </h2>
                  <p className="mb-8 mt-4 text-sm leading-7 text-muted">
                    {t.reviewText}
                  </p>

                  <div className="border-t border-ink/15">
                    <div className="flex items-center justify-between border-b border-ink/10 py-4">
                      <h3 className="text-sm font-medium">{t.sections[0]}</h3>
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="text-xs text-accent hover:underline"
                      >
                        {t.edit}
                      </button>
                    </div>
                    {reviewRow(t.name, data.name)}
                    {reviewRow(t.email, data.email)}
                    {reviewRow(t.company, data.company)}

                    <div className="flex items-center justify-between border-b border-ink/10 py-4">
                      <h3 className="text-sm font-medium">{t.sections[1]}</h3>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs text-accent hover:underline"
                      >
                        {t.edit}
                      </button>
                    </div>
                    {reviewRow(t.projectType, data.projectType)}
                    {reviewRow(t.services, data.services.join("، "))}
                    {reviewRow(t.description, data.description)}

                    <div className="flex items-center justify-between border-b border-ink/10 py-4">
                      <h3 className="text-sm font-medium">{t.sections[2]}</h3>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs text-accent hover:underline"
                      >
                        {t.edit}
                      </button>
                    </div>
                    {reviewRow(t.budget, data.budget)}
                    {reviewRow(t.timeline, data.timeline)}
                    {reviewRow(t.extra, data.extra)}
                  </div>

                  <p className="mt-8 text-xs leading-7 text-muted">
                    {t.privacy}
                  </p>
                </div>
              )}

              {/* Validation errors */}
              {errors.length > 0 && (
                <div
                  role="alert"
                  className="mt-8 border-s-2 border-accent bg-accent/5 px-4 py-3"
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
                  className="mt-8 border-s-2 border-accent bg-accent/5 px-4 py-5"
                >
                  <h3 className="mb-2 text-sm font-medium">{t.successTitle}</h3>
                  <p className="text-sm leading-7 text-muted">{t.successText}</p>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-12 flex items-center justify-between gap-4 border-t border-ink/15 pt-7">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={previousStep}
                    className="text-sm text-muted transition-colors hover:text-ink"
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
                    className="group flex items-center gap-8 bg-ink px-6 py-4 text-sm text-bg transition-colors hover:bg-accent"
                  >
                    {t.next}
                    <span className="transition-transform group-hover:translate-x-1">
                      {isFa ? "←" : "→"}
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="group flex items-center gap-8 bg-accent px-6 py-4 text-sm text-white transition-colors hover:bg-ink"
                  >
                    {t.submit}
                    <span>{isFa ? "←" : "→"}</span>
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>

        <div className="mt-20 border-t border-ink/15 pt-6 lg:hidden">
          <p className="text-xs text-muted">{t.footer}</p>
        </div>
      </div>
    </main>
  );
}

