"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";

const UI = {
  en: { eyebrow: "Plan your visit", title: "Ready for a fresh look?", body: "Message us on WhatsApp and we'll find you a slot.", book: "Book on WhatsApp", close: "Dismiss" },
  ms: { eyebrow: "Rancang lawatan anda", title: "Sedia untuk gaya baharu?", body: "Hantar mesej WhatsApp dan kami carikan slot untuk anda.", book: "Tempah di WhatsApp", close: "Tutup" },
};
const KEY = "nudgeSeen";

/** Small booking card that slides in once per session, past the middle of a page. */
export default function ScrollNudge({ lang = "en" }) {
  const t = UI[lang] || UI.en;
  const [show, setShow] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  // Step aside while the footer is on screen so it never covers footer text.
  useEffect(() => {
    const ftr = document.querySelector("footer");
    if (!ftr || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting));
    io.observe(ftr);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch {}
    const hide = () => dismiss(false);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 400 && window.scrollY / max > 0.45 && !document.documentElement.classList.contains("menu-open")) {
        setShow(true);
        try { sessionStorage.setItem(KEY, "1"); } catch {}
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("chat:open", hide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("chat:open", hide);
    };
  }, []);

  const dismiss = () => setShow(false);
  const visible = show && !atFooter;

  return (
    <aside className="nudge" data-show={visible || undefined} aria-hidden={!visible} inert={!visible} aria-label={t.eyebrow}>
      <button type="button" className="nudge__close" onClick={dismiss} aria-label={t.close}>
        <span className="menu__x" aria-hidden="true" />
      </button>
      <p className="nudge__title">{t.title}</p>
      <p className="nudge__body">{t.body}</p>
      <a className="btn btn--primary btn--sm nudge__btn" href={waLink(lang)} target="_blank" rel="noopener" onClick={dismiss}>{t.book}</a>
    </aside>
  );
}
