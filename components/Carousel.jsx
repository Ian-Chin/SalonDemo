"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import { site, copy, tx } from "@/lib/site";

const pad = (n) => String(n).padStart(2, "0");

/* Items vary in width, so steps snap to each item's own offset. */
export default function Carousel({ lang }) {
  const t = copy(lang).gallery;
  const items = site.gallery;
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const nearest = useCallback(() => {
    const el = track.current;
    const kids = Array.from(el.children);
    const inset = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    let best = 0;
    kids.forEach((k, i) => {
      if (Math.abs(k.offsetLeft - inset - el.scrollLeft) < Math.abs(kids[best].offsetLeft - inset - el.scrollLeft)) best = i;
    });
    return best;
  }, []);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setIndex(end ? items.length - 1 : nearest());
    setEdges({ start: el.scrollLeft <= 2, end });
  }, [items.length, nearest]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const go = (dir) => {
    const el = track.current;
    const kids = el.children;
    const i = Math.max(0, Math.min(kids.length - 1, nearest() + dir));
    const inset = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: kids[i].offsetLeft - inset, behavior: reduce ? "auto" : "smooth" });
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
            <figure>
              <span className="carousel__frame">
                <Photo name={g.image} alt="" sizes="(min-width: 1100px) 32vw, (min-width: 700px) 45vw, 80vw" />
              </span>
              <figcaption>{tx(g.alt, lang)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="carousel__bar wrap">
        <p className="carousel__count" aria-live="polite">
          <span>{pad(index + 1)}</span> / {pad(items.length)}
        </p>
        <div className="carousel__nav">
          <button type="button" className="arrow" onClick={() => go(-1)} disabled={edges.start} aria-label={t.prev}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          </button>
          <button type="button" className="arrow" onClick={() => go(1)} disabled={edges.end} aria-label={t.next}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
