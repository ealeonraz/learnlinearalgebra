// /app/components/ChapterPage.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getLesson } from "@/app/lib/lessons";
import { CHAPTERS, chapterHref, getChapter, sectionHref } from "@/app/lib/curriculum";

export function chapterMetadata(slug: string): Metadata {
  const chapter = getChapter(slug);
  const url = chapterHref(chapter);
  return {
    title: chapter.title,
    description: chapter.blurb,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${chapter.title} | Learn Linear Algebra`, description: chapter.blurb },
  };
}

export default function ChapterPage({ slug }: { slug: string }) {
  const chapter = getChapter(slug);
  const next = CHAPTERS.find((c) => c.number === chapter.number + 1);

  return (
    <div className="chapter">
      <header className="chapter__head">
        <p className="eyebrow">Chapter {chapter.number}</p>
        <h1>{chapter.title}</h1>
        <p className="lede">{chapter.blurb}</p>
      </header>

      <ol className="toc">
        {chapter.sections.map((s, i) => (
          <li key={s.slug}>
            <Link href={sectionHref(chapter, s)} className="toc__row">
              <span className="toc__num">
                {chapter.number}.{i + 1}
              </span>
              <span className="toc__title">
                {s.title}
                {getLesson(s.slug) ? (
                  <span className="toc__meta">Lesson · {getLesson(s.slug)!.problems.length} practice problems</span>
                ) : null}
              </span>
              <span className="toc__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {next ? (
        <p className="chapter__next muted">
          Up next: <Link href={chapterHref(next)}>Chapter {next.number}, {next.title}</Link>
        </p>
      ) : null}
    </div>
  );
}
