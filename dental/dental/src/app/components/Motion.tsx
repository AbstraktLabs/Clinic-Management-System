/*
 * File: src/app/components/Motion.tsx
 * Purpose: scroll reveal and parallax for the public site.
 * It only sets data attributes and inline translate/opacity, so class names
 * that React manages are never touched. It does nothing when the visitor
 * has "reduce motion" switched on.
 */
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Blocks that fade up as they scroll into view. Siblings are staggered. */
const REVEAL_SELECTORS = [
  ".section-head",
  ".values-section .display",
  ".value-card",
  ".service-card",
  ".services-section .center-row",
  ".results-copy > *",
  ".results-visual",
  ".doctor-card",
  ".reviews-section .display",
  ".review-card",
  ".slider-footer",
  ".emergency-grid > *",
  ".brushing-copy > *",
  ".brush-playground",
  ".comfort-arch > *",
  ".closing-grid > div > *",
  ".faq-grid > .display",
  ".faq-item",
  ".contact-row > *",
  ".contact-map",
  ".footer-grid > *",
].join(",");

/* Elements that drift at a different speed from the page. Negative moves against the scroll. */
const PARALLAX: { selector: string; speed: number }[] = [
  { selector: ".service-image img", speed: 0.06 },
  { selector: ".doctor-photo img", speed: 0.05 },
  { selector: ".closing-image img", speed: 0.08 },
  { selector: ".tooth-blob", speed: -0.05 },
  { selector: ".results-sticker", speed: -0.08 },
];

const HERO_MEDIA_SPEED = 0.25;
const HERO_CONTENT_SPEED = 0.12;
const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 5;
const REVEAL_MS = 800;
const IMG_SCALE = 1.12; // keep in step with img[data-parallax="on"] in globals.css

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<number>();

    /* Reveal */
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.dataset.reveal = "shown";
          const delay = Number(el.dataset.revealDelay ?? 0);
          const t = window.setTimeout(() => {
            // Hand the element back to its own transitions once it has settled.
            el.removeAttribute("data-reveal");
            el.style.removeProperty("--reveal-delay");
            timers.delete(t);
          }, REVEAL_MS + delay + 100);
          timers.add(t);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const tagReveals = () => {
      const vh = window.innerHeight;
      const perParent = new Map<Element | null, number>();
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS).forEach((el) => {
        if (el.dataset.motion) return;
        el.dataset.motion = "1";
        if (el.parentElement?.closest("[data-reveal]")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.92 && rect.bottom > 0) return; // already on screen: leave it visible
        const step = perParent.get(el.parentElement) ?? 0;
        perParent.set(el.parentElement, step + 1);
        const delay = Math.min(step, MAX_STAGGER_STEPS) * STAGGER_MS;
        el.dataset.revealDelay = String(delay);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.dataset.reveal = "hidden";
        io.observe(el);
      });
    };

    /* Parallax */
    let items: { el: HTMLElement; speed: number }[] = [];
    const collectParallax = () => {
      items = PARALLAX.flatMap(({ selector, speed }) =>
        Array.from(document.querySelectorAll<HTMLElement>(selector)).map((el) => {
          el.dataset.parallax = "on";
          return { el, speed };
        }),
      );
    };

    const hero = document.querySelector<HTMLElement>(".dental-hero");
    const heroMedia = hero?.querySelector<HTMLElement>(".hero-media") ?? null;
    const heroContent = hero?.querySelector<HTMLElement>(".hero-content") ?? null;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;

      if (hero && heroMedia && heroContent) {
        const h = hero.offsetHeight;
        if (y <= h) {
          heroMedia.style.translate = `0 ${(y * HERO_MEDIA_SPEED).toFixed(1)}px`;
          heroContent.style.translate = `0 ${(y * HERO_CONTENT_SPEED).toFixed(1)}px`;
          heroContent.style.opacity = String(Math.max(0, 1 - y / (h * 0.85)));
        }
      }

      for (const { el, speed } of items) {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) continue;
        let offset = (vh / 2 - (box.top + box.height / 2)) * speed;
        if (el.tagName === "IMG") {
          // Images are scaled up by IMG_SCALE in CSS; never shift past that spare margin.
          const limit = (box.height * (IMG_SCALE - 1)) / 2 - 1;
          offset = Math.max(-limit, Math.min(limit, offset));
        }
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    /* Sections that load data (treatments, dentists) render late: pick them up too. */
    let rescan = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(rescan);
      rescan = window.setTimeout(() => {
        tagReveals();
        collectParallax();
        onScroll();
      }, 200);
    });

    tagReveals();
    collectParallax();
    update();
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(rescan);
      if (frame) cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal"));
    };
  }, [pathname]);

  return null;
}
