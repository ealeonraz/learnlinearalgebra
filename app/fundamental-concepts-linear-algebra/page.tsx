import ChapterPage, { chapterMetadata } from "@/app/components/ChapterPage";

export const metadata = chapterMetadata("fundamental-concepts-linear-algebra");

export default function Page() {
  return <ChapterPage slug="fundamental-concepts-linear-algebra" />;
}
