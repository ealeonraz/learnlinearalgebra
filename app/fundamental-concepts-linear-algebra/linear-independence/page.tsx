import SectionPage, { sectionMetadata } from "@/app/components/SectionPage";

export const metadata = sectionMetadata("fundamental-concepts-linear-algebra", "linear-independence");

export default function Page() {
  return <SectionPage chapter="fundamental-concepts-linear-algebra" section="linear-independence" />;
}
