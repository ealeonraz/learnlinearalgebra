// Proofs written for theorems that had none in the original database.
// Keyed by section slug, then by the theorem's 0-based position in
// THEOREMS[slug] (app/lib/theorems.ts). Each value is an HTML string with
// LaTeX ($...$ inline, $$...$$ display), in the same style as the existing
// proofs: <p> paragraphs, <ol>/<li> for lists. Do not start with a
// "Proof:" heading; the page adds its own label.
export type ProofBatch = Record<string, Record<number, string>>;
