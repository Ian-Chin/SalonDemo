"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide motion, kept deliberately small:
 * - splash: wordmark card, once per session (class set by inline head script)
 * - [data-reveal]: photos unveil once when they enter the viewport
 * - [data-rise]: text blocks and cards lift in, staggered, as they scroll into view
 * - [data-drift]: a few media layers drift against the scroll
 * Everything is skipped for prefers-reduced-motion.
 */
// Blocks that lift in on scroll. Tagged here so section markup stays clean.
const RISE = [
  ".phead__title", ".phead__sub", "main h2:not(.sr)", "main .h2", ".short", ".story__text > *",
  ".feature__text > *", ".step", ".detail__text > *", ".qa", ".person", ".values > *",
  ".reviews blockquote", ".closing__line", ".closing__actions", ".prices__head > *",
  ".ptable tbody tr", ".visit__info > *", ".carousel__bar", ".ftr__line",
].join(",");

function tagRise() {
  const vh = window.innerHeight;
  for (const el of document.querySelectorAll(RISE)) {
    if (el.hasAttribute("data-rise") || el.closest(".hero") || el.parentElement.closest("[data-rise]")) continue;
    // Stagger siblings, capped so long lists never wait.
    let i = 0;
    for (let p = el.previousElementSibling; p && i < 5; p = p.previousElementSibling) if (p.hasAttribute("data-rise")) i++;
    el.style.setProperty("--rise-d", `${i * 80}ms`);
    // Already on screen at load: show without animating, so nothing flashes.
    if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add("is-in");
    el.setAttribute("data-rise", "");
  }
}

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
    tagRise();
    const reveals = Array.from(document.querySelectorAll("[data-reveal]:not(.is-in), [data-rise]:not(.is-in)"));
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
