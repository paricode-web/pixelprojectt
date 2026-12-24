import type { MetadataRoute } from "next";
import { locales } from "@/content/dictionary";
import { projects } from "@/content/projects";

const siteUrl = "https://pixelprojecte.ir";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/contact",
    "/projects",
    "/start-project",
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: {
          "fa-IR": `${siteUrl}/fa${path}`,
          en: `${siteUrl}/en${path}`,
          "x-default": `${siteUrl}/fa${path}`,
        },
      },
    })),
  );
}
