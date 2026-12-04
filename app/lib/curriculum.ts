// /app/lib/curriculum.ts
//
// Single source of truth for chapters and sections. The sidebar, home page,
// chapter pages, section pages (prev/next), and sitemap all read from here,
// so every internal link is built the same way and can't drift.
//
// `dbSection` must match `theorems.theorem_section` in Postgres exactly.

export interface SectionMeta {
  slug: string;
  title: string;
  dbSection: string;
}

export interface ChapterMeta {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  blurb: string;
  sections: SectionMeta[];
}

export const CHAPTERS: ChapterMeta[] = [
  {
    number: 1,
    slug: "fundamental-concepts-linear-algebra",
    title: "Fundamental Concepts in Linear Algebra",
    shortTitle: "Fundamental concepts",
    blurb:
      "Systems of equations, row reduction, vectors, and the matrix equation Ax = b. Everything else is built on these.",
    sections: [
      { slug: "row-reductions-and-echelon-forms", title: "Row Reduction and Echelon Forms", dbSection: "Row Reduction and Echelon Forms" },
      { slug: "vector-equations", title: "Vector Equations", dbSection: "Vector Equations" },
      { slug: "matrix-equation-axb", title: "The Matrix Equation Ax = b", dbSection: "The Matrix Equation Ax=b" },
      { slug: "solution-sets-of-linear-systems", title: "Solution Sets of Linear Systems", dbSection: "Solution sets of Linear Systems" },
      { slug: "linear-independence", title: "Linear Independence", dbSection: "Linear Independence" },
      { slug: "matrix-of-a-linear-transformation", title: "The Matrix of a Linear Transformation", dbSection: "Matrix of a Linear Transformation" },
    ],
  },
  {
    number: 2,
    slug: "matrices-determinants",
    title: "Matrices and Determinants",
    shortTitle: "Matrices & determinants",
    blurb:
      "Matrix algebra, inverses, the Invertible Matrix Theorem, and what determinants actually measure.",
    sections: [
      { slug: "matrix-operations", title: "Matrix Operations", dbSection: "Matrix Operations" },
      { slug: "inverse-of-a-matrix", title: "The Inverse of a Matrix", dbSection: "Inverse of a Matrix" },
      { slug: "characterizations-of-invertible-matrices", title: "Characterizations of Invertible Matrices", dbSection: "Characterizations of Invertible Matrices" },
      { slug: "properties-of-determinants", title: "Properties of Determinants", dbSection: "Properties of Determinants" },
      { slug: "cramers-rules-volume-and-linear-transformations", title: "Cramer's Rule, Volume, and Linear Transformations", dbSection: "Cramers Rules Volume and Linear Transformations" },
    ],
  },
  {
    number: 3,
    slug: "vector-spaces-eigenvalues-eigenvectors",
    title: "Vector Spaces, Eigenvalues, and Eigenvectors",
    shortTitle: "Vector spaces & eigenvalues",
    blurb:
      "Subspaces, bases, dimension, and rank, then eigenvalues, the characteristic equation, and diagonalization.",
    sections: [
      { slug: "vector-spaces-and-sub-spaces", title: "Vector Spaces and Subspaces", dbSection: "Vector Spaces and Sub Spaces" },
      { slug: "null-spaces-column-spaces-and-linear-transformations", title: "Null Spaces, Column Spaces, and Linear Transformations", dbSection: "Null Spaces Column Spaces and Linear Transformations" },
      { slug: "linearly-independent-sets-bases", title: "Linearly Independent Sets and Bases", dbSection: "Linearly Independent Sets Bases" },
      { slug: "coordinate-systems", title: "Coordinate Systems", dbSection: "Coordinate Systems" },
      { slug: "the-dimension-of-a-vector-space", title: "The Dimension of a Vector Space", dbSection: "The Dimension of a Vector Space" },
      { slug: "rank", title: "Rank", dbSection: "Rank" },
      { slug: "eigenvectors-and-eigenvalues", title: "Eigenvectors and Eigenvalues", dbSection: "Eigenvectors and Eigenvalues" },
      { slug: "the-characteristic-equation", title: "The Characteristic Equation", dbSection: "The Characteristic Equation" },
      { slug: "diagonalization", title: "Diagonalization", dbSection: "Diagonalization" },
    ],
  },
  {
    number: 4,
    slug: "orthogonality-least-squares-symmetric-matrices",
    title: "Orthogonality, Least Squares, and Symmetric Matrices",
    shortTitle: "Orthogonality & least squares",
    blurb:
      "Inner products, orthogonal projections, Gram-Schmidt, least-squares solutions, and the Spectral Theorem.",
    sections: [
      { slug: "orthogonality", title: "Orthogonality", dbSection: "Orthogonality" },
      { slug: "gram-schmidt-process", title: "The Gram-Schmidt Process", dbSection: "Gram Schmidt Process" },
      { slug: "least-squares", title: "Least-Squares Problems", dbSection: "Least Squares" },
      { slug: "diagonalization-of-symmetric-matrices", title: "Diagonalization of Symmetric Matrices", dbSection: "Diagonalization of Symmetric Matrices" },
    ],
  },
];

export const chapterHref = (c: ChapterMeta) => `/${c.slug}`;
export const sectionHref = (c: ChapterMeta, s: SectionMeta) => `/${c.slug}/${s.slug}`;

export function getChapter(slug: string): ChapterMeta {
  const chapter = CHAPTERS.find((c) => c.slug === slug);
  if (!chapter) throw new Error(`Unknown chapter: ${slug}`);
  return chapter;
}

export interface SectionLookup {
  chapter: ChapterMeta;
  section: SectionMeta;
  index: number;
  prev?: { href: string; title: string; label: string };
  next?: { href: string; title: string; label: string };
}

/** Flat reading order across all chapters, so Next on the last section of a chapter moves on. */
const READING_ORDER = CHAPTERS.flatMap((chapter) =>
  chapter.sections.map((section, index) => ({ chapter, section, index })),
);

export function getSection(chapterSlug: string, sectionSlug: string): SectionLookup {
  const pos = READING_ORDER.findIndex(
    (e) => e.chapter.slug === chapterSlug && e.section.slug === sectionSlug,
  );
  if (pos === -1) throw new Error(`Unknown section: ${chapterSlug}/${sectionSlug}`);
  const cur = READING_ORDER[pos];
  const link = (e: (typeof READING_ORDER)[number] | undefined) =>
    e && {
      href: sectionHref(e.chapter, e.section),
      title: e.section.title,
      label: `${e.chapter.number}.${e.index + 1}`,
    };
  return {
    ...cur,
    prev: link(READING_ORDER[pos - 1]),
    next: link(READING_ORDER[pos + 1]),
  };
}
