// /app/calculators/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, CALC_CATEGORIES } from "./calculators";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://learnlinearalgebra.com";

export const metadata: Metadata = {
  title: "Linear Algebra Calculators",
  description:
    "Free linear algebra calculators: matrix multiplication, determinant, inverse, RREF, eigenvalues, dot and cross products, projection, magnitude, linear independence, and basis. All of them run instantly in your browser.",
  keywords: [
    "linear algebra calculator",
    "matrix calculator",
    "vector calculator",
    "determinant calculator",
    "rref calculator",
    "eigenvalue calculator",
  ],
  alternates: { canonical: "/calculators" },
  openGraph: {
    type: "website",
    url: "/calculators",
    title: "Linear Algebra Calculators | Learn Linear Algebra",
    description:
      "A free suite of matrix and vector calculators: determinant, inverse, RREF, eigenvalues, dot/cross product, projection, and more.",
  },
};

export default function CalculatorsHub() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Linear Algebra Calculators",
    itemListElement: CALCULATORS.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${SITE_URL}/calculators/${c.slug}`,
    })),
  };

  return (
    <div className="calc-hub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      <header className="calc-hub__head">
        <h1>Linear Algebra Calculators</h1>
        <p className="muted">
          A free suite of matrix and vector tools that run entirely in your browser. No sign-up,
          nothing sent to a server. Use them to check homework, explore examples, and build
          intuition alongside the{" "}
          <Link href="/">proof-first lessons</Link>.
        </p>
      </header>

      {CALC_CATEGORIES.map((category) => (
        <section key={category} className="calc-hub__section" aria-label={category}>
          <h2>{category}</h2>
          <div className="calc-card-grid">
            {CALCULATORS.filter((c) => c.category === category).map((c) => (
              <Link key={c.slug} href={`/calculators/${c.slug}`} className="calc-card">
                <h3 className="calc-card__title">{c.title}</h3>
                <p className="calc-card__desc">{c.short}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
