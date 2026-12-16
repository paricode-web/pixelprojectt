export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

const en = {
  brand: "Pixel Project",
  badge: "Web Studio",
  nav: { work: "Work", studio: "Studio", contact: "Contact", menu: "Menu", close: "Close", theme: "Toggle theme", language: "Language", soon: "soon" },
  hero: { lines: ["We Design.", "We Develop.", "We Make It Work."] },
  cta: { start: "Start a project", work: "See our work", services: "Explore services", all: "View all projects", case: "Case study" },
  about: {
    title: "About Pixel Project",
    teaser: {
      title: "A small studio in Tehran",
      text: "Pixel Project is a small web design and development studio based in Tehran.",
    },
    lead: "Good websites start with understanding what they need to do.",
    paragraphs: [
      "Pixel Project is a small web design and development studio based in Tehran.",
      "We work with individuals, brands and businesses to create websites that fit their goals and the people who use them.",
      "Our work brings interface design and frontend development together. From the first layout to the final implementation, we pay attention to how a website looks, how it works and how easy it is to use.",
      "Every project is a chance to solve a different problem, make thoughtful decisions and build something useful.",
    ],
  },
  services: {
    title: "Services.",
    side: "Pixel Project — Selected Services",
    year: "(2026)",
    noun: "[noun]",
    definition: "The craft of building websites and interfaces that feel calm, considered, and made to last.",
    items: [
      { name: "Web Development", note: "Frontend · Code" },
      { name: "UI/UX Design", note: "Interface · Figma" },
      { name: "Business Websites", note: "Companies · Brands" },
      { name: "Personal Websites", note: "Portfolios · People" },
    ],
    quote: "“Design that feels like it was always there.”",
    meta: "Tehran — 2026 · Next.js / Figma / Tailwind",
  },
  projects: {
    title: "A few things we've worked on",
    items: [
      { id: "sayeh", name: "Sayeh Art", image: "/images/sayeh1.jpg", text: "Website for an art brand where the artwork leads and the interface stays out of the way." },
      { id: "poliscope", name: "Poliscope", image: "/images/poliscope1.jpg", text: "Persian news website with a full Figma identity (logo, colors, typography) carried into code as design tokens." },
      { id: "kabir", name: "Kabir Lastik Varna", image: "/images/kabir1.jpg", text: "Corporate website for an industrial rubber manufacturer, built around a navy and bronze identity." },
    ],
  },
  why: {
    title: "Why Pixel Project?",
    side: "Pixel Project — Why us",
    reasons: [
      ["Design and code in one place", "One small team from sketch to deploy — no handoff gaps."],
      ["A project built around your needs", "No templates, no recycled layouts. Every site starts from your goals."],
      ["A practical approach to technology", "Tools chosen for the job, not for the trend."],
      ["Care in the details", "Spacing, type, motion — the small things people feel."],
      ["Direct communication", "You talk to the person who builds it. Clear, honest, on time."],
    ],
    quote: "“We build the way we’d want it built for us.”",
    meta: "Tehran — 2026 · Design & Logic",
  },
  contact: {
    title: "Let's work together",
    question: "Have a project in mind?",
    ask: "Tell us a little about it.",
    text: "Whether you're starting a new business website or need a portfolio to present your work, let's talk about your ideas and project requirements.",
  },
  sayeh: {
    back: "Back to projects",
    rows: [
      { label: "Role", text: "Design-to-code, development and deployment, working from the brand's Figma system." },
      { label: "Problem", text: "An art brand needs its images to carry the page, but large images are exactly what makes sites slow." },
      { label: "Approach", text: "Minimal UI, image-first layout", list: [
        "Every extra element competes with the artwork, so the layout uses restrained type and generous space.",
        "Trade-off: fewer interface effects, in exchange for a calmer page where the work is the focus.",
      ] },
      { label: "Challenge", text: "Keeping high-quality visuals sharp without hurting load time or causing layout shift." },
    ],
  },
};

export type Dictionary = typeof en;

const fa: Dictionary = {
  brand: "پیکسل پروژه",
  badge: "استودیو وب",
  nav: { work: "کارها", studio: "استودیو", contact: "تماس", menu: "منو", close: "بستن", theme: "تغییر پوسته", language: "زبان", soon: "به‌زودی" },
  hero: { lines: ["طراحی می‌کنیم.", "توسعه می‌دهیم.", "راه می‌اندازیم."] },
  cta: { start: "شروع پروژه", work: "دیدن نمونه‌کارها", services: "مشاهده‌ی خدمات", all: "همه‌ی پروژه‌ها", case: "مطالعه‌ی پروژه" },
  about: {
    title: "درباره‌ی پیکسل پروژه",
    teaser: {
      title: "یک استودیوی کوچک در تهران",
      text: "پیکسل پروژه یک استودیوی کوچک طراحی و توسعه‌ی وب در تهران است.",
    },
    lead: "وب‌سایت خوب با فهمیدن این شروع می‌شود که باید چه کاری انجام دهد.",
    paragraphs: [
      "پیکسل پروژه یک استودیوی کوچک طراحی و توسعه‌ی وب در تهران است.",
      "با افراد، برندها و کسب‌وکارها کار می‌کنیم تا وب‌سایت‌هایی بسازیم که با هدف‌هایشان و با مردمی که از آن‌ها استفاده می‌کنند جور باشد.",
      "کار ما طراحی رابط و توسعه‌ی فرانت‌اند را کنار هم می‌آورد. از اولین چیدمان تا پیاده‌سازی نهایی، به این توجه می‌کنیم که وب‌سایت چطور دیده می‌شود، چطور کار می‌کند و استفاده از آن چقدر ساده است.",
      "هر پروژه فرصتی است برای حل یک مسئله‌ی متفاوت، گرفتن تصمیم‌های سنجیده و ساختن چیزی مفید.",
    ],
  },
  services: {
    title: "خدمات.",
    side: "پیکسل پروژه — خدمات منتخب",
    year: "(۱۴۰۵)",
    noun: "[اسم]",
    definition: "هنر ساختن وب‌سایت‌ها و رابط‌هایی آرام، سنجیده و ماندگار.",
    items: [
      { name: "توسعه‌ی وب", note: "فرانت‌اند · کد" },
      { name: "طراحی رابط و تجربه‌ی کاربری", note: "رابط کاربری · فیگما" },
      { name: "وب‌سایت کسب‌وکار", note: "شرکت‌ها · برندها" },
      { name: "وب‌سایت شخصی", note: "نمونه‌کار · افراد" },
    ],
    quote: "«طراحی‌ای که انگار همیشه همان‌جا بوده.»",
    meta: "تهران — ۱۴۰۵",
  },
  projects: {
    title: "بخشی از کارهای ما",
    items: [
      { id: "sayeh", name: "سایه", image: "/images/sayeh1.jpg", text: "وب‌سایتی برای یک برند هنری؛ جایی که اثر هنری حرف اول را می‌زند و رابط کاربری مزاحمش نمی‌شود." },
      { id: "poliscope", name: "پولیسکوپ", image: "/images/poliscope1.jpg", text: "وب‌سایت خبری فارسی با هویت بصری کامل در فیگما (لوگو، رنگ و تایپوگرافی) که با همان دقت در سایت پیاده شده است." },
      { id: "kabir", name: "کبیر لاستیک وارنا", image: "/images/kabir1.jpg", text: "وب‌سایت شرکتی برای یک تولیدکننده‌ی قطعات لاستیکی صنعتی، با هویتی بر پایه‌ی سرمه‌ای و برنزی." },
    ],
  },
  why: {
    title: "چرا پیکسل پروژه؟",
    side: "پیکسل پروژه — چرا ما",
    reasons: [
      ["طراحی و کدنویسی، یک‌جا", "از طرح اولیه تا انتشار در یک تیم؛ بدون جاافتادن چیزی در مسیر."],
      ["پروژه‌ای بر اساس نیاز شما", "بدون قالب آماده و طرح تکراری. هر سایت از هدف‌های شما شروع می‌شود."],
      ["نگاه کاربردی به فناوری", "ابزار را بر اساس نیاز کار انتخاب می‌کنیم، نه مُد روز."],
      ["دقت در جزئیات", "فاصله‌ها، حروف، حرکت؛ همان ریزه‌کاری‌هایی که حس می‌شوند."],
      ["ارتباط مستقیم", "مستقیم با سازنده‌ی سایتتان صحبت می‌کنید؛ شفاف، صادقانه و به‌موقع."],
    ],
    quote: "«همان‌طور می‌سازیم که دوست داریم برای خودمان ساخته شود.»",
    meta: "تهران — ۱۴۰۵ · طراحی و منطق",
  },
  contact: {
    title: "بیایید با هم کار کنیم",
    question: "پروژه‌ای در ذهن دارید؟",
    ask: "کمی درباره‌اش برایمان بگویید.",
    text: "چه بخواهید برای کسب‌وکار تازه‌تان سایت بسازید، چه برای معرفی کارهایتان به نمونه‌کار نیاز داشته باشید، درباره‌ی ایده‌ها و نیازهای پروژه با هم گفت‌وگو کنیم.",
  },
  sayeh: {
    back: "بازگشت به پروژه‌ها",
    rows: [
      { label: "نقش ما", text: "تبدیل طراحی به کد، توسعه و انتشار، بر پایه‌ی سیستم طراحی برند در فیگما." },
      { label: "مسئله", text: "یک برند هنری می‌خواهد تصویرها بار صفحه را به دوش بکشند، اما تصویرهای بزرگ همان چیزی هستند که سایت را کند می‌کنند." },
      { label: "رویکرد", text: "رابط کم‌حرف، چیدمان تصویرمحور", list: [
        "هر عنصر اضافه با اثر هنری رقابت می‌کند؛ پس تایپوگرافی آرام است و فضای خالی زیاد.",
        "بده‌بستان: جلوه‌های کمتر در رابط، در عوض صفحه‌ای آرام‌تر که تمرکزش روی اثر است.",
      ] },
      { label: "چالش", text: "حفظ کیفیت تصویرها بدون کند شدن بارگذاری یا پرش چیدمان." },
    ],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fa };