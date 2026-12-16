
export type ProjectFeature = {
  fa: string;
  en: string;
};

export type Project = {
  slug: string;
  name: string;
  category: {
    fa: string;
    en: string;
  };
  tag: {
    fa: string;
    en: string;
  };
  intro: {
    fa: string;
    en: string;
  };
  description: {
    fa: string;
    en: string;
  };
  features: ProjectFeature[];
  image: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "sayeh-art",
    name: "Sayeh Art",
    category: {
      fa: "وب‌سایت فروشگاهی محصولات هنری",
      en: "Art Products E-commerce Website",
    },
    tag: {
      fa: "فروشگاه آنلاین",
      en: "E-commerce",
    },
    intro: {
      fa: "یک فروشگاه آنلاین برای معرفی و فروش محصولات هنری، با ساختاری منعطف برای مدیریت مجموعه‌ای گسترده از محصولات.",
      en: "An online store designed to showcase and sell art products, with a flexible structure for managing a large product catalog.",
    },
    description: {
      fa: "هدف پروژه سایه ایجاد تجربه‌ای ساده و قابل اعتماد برای خرید محصولات هنری بود. ساختار فروشگاه به شکلی طراحی شده که مدیریت محصولات، سفارش‌ها و کاربران از طریق پنل مدیریت امکان‌پذیر باشد.",
      en: "The goal of Sayeh Art was to create a simple and reliable shopping experience for art products. The store structure supports product, order, and user management through an administration panel.",
    },
    features: [
      {
        fa: "امکان افزودن و مدیریت بیش از ۱۰۰۰ محصول",
        en: "Add and manage 1,000+ products",
      },
      {
        fa: "سبد خرید و ثبت سفارش",
        en: "Shopping cart and order placement",
      },
      {
        fa: "پرداخت آنلاین",
        en: "Online payment",
      },
      {
        fa: "سیستم احراز هویت کاربران",
        en: "User authentication",
      },
      {
        fa: "پنل مدیریت محصولات و سفارش‌ها",
        en: "Product and order administration panel",
      },
    ],
    image: "/images/sayeh-project.png",
    year: "2026",
  },
  {
    slug: "kabir-lastik",
    name: "Kabir Lastik",
    category: {
      fa: "وب‌سایت شرکتی و صنعتی",
      en: "Industrial Corporate Website",
    },
    tag: {
      fa: "وب‌سایت شرکتی",
      en: "Corporate",
    },
    intro: {
      fa: "وب‌سایتی برای معرفی یک کارخانه صنعتی، محصولات، خدمات و تاریخچه فعالیت مجموعه.",
      en: "A corporate website introducing an industrial factory, its products, services, and company history.",
    },
    description: {
      fa: "در پروژه کبیر لاستیک تمرکز بر ساخت یک حضور دیجیتال حرفه‌ای برای یک مجموعه صنعتی است. وب‌سایت به مخاطبان کمک می‌کند با محصولات، خدمات و پیشینه کارخانه آشنا شوند.",
      en: "Kabir Lastik focuses on creating a professional digital presence for an industrial company. The website helps visitors explore its products, services, and company background.",
    },
    features: [
      {
        fa: "معرفی خدمات و محصولات کارخانه",
        en: "Factory products and services",
      },
      {
        fa: "نمایش تاریخچه و مسیر فعالیت کارخانه",
        en: "Company history and milestones",
      },
      {
        fa: "دسته‌بندی و معرفی محصولات",
        en: "Organized product categories",
      },
      {
        fa: "معرفی هویت و اطلاعات مجموعه",
        en: "Company profile and information",
      },
    ],
    image: "/images/kabir.png",
    year: "2026",
  },
  {
    slug: "poliscope",
    name: "Poliscope",
    category: {
      fa: "وب‌سایت خبری و تحلیلی",
      en: "News & Editorial Platform",
    },
    tag: {
      fa: "رسانه خبری",
      en: "News Platform",
    },
    intro: {
      fa: "یک پلتفرم خبری و تحلیلی برای انتشار اخبار، مقاله‌ها، یادداشت‌ها و دیدگاه‌های تخصصی.",
      en: "A news and editorial platform for publishing articles, reports, opinion pieces, and specialized analysis.",
    },
    description: {
      fa: "پلی‌اسکوپ با هدف ایجاد بستری برای انتشار و دسته‌بندی محتوای خبری و تحلیلی طراحی شده است. ساختار مدیریت محتوا امکان انتشار و سازمان‌دهی مطالب در موضوعات مختلف را فراهم می‌کند.",
      en: "Poliscope is designed as a platform for publishing and organizing news and editorial content. Its content management structure supports articles and analysis across different topics.",
    },
    features: [
      {
        fa: "پنل مدیریت محتوا",
        en: "Content management panel",
      },
      {
        fa: "امکان افزودن و انتشار مقاله‌ها",
        en: "Create and publish articles",
      },
      {
        fa: "انتشار یادداشت‌ها و دست‌نوشته‌ها",
        en: "Publish opinion pieces and notes",
      },
      {
        fa: "انتشار تحلیل‌های سیاسی و اجتماعی",
        en: "Political and social analysis",
      },
      {
        fa: "دسته‌بندی موضوعی مطالب",
        en: "Topic-based content categories",
      },
    ],
    image: "/images/poliscope.png",
    year: "2026",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
