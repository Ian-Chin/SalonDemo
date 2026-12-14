"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import { site, copy, tx } from "@/lib/site";

const pad = (n) => String(n).padStart(2, "0");

export default function Carousel({ lang }) {
  const t = copy(lang).gallery;
  const items = site.gallery;
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const step = useCallback(() => {
    const el = track.current;
    const kids = el.children;
    return kids[1] ? kids[1].offsetLeft - kids[0].offsetLeft : el.clientWidth;
  }, []);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.min(items.length - 1, Math.round(el.scrollLeft / step())));
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2 });
  }, [items.length, step]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const go = (dir) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={t.region}>
      <ul className="carousel__track" role="list" ref={track} onScroll={sync} onKeyDown={onKey} tabIndex={0} aria-label={t.region}>
        {items.map((g, i) => (
          <li key={g.image + i} className="carousel__item" aria-roledescription="slide" aria-label={`${i + 1} / ${items.length}`}>
            <Photo name={g.image} alt={tx(g.alt, lang)} sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 80vw" />
          </li>
        ))}
      </ul>
      <div className="carousel__bar">
        <p className="carousel__count" aria-live="polite">
          {pad(index + 1)} / {pad(items.length)}
        </p>
        <div className="carousel__nav">
          <button type="button" className="arrow" onClick={() => go(-1)} disabled={edges.start} aria-label={t.prev}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
          <button type="button" className="arrow" onClick={() => go(1)} disabled={edges.end} aria-label={t.next}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
