import type { Metadata } from "next";
import CalcPageShell from "../components/CalcPageShell";
import { getCalc } from "../calculators";
import DotProductCalc from "../components/calcs/DotProductCalc";

const meta = getCalc("dot-product")!;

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
      <DotProductCalc />
    </CalcPageShell>
  );
}
