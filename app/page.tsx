import Link from "next/link";
import Latex from "react-latex-next";
import { CHAPTERS, chapterHref, sectionHref } from "./lib/curriculum";
import { CALCULATORS } from "./calculators/calculators";
import { ALL_LESSONS } from "./lib/lessons";

const FEATURED_CALCS = ["rref", "determinant", "inverse-matrix", "eigenvalues-eigenvectors"];

export default function Home() {
  const totalSections = CHAPTERS.reduce((n, c) => n + c.sections.length, 0);
  const totalProblems = Object.values(ALL_LESSONS).reduce((n, l) => n + l.problems.length, 0);
  const first = CHAPTERS[0];
  const calcs = FEATURED_CALCS.map((slug) => CALCULATORS.find((c) => c.slug === slug)).filter(
    (c): c is (typeof CALCULATORS)[number] => Boolean(c),
  );

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__text">
          <p className="eyebrow">Proof-first notes</p>
          <h1 className="hero__title">
            Understand <em>why</em> linear algebra works, not just how.
          </h1>
          <p className="lede">
            Short lessons, every theorem proved step by step, and practice problems that tell you
            right away if your answer is right. Start with row reduction and work up to the Spectral
            Theorem.
          </p>
          <div className="hero__actions">
            <Link href={sectionHref(first, first.sections[0])} className="btn btn--primary">
              Start with Chapter 1
            </Link>
            <Link href="/calculators" className="btn">
              Open the calculators
            </Link>
          </div>
          <p className="hero__meta muted">
            {CHAPTERS.length} chapters · {totalSections} lessons · {totalProblems} practice problems ·{" "}
            {CALCULATORS.length} calculators
          </p>
        </div>

        <figure className="hero__figure" aria-hidden="true">
          <div className="hero__card">
            <span className="hero__cardLabel">Theorem</span>
            <div className="hero__math">
              <Latex>{"$$A\\mathbf{x} = \\mathbf{b} \\iff \\mathbf{b} \\in \\operatorname{Col} A$$"}</Latex>
            </div>
          </div>
          <div className="hero__card hero__card--offset">
            <span className="hero__cardLabel">Rank Theorem</span>
            <div className="hero__math">
              <Latex>{"$$\\operatorname{rank} A + \\dim \\operatorname{Nul} A = n$$"}</Latex>
            </div>
          </div>
        </figure>
      </section>

      <section className="home__chapters" aria-labelledby="chapters-h">
        <h2 id="chapters-h" className="section-title">
          Chapters
        </h2>
        <ol className="chapter-grid">
          {CHAPTERS.map((chapter) => (
            <li key={chapter.slug} className="chapter-card">
              <Link href={chapterHref(chapter)} className="chapter-card__link">
                <span className="chapter-card__num">{String(chapter.number).padStart(2, "0")}</span>
                <h3 className="chapter-card__title">{chapter.title}</h3>
                <p className="chapter-card__blurb">{chapter.blurb}</p>
                <span className="chapter-card__count">
                  {chapter.sections.length} sections <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="home__calcs" aria-labelledby="calcs-h">
        <div className="home__calcsHead">
          <h2 id="calcs-h" className="section-title">
            Check your work
          </h2>
          <Link href="/calculators">All calculators →</Link>
        </div>
        <ul className="calc-chips">
          {calcs.map((c) => (
            <li key={c.slug}>
              <Link href={`/calculators/${c.slug}`} className="calc-chip">
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
