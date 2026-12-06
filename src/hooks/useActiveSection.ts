import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently being read, for nav highlighting.
 * - While scrolling: the last section whose top has passed ~40% of the viewport.
 * - At the very bottom of the page: the last section (short final sections can't reach the top).
 * - After clicking a nav link: the clicked section, until the visitor scrolls again themselves.
 */
export function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const sectionIds = key.split(",");
    let pinned: string | null = null;
    let frame = 0;

    const compute = () => {
      frame = 0;
      if (pinned) return setActive(pinned);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) return setActive(sectionIds[sectionIds.length - 1]);
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    const onHashChange = () => {
      const id = window.location.hash.slice(1);
      pinned = sectionIds.includes(id) ? id : null;
      compute();
    };
    const unpin = () => {
      pinned = null;
    };

    onHashChange();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);
    const userScrollEvents = ["wheel", "touchstart", "keydown"] as const;
    userScrollEvents.forEach((e) => window.addEventListener(e, unpin, { passive: true }));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      userScrollEvents.forEach((e) => window.removeEventListener(e, unpin));
    };
  }, [key]);

  return active;
}
