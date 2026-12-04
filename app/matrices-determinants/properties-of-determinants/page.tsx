import SectionPage, { sectionMetadata } from "@/app/components/SectionPage";

export const metadata = sectionMetadata("matrices-determinants", "properties-of-determinants");

export default function Page() {
  return <SectionPage chapter="matrices-determinants" section="properties-of-determinants" />;
}
