import type { Metadata } from "next";
import CalcPageShell from "../components/CalcPageShell";
import { getCalc } from "../calculators";
import SpanBasisCalc from "../components/calcs/SpanBasisCalc";

const meta = getCalc("span-basis")!;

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
      <SpanBasisCalc />
    </CalcPageShell>
  );
}
