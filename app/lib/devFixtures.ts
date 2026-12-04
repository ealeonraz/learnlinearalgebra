// Sample rows for local development when no database is configured.
import type { TheoremInfo } from "../types/types";

export function DEV_THEOREMS(section: string): TheoremInfo[] {
  return [
    {
      theorem_id: 1,
      theorem_section: section,
      theorem_name: "Theorem - Parallelogram Rule for Addition",
      theorem:
        "If $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^2$ are represented as points in the plane, then $\\mathbf{u} + \\mathbf{v}$ corresponds to the fourth vertex of the parallelogram whose other vertices are $\\mathbf{u}$, $\\mathbf{0}$, and $\\mathbf{v}$.",
      proof_content:
        "Proof: Let $\\mathbf{u} = \\begin{bmatrix} u_1 \\\\ u_2 \\end{bmatrix}$ and $\\mathbf{v} = \\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix}$. Then $$\\mathbf{u} + \\mathbf{v} = \\begin{bmatrix} u_1 + v_1 \\\\ u_2 + v_2 \\end{bmatrix}.$$ The midpoint of the diagonal from $\\mathbf{0}$ to $\\mathbf{u}+\\mathbf{v}$ equals the midpoint of the diagonal from $\\mathbf{u}$ to $\\mathbf{v}$, so the diagonals bisect each other and the four points form a parallelogram.",
    },
    {
      theorem_id: 2,
      theorem_section: section,
      theorem_name: "Theorem",
      theorem:
        "For an $m \\times n$ matrix $A$, the equation $A\\mathbf{x} = \\mathbf{b}$ has a solution if and only if $\\mathbf{b}$ is a linear combination of the columns of $A$.",
      proof_content:
        "Proof: Write $A = [\\mathbf{a}_1 \\cdots \\mathbf{a}_n]$. By definition, $A\\mathbf{x} = x_1\\mathbf{a}_1 + \\cdots + x_n\\mathbf{a}_n$, so a solution $\\mathbf{x}$ is exactly a set of weights that writes $\\mathbf{b}$ as a combination of the columns.",
    },
  ];
}
