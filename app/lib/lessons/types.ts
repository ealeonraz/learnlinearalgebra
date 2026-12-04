// /app/lib/lessons/types.ts
//
// Format for lesson text and practice problems. Every string may contain
// inline LaTeX ($...$) or display LaTeX ($$...$$); it is rendered with
// react-latex-next. Remember to double the backslashes in TS strings.

/** What the student types, and how it is graded. */
export type Answer =
  /** A single number. Students may type 3, -2.5, or 3/4. */
  | { kind: "number"; value: number }
  /** A column vector with a fixed number of entries. */
  | {
      kind: "vector";
      value: number[];
      /** Accept any nonzero multiple (eigenvectors, normal vectors, etc). */
      upToScale?: boolean;
    }
  /** A matrix with a fixed shape. */
  | { kind: "matrix"; value: number[][] }
  /** Pick one option. Use ["True", "False"] for true/false questions. */
  | { kind: "choice"; options: string[]; correct: number };

export interface Problem {
  /** Unique within the section, e.g. "det-3x3". Used to save progress. */
  id: string;
  /** The question. LaTeX allowed. */
  prompt: string;
  answer: Answer;
  /** One nudge shown on request. */
  hint?: string;
  /** Full worked solution, shown after an attempt. Paragraphs split on blank lines. */
  solution: string;
  /**
   * For number/vector/matrix answers: recompute the answer with the
   * calculator engine so the key can be checked automatically
   * (scripts/verify-practice.ts). Omit only for choice questions.
   */
  verify?: () => number | number[] | number[][];
}

export type LessonBlock =
  /** A plain paragraph. */
  | { type: "p"; text: string }
  /** A boxed definition. */
  | { type: "definition"; term: string; text: string }
  /** A worked example with numbered steps. */
  | { type: "example"; title: string; steps: string[] }
  /** A short tip or common mistake. */
  | { type: "note"; text: string };

export interface Lesson {
  /** One or two sentences on what this section is about and why it matters. */
  summary: string;
  blocks: LessonBlock[];
  /** 3 to 5 short bullets to remember. */
  keyIdeas: string[];
  /** 4 to 6 problems, easiest first. */
  problems: Problem[];
}

/** Keyed by section slug from curriculum.ts. */
export type ChapterLessons = Record<string, Lesson>;
