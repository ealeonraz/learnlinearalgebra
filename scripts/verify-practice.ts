// Checks every practice problem's answer key.
//   npm run verify:practice
//
// For number/vector/matrix answers, runs the problem's verify() with the
// calculator engine and compares it to the stored key. Also checks shapes,
// choice indexes, duplicate ids, and that every curriculum section has a lesson.

import { CHAPTERS } from "../app/lib/curriculum";
import { ALL_LESSONS } from "../app/lib/lessons";
import { grade } from "../app/lib/lessons/check";
import type { Answer } from "../app/lib/lessons/types";

const fmt = (x: unknown) => JSON.stringify(x);
const errors: string[] = [];
let checked = 0;
let problems = 0;

const toInput = (a: Answer, v: number | number[] | number[][]) =>
  a.kind === "number" ? String(v) : a.kind === "vector" ? (v as number[]).map(String) : (v as number[][]).map((r) => r.map(String));

for (const chapter of CHAPTERS) {
  for (const section of chapter.sections) {
    const where = `${chapter.slug}/${section.slug}`;
    const lesson = ALL_LESSONS[section.slug];
    if (!lesson) {
      errors.push(`${where}: no lesson`);
      continue;
    }
    if (lesson.problems.length < 4) errors.push(`${where}: only ${lesson.problems.length} problems`);
    const ids = new Set<string>();
    for (const p of lesson.problems) {
      problems++;
      const at = `${where}#${p.id}`;
      if (ids.has(p.id)) errors.push(`${at}: duplicate id`);
      ids.add(p.id);
      const a = p.answer;

      if (a.kind === "choice") {
        if (a.correct < 0 || a.correct >= a.options.length) errors.push(`${at}: correct index out of range`);
        continue;
      }
      if (a.kind === "matrix" && a.value.some((r) => r.length !== a.value[0].length)) errors.push(`${at}: ragged matrix key`);
      if (!p.verify) {
        errors.push(`${at}: ${a.kind} answer has no verify()`);
        continue;
      }
      let got: number | number[] | number[][];
      try {
        got = p.verify();
      } catch (e) {
        errors.push(`${at}: verify() threw ${(e as Error).message}`);
        continue;
      }
      checked++;
      // Grade the engine's result as if a student typed it.
      const res = grade(a, toInput(a, got));
      if (res.status !== "correct") errors.push(`${at}: key ${fmt(a.value)} but engine says ${fmt(got)}`);
    }
  }
}

for (const slug of Object.keys(ALL_LESSONS)) {
  if (!CHAPTERS.some((c) => c.sections.some((s) => s.slug === slug))) errors.push(`lesson "${slug}" matches no section`);
}

console.log(`${problems} problems, ${checked} answer keys recomputed.`);
if (errors.length) {
  console.log(`\n${errors.length} problem(s):\n` + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log("All answer keys check out.");
