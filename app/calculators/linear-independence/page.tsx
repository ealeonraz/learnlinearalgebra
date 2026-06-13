import type { Metadata } from "next";
import CalcPageShell from "../components/CalcPageShell";
import { getCalc } from "../calculators";
import IndependenceCalc from "../components/calcs/IndependenceCalc";

const meta = getCalc("linear-independence")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  alternates: { canonical: `/calculators/${meta.slug}` },
  openGraph: {
    type: "website",
    url: `/calculators/${meta.slug}`,
    title: `${meta.title} | Learn Linear Algebra`,
    description: meta.description,
  },
};

export default function Page() {
  return (
    <CalcPageShell meta={meta}>
      <IndependenceCalc />
    </CalcPageShell>
  );
}
