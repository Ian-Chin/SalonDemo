"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide motion, kept deliberately small:
 * - splash: wordmark card, once per session (class set by inline head script)
 * - [data-reveal]: photos unveil once when they enter the viewport
 * - [data-drift]: a few media layers drift against the scroll
 * Everything is skipped for prefers-reduced-motion.
 */
export default function Effects() {
  const pathname = usePathname();

  // Splash
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("splash")) return;
    try { sessionStorage.setItem("splashSeen", "1"); } catch {}
    // Curtain lifts at 1.35s; the class stays until the hero has finished
    // its delayed entrance, so removing it never shifts a running animation.
    const out = setTimeout(() => root.classList.add("splash-out"), 1350);
    const done = setTimeout(() => root.classList.remove("splash", "splash-out"), 3600);
    return () => { clearTimeout(out); clearTimeout(done); };
  }, []);

  // Reveal + drift, re-bound on each route
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll("[data-reveal]:not(.is-in)"));
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach((el) => io.observe(el));

    const drift = Array.from(document.querySelectorAll("[data-drift]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of drift) {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) continue;
        const speed = parseFloat(el.dataset.drift) || 0.1;
        const offset = (box.top + box.height / 2 - vh / 2) * -speed;
        const max = box.height * 0.08;
        el.style.transform = `translate3d(0, ${Math.max(-max, Math.min(max, offset)).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    if (drift.length) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
