// /app/components/SectionPage.tsx
//
// Server component for every section route. Each section's page.tsx is a
// two-liner that names its chapter + section slug; titles, links, and the
// DB lookup all come from the curriculum map.

import type { Metadata } from "next";
import Link from "next/link";
import Latex from "react-latex-next";
import getProofs from "@/app/services/theoremServices";
import { chapterHref, getSection } from "@/app/lib/curriculum";
import { getLesson } from "@/app/lib/lessons";
import TheoremBlock from "./TheoremBlock";
import LessonView from "./LessonView";
import Practice, { type ClientProblem } from "./Practice";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://learnlinearalgebra.com";

export function sectionMetadata(chapterSlug: string, sectionSlug: string): Metadata {
  const { chapter, section } = getSection(chapterSlug, sectionSlug);
  const url = `/${chapter.slug}/${section.slug}`;
  const description = `A short lesson, theorems with step-by-step proofs, and practice problems for ${section.title}, from ${chapter.title}.`;
  return {
    title: section.title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${section.title} | Learn Linear Algebra`, description },
  };
}

export default async function SectionPage({
  chapter: chapterSlug,
  section: sectionSlug,
}: {
  chapter: string;
  section: string;
}) {
  const { chapter, section, index, prev, next } = getSection(chapterSlug, sectionSlug);
  const theorems = await getProofs(section.dbSection);
  const label = `${chapter.number}.${index + 1}`;
  const lesson = getLesson(section.slug);
  // verify() is a build-time check and can't be sent to the browser.
  const problems: ClientProblem[] = (lesson?.problems ?? []).map(({ verify: _v, ...p }) => p);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: chapter.title, item: `${SITE_URL}${chapterHref(chapter)}` },
      { "@type": "ListItem", position: 2, name: section.title, item: `${SITE_URL}/${chapter.slug}/${section.slug}` },
    ],
  };

  return (
    <article className="lesson">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <nav aria-label="Breadcrumb" className="crumbs">
        <Link href={chapterHref(chapter)}>
          Chapter {chapter.number}: {chapter.shortTitle}
        </Link>
      </nav>

      <header className="lesson__head">
        <p className="eyebrow">Section {label}</p>
        <h1>{section.title}</h1>
        {lesson ? (
          <p className="lede">
            <Latex>{lesson.summary}</Latex>
          </p>
        ) : null}
        <nav className="jump" aria-label="On this page">
          {lesson ? <a href="#lesson">Lesson</a> : null}
          <a href="#theorems">
            Theorems <span className="jump__n">{theorems.length}</span>
          </a>
          {problems.length ? (
            <a href="#practice">
              Practice <span className="jump__n">{problems.length}</span>
            </a>
          ) : null}
        </nav>
      </header>

      {lesson ? (
        <section id="lesson" className="part" aria-labelledby="lesson-h">
          <h2 id="lesson-h" className="part__title">
            Lesson
          </h2>
          <LessonView lesson={lesson} />
        </section>
      ) : null}

      <section id="theorems" className="part" aria-labelledby="theorems-h">
        <h2 id="theorems-h" className="part__title">
          Theorems and proofs
        </h2>
        {theorems.length === 0 ? (
          <p className="muted">Theorems for this section are on the way.</p>
        ) : (
          <div className="lesson__body">
            {theorems.map((t, i) => (
              <TheoremBlock
                key={t.theorem_id ?? i}
                number={`${label}.${i + 1}`}
                name={t.theorem_name}
                statement={t.theorem}
                proof={t.proof_content}
              />
            ))}
          </div>
        )}
      </section>

      {problems.length ? (
        <section id="practice" className="part" aria-labelledby="practice-h">
          <h2 id="practice-h" className="part__title">
            Practice
          </h2>
          <p className="muted part__intro">
            Type your answer and press Check. Fractions like 3/4 and decimals both work.
          </p>
          <Practice section={`${chapter.slug}/${section.slug}`} problems={problems} />
        </section>
      ) : null}

      <nav className="pager" aria-label="Section navigation">
        {prev ? (
          <Link href={prev.href} className="pager__link pager__link--prev" rel="prev">
            <span className="pager__dir">Previous · {prev.label}</span>
            <span className="pager__title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={next.href} className="pager__link pager__link--next" rel="next">
            <span className="pager__dir">Next · {next.label}</span>
            <span className="pager__title">{next.title}</span>
          </Link>
        ) : (
          <Link href="/calculators" className="pager__link pager__link--next">
            <span className="pager__dir">You finished the notes</span>
            <span className="pager__title">Try the calculators</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
