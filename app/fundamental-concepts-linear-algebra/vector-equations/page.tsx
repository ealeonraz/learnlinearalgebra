import SectionPage, { sectionMetadata } from "@/app/components/SectionPage";

export const metadata = sectionMetadata("fundamental-concepts-linear-algebra", "vector-equations");

export default function Page() {
  return <SectionPage chapter="fundamental-concepts-linear-algebra" section="vector-equations" />;
}
