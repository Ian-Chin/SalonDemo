"use client";

import { useEffect, useRef } from "react";

/** Muted background loop. Pauses off-screen and stays still for reduced motion. */
export default function LoopVideo({ src, poster, className, drift }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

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
    </div>
  );
}
