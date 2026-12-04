import SectionPage, { sectionMetadata } from "@/app/components/SectionPage";

export const metadata = sectionMetadata("fundamental-concepts-linear-algebra", "matrix-of-a-linear-transformation");

export default function Page() {
  return <SectionPage chapter="fundamental-concepts-linear-algebra" section="matrix-of-a-linear-transformation" />;
}
