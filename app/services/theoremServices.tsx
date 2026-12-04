import { TheoremInfo } from "../types/types";
import pool from "@/db";
import { DEV_THEOREMS } from "../lib/devFixtures";

// Local dev without a .env has no database. Serve a small fixture so the
// pages still render instead of crashing. Production always hits Postgres.
const useFixtures = process.env.NODE_ENV !== "production" && !process.env.host;

export default async function getProofs(section_name: string): Promise<TheoremInfo[]> {
  if (useFixtures) return DEV_THEOREMS(section_name);
  try {
    const res = await pool.query(
      "SELECT * FROM theorems WHERE theorem_section = $1",
      [section_name],
    );
    return res.rows as TheoremInfo[];
  } catch (err) {
    console.log(err);
    throw err;
  }
}
