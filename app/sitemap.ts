// /app/sitemap.ts
//
// Built from the curriculum map, so every URL here is a real route. (The old
// version built proof URLs from DB section/theorem names, which all 404'd.)
import type { MetadataRoute } from "next";
import { CALCULATORS } from "./calculators/calculators";
import { CHAPTERS, chapterHref, sectionHref } from "./lib/curriculum";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://learnlinearalgebra.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly",
  ) => ({ url: new URL(path, SITE_URL).toString(), lastModified: now, changeFrequency, priority });

  return [
    entry("/", 1, "weekly"),
    entry("/calculators", 0.8, "weekly"),
    ...CHAPTERS.map((c) => entry(chapterHref(c), 0.8, "weekly")),
    ...CHAPTERS.flatMap((c) => c.sections.map((s) => entry(sectionHref(c, s), 0.7))),
    ...CALCULATORS.map((calc) => entry(`/calculators/${calc.slug}`, 0.6)),
  ];
}
