"use client";

import { useEffect, useState } from "react";
import Avatar from "./Avatar";

const SHOW = 4;
const EVERY = 2600;

/** Rating line with a small stack of reviewer avatars that cycles through everyone. */
export default function HeroRating({ text, names }) {
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (names.length <= SHOW || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStart((s) => (s + 1) % names.length), EVERY);
    return () => clearInterval(id);
  }, [names.length]);

  const shown = Array.from({ length: Math.min(SHOW, names.length) }, (_, i) => names[(start + i) % names.length]);

  return (
    <div className="hero__proof">
      <span className="hero__faces">
        {/* Keyed by name: the newcomer mounts and pops in at the end of the stack. */}
        {shown.map((n) => <Avatar key={n} name={n} className="avatar--hero" />)}
      </span>
      <p className="hero__rating">{text}</p>
    </div>
  );
}
