"use client";

import { useEffect, useRef, useState } from "react";

const LABELS = {
  en: { pause: "Pause video", play: "Play video" },
  ms: { pause: "Jeda video", play: "Main video" },
};

/** Muted background loop with a pause control (WCAG 2.2.2). Pauses off-screen and for reduced motion. */
export default function LoopVideo({ src, poster, lang = "en", className, drift }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPaused(true);
      userPaused.current = true;
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (userPaused.current) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); setPaused(false); }
    else { userPaused.current = true; v.pause(); setPaused(true); }
  };

  const l = LABELS[lang] || LABELS.en;
  return (
    <div className={`loop ${className || ""}`}>
      <video
        ref={ref}
        className="loop__video"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-hidden="true"
        data-drift={drift}
      />
      <button type="button" className="loop__toggle" onClick={toggle} aria-pressed={paused}>
        {paused ? l.play : l.pause}
      </button>
    </div>
  );
}
