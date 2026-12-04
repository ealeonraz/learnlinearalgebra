// /app/components/TheoremBlock.tsx
import Latex from "react-latex-next";

/** DB names look like "Theorem", "Theorem - Parallelogram Rule", or "The Rank Theorem". */
function cleanName(name: string): string | null {
  const stripped = name.replace(/^Theorem\s*-\s*/i, "").trim();
  return stripped === "" || /^theorem$/i.test(stripped) ? null : stripped;
}

/** Older proofs open with a "Proof:" heading; the block renders its own label. */
function stripProofLabel(proof: string): string {
  return proof
    .replace(/^\s*<h3>\s*proof\s*[:.]?\s*<\/h3>\s*/i, "")
    .replace(/^\s*proof\s*[:.]\s*/i, "");
}

export default function TheoremBlock({
  number,
  name,
  statement,
  proof,
}: {
  number: string;
  name: string;
  statement: string;
  proof: string;
}) {
  const title = cleanName(name);
  const id = `thm-${number.replace(/\./g, "-")}`;

  return (
    <section className="thm" id={id} aria-labelledby={`${id}-h`}>
      <div className="thm__statement">
        <h2 className="thm__head" id={`${id}-h`}>
          <a href={`#${id}`} className="thm__num">
            Theorem {number}
          </a>
          {title ? (
            <span className="thm__name">
              <Latex>{title}</Latex>
            </span>
          ) : null}
        </h2>
        <div className="thm__body">
          <Latex>{statement}</Latex>
        </div>
      </div>

      {proof.trim() ? (
      <details className="proof" open>
        <summary className="proof__label">Proof</summary>
        <div className="proof__body">
          <Latex>{stripProofLabel(proof)}</Latex>
        </div>
      </details>
      ) : null}
    </section>
  );
}
