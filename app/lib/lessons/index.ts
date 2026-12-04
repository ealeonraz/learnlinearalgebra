// /app/lib/lessons/index.ts
import type { ChapterLessons, Lesson } from "./types";
import { CH1 } from "./ch1";
import { CH2 } from "./ch2";
import { CH3A } from "./ch3a";
import { CH3B } from "./ch3b";
import { CH4 } from "./ch4";

export const ALL_LESSONS: ChapterLessons = {
  ...CH1,
  ...CH2,
  ...CH3A,
  ...CH3B,
  ...CH4,
};

export function getLesson(sectionSlug: string): Lesson | undefined {
  return ALL_LESSONS[sectionSlug];
}
