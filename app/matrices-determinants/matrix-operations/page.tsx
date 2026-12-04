import SectionPage, { sectionMetadata } from "@/app/components/SectionPage";

export const metadata = sectionMetadata("matrices-determinants", "matrix-operations");

export default function Page() {
  return <SectionPage chapter="matrices-determinants" section="matrix-operations" />;
}
