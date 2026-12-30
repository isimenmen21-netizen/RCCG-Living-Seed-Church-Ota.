"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds lightweight scroll-reveal motion to every top-level <section> in <main>
 * and staggers the cards (articles/figures) inside it.
 *
 * The hidden state is only applied after hydration, so content stays visible
 * without JavaScript or when the visitor prefers reduced motion.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    );
    if (sections.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => {
        section.dataset.motion = "visible";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const section = entry.target as HTMLElement;
          section.dataset.motion = "visible";
          observer.unobserve(section);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.05 },
    );

    sections.forEach((section) => {
      // Stagger article/figure cards that are not nested inside another card.
      const candidates = Array.from(
        section.querySelectorAll<HTMLElement>("article, figure"),
      );
      const items = candidates.filter((element) => {
        const parentCard = element.parentElement?.closest("article, figure");
        return !parentCard || !section.contains(parentCard);
      });
      items.forEach((item, index) => {
        item.classList.add("motion-item");
        item.style.setProperty("--motion-index", String(Math.min(index, 7)));
      });

      const rect = section.getBoundingClientRect();
      const isInInitialView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;

      if (isInInitialView) {
        section.dataset.motion = "visible";
      } else {
        section.dataset.motion = "hidden";
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
