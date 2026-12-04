import type { ProofBatch } from "./types";
import { PROOFS_A } from "./batch-a";
import { PROOFS_B } from "./batch-b";
import { PROOFS_C } from "./batch-c";
import { PROOFS_D } from "./batch-d";
import { PROOFS_E } from "./batch-e";

export const NEW_PROOFS: ProofBatch[] = [PROOFS_A, PROOFS_B, PROOFS_C, PROOFS_D, PROOFS_E];

export function newProof(sectionSlug: string, index: number): string | undefined {
  for (const batch of NEW_PROOFS) {
    const p = batch[sectionSlug]?.[index];
    if (p) return p;
  }
  return undefined;
}
