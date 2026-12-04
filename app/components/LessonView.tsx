// /app/components/LessonView.tsx
import Latex from "react-latex-next";
import type { Lesson } from "@/app/lib/lessons/types";

export default function LessonView({ lesson }: { lesson: Lesson }) {
  return (
    <div className="lessontext">
      {lesson.blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Latex>{b.text}</Latex>
              </p>
            );
          case "definition":
            return (
              <aside key={i} className="callout callout--def">
                <p className="callout__label">Definition</p>
                <p className="callout__term">
                  <Latex>{b.term}</Latex>
                </p>
                <p>
                  <Latex>{b.text}</Latex>
                </p>
              </aside>
            );
          case "example":
            return (
              <aside key={i} className="callout callout--example">
                <p className="callout__label">Example</p>
                <p className="callout__term">
                  <Latex>{b.title}</Latex>
                </p>
                <ol className="steps">
                  {b.steps.map((s, j) => (
                    <li key={j}>
                      <Latex>{s}</Latex>
                    </li>
                  ))}
                </ol>
              </aside>
            );
          case "note":
            return (
              <aside key={i} className="callout callout--note">
                <p className="callout__label">Watch out</p>
                <p>
                  <Latex>{b.text}</Latex>
                </p>
              </aside>
            );
        }
      })}

      <div className="keyideas">
        <p className="keyideas__label">Key ideas</p>
        <ul>
          {lesson.keyIdeas.map((k, i) => (
            <li key={i}>
              <Latex>{k}</Latex>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
