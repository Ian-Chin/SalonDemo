"use client";

import { useEffect, useRef, useState } from "react";

const HOLD = 7000; // ms each clip stays on screen

/**
 * Stack of muted clips that cross-fade in turn. Only the visible clip plays,
 * nothing plays off-screen, and reduced motion keeps the first poster still.
 */
export default function HeroVideos({ slides }) {
  const refs = useRef([]);
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);

  // Run only while the hero is on screen and motion is allowed.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = refs.current[0]?.parentElement;
    if (!box) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting));
    io.observe(box);
    return () => io.disconnect();
  }, []);

  // Play the active clip, rest the others.
  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (running && i === active) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, running]);

  // Advance on a timer.
  useEffect(() => {
    if (!running || slides.length < 2) return;
    const id = setTimeout(() => {
      const next = (active + 1) % slides.length;
      const v = refs.current[next];
      if (v) v.currentTime = 0;
      setActive(next);
    }, HOLD);
    return () => clearTimeout(id);
  }, [active, running, slides.length]);

  return (
    <div className="hero__videos" data-drift="0.12" aria-hidden="true">
      {slides.map((s, i) => (
        <video
          key={s.src}
          ref={(el) => (refs.current[i] = el)}
          className="hero__video"
          data-on={i === active ? "" : undefined}
          src={s.src}
          poster={s.poster}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
        />
      ))}
    </div>
  );
}
