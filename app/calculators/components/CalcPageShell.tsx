// /app/calculators/components/CalcPageShell.tsx
//
// Server component: shared heading / breadcrumb / structured-data wrapper for
// each individual calculator route. The interactive calculator is passed in as
// `children` (a client component).

import Link from "next/link";
import type { CalcMeta } from "../calculators";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://learnlinearalgebra.com";

export default function CalcPageShell({
  meta,
  children,
}: {
  meta: CalcMeta;
  children: React.ReactNode;
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Calculators", item: `${SITE_URL}/calculators` },
      {
        "@type": "ListItem",
        position: 2,
        name: meta.title,
        item: `${SITE_URL}/calculators/${meta.slug}`,
      },
    ],
  };

  return (
    <article className="calc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <nav aria-label="Breadcrumb" className="calc-breadcrumb">
        <Link href="/calculators">Calculators</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{meta.title}</span>
      </nav>

      <header className="calc-page__head">
        <h1>{meta.title}</h1>
        <p className="muted">{meta.description}</p>
      </header>

      {children}
    </article>
  );
}
