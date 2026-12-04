/** A row from the `theorems` table. */
export interface TheoremInfo {
  theorem_id: number;
  theorem: string;
  theorem_section: string;
  proof_content: string;
  theorem_name: string;
}
