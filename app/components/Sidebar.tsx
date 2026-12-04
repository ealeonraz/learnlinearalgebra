// /app/components/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CHAPTERS, chapterHref, sectionHref } from "@/app/lib/curriculum";
import Logo from "./Logo";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Sidebar() {
  const pathname = usePathname() ?? "/";
  const navId = useId();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Move focus into the drawer when it opens, and back to the toggle only
  // when it closes (not on first load, which would steal focus).
  useEffect(() => {
    if (open) firstLinkRef.current?.focus();
    else if (wasOpen.current) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <header className="topbar">
        <div className="topbar__inner">
          <Link href="/" className="brand" aria-label="Learn Linear Algebra home">
            <Logo />
            <span>Learn Linear Algebra</span>
          </Link>

          <nav className="topbar__links" aria-label="Primary">
            <Link href="/" aria-current={current("/")}>
              Notes
            </Link>
            <Link href="/calculators" aria-current={isActive(pathname, "/calculators") ? "page" : undefined}>
              Calculators
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="topbar__menuButton"
            aria-controls={navId}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </header>

      <aside className="sidebar" data-open={open ? "true" : "false"}>
        <nav id={navId} className="sidebar__nav" aria-label="Chapters">
          <Link href="/" className="sidebar__top" aria-current={current("/")} ref={firstLinkRef}>
            Start here
          </Link>

          <p className="sidebar__label">Chapters</p>
          <ol className="sidebar__chapters">
            {CHAPTERS.map((chapter) => {
              const href = chapterHref(chapter);
              const inChapter = isActive(pathname, href);
              return (
                <li key={chapter.slug} className="sidebar__chapter" data-active={inChapter}>
                  <Link href={href} className="sidebar__chapterLink" aria-current={current(href)}>
                    <span className="sidebar__num">{chapter.number}</span>
                    <span>{chapter.shortTitle}</span>
                  </Link>
                  {inChapter ? (
                    <ol className="sidebar__sections">
                      {chapter.sections.map((s, i) => {
                        const sHref = sectionHref(chapter, s);
                        return (
                          <li key={s.slug}>
                            <Link href={sHref} className="sidebar__sectionLink" aria-current={current(sHref)}>
                              <span className="sidebar__subnum">
                                {chapter.number}.{i + 1}
                              </span>
                              <span>{s.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  ) : null}
                </li>
              );
            })}
          </ol>

          <p className="sidebar__label">Tools</p>
          <Link
            href="/calculators"
            className="sidebar__top"
            aria-current={isActive(pathname, "/calculators") ? "page" : undefined}
          >
            Calculators
          </Link>
        </nav>
      </aside>

      <button
        type="button"
        className="sidebar-overlay"
        data-open={open ? "true" : "false"}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      />
    </>
  );
}
