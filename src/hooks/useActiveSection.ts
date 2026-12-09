import { useEffect, useState } from "react";

/**
 * Which of the sections (by element id, in page order) is the one being
 * read: the first that crosses a band near the top of the viewport, just
 * under the sticky header and section nav.
 */
export function useActiveSection(ids: readonly string[], topOffset: number): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const key = ids.join(" ");

  useEffect(() => {
    const list = key ? key.split(" ") : [];
    const elements = list
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;
    const visible = new Set<string>();
    // A short last section may never reach the band: at the bottom of the page, it is the one being read.
    const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const onScroll = () => {
      if (atBottom()) setActive(list[list.length - 1] ?? null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = list.find((id) => visible.has(id));
        if (atBottom()) setActive(list[list.length - 1] ?? null);
        else if (first) setActive(first);
      },
      // A band from just under the sticky bars to 55% down the screen.
      { rootMargin: `-${topOffset + 1}px 0px -45% 0px` },
    );
    for (const element of elements) observer.observe(element);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key, topOffset]);

  return active && ids.includes(active) ? active : (ids[0] ?? null);
}
