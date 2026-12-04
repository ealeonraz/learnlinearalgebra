import SectionPage, { sectionMetadata } from "@/app/components/SectionPage";

export const metadata = sectionMetadata("matrices-determinants", "characterizations-of-invertible-matrices");

export default function Page() {
  return <SectionPage chapter="matrices-determinants" section="characterizations-of-invertible-matrices" />;
}
