"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site, tx, faqItems, waLink } from "@/lib/site";

/* DEMO ONLY: a scripted assistant that answers from site.config.
   No network calls, no AI, nothing leaves the browser. */

const UI = {
  en: {
    open: "Open chat assistant",
    close: "Close chat",
    title: "Salon assistant",
    demo: "Demo",
    hello: "Hi, welcome to {brand}. Ask about prices, opening hours, services or where to find us.",
    placeholder: "Type a question",
    send: "Send",
    suggest: "Try asking",
    fallback: "I'm a demo assistant, so I only know the basics. For anything else, the team can help on WhatsApp.",
    book: "Book on WhatsApp",
    from: "Prices by stylist level:",
    note: "Demo assistant. Answers come from this website only.",
  },
  ms: {
    open: "Buka pembantu sembang",
    close: "Tutup sembang",
    title: "Pembantu salon",
    demo: "Demo",
    hello: "Hai, selamat datang ke {brand}. Tanya tentang harga, waktu operasi, servis atau lokasi kami.",
    placeholder: "Taip soalan anda",
    send: "Hantar",
    suggest: "Cuba tanya",
    fallback: "Saya pembantu demo, jadi saya hanya tahu perkara asas. Untuk soalan lain, pasukan kami boleh bantu di WhatsApp.",
    book: "Tempah di WhatsApp",
    from: "Harga mengikut tahap penata:",
    note: "Pembantu demo. Jawapan diambil daripada laman web ini sahaja.",
  },
};

const STOP = new Set("a an the and or of to in on at is are do does you your i me my can how what where when which much for with about there have has be it this that di dan atau yang ke ini itu apa ada saya anda boleh berapa bila mana".split(" "));
const words = (s) => s.toLowerCase().normalize("NFD").replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));

// Extra cue words so short questions still land on the right FAQ.
const CUES = [
  { re: /(book|appoint|slot|tempah|temu janji|reserve)/i, faq: 0 },
  { re: /(where|address|locat|direction|alamat|lokasi|park)/i, faq: 1 },
  { re: /(hour|open|close|time|buka|tutup|waktu|today|sunday|monday)/i, faq: 2 },
];

function answer(text, lang) {
  const faqs = faqItems(lang);
  const q = words(text);
  if (!q.length) return null;

  // A service named in the question gets its description and price row.
  const svc = site.services
    .map((s) => {
      const name = words(tx(s.name, lang) + " " + tx(s.name, "en"));
      return { s, hit: q.filter((w) => name.some((n) => n.startsWith(w) || w.startsWith(n))).length };
    })
    .sort((a, b) => b.hit - a.hit)[0];

  const scored = faqs
    .map((f, i) => {
      const bag = words(f.q + " " + f.q);
      let score = q.filter((w) => bag.some((b) => b.startsWith(w) || w.startsWith(b))).length;
      if (CUES.some((c) => c.faq === i && c.re.test(text))) score += 2;
      return { f, score };
    })
    .sort((a, b) => b.score - a.score)[0];

  if (svc && svc.hit > 0 && (!scored || svc.hit >= scored.score)) {
    const s = svc.s;
    const prices = site.levels
      .filter((l) => s.prices[l.id])
      .map((l) => `${tx(l.label, lang)} ${tx(s.prices[l.id], lang)}`)
      .join(" · ");
    return { text: `${tx(s.name, lang)}: ${tx(s.desc, lang)}.`, extra: `${UI[lang].from} ${prices}` };
  }
  if (scored && scored.score > 0) return { text: scored.f.a };
  return null;
}

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8.5 9.5h7M8.5 12.5h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function ChatBot({ lang = "en" }) {
  const t = UI[lang] || UI.en;
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [msgs, setMsgs] = useState(() => [{ from: "bot", text: t.hello.replace("{brand}", site.brand.short) }]);
  const launcher = useRef(null);
  const input = useRef(null);
  const list = useRef(null);
  const timer = useRef(0);
  const suggestions = useMemo(() => faqItems(lang, 4).map((f) => f.q), [lang]);

  useEffect(() => setMounted(true), []);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new Event("chat:open"));
    // Wait a frame so the panel is visible before moving focus into it.
    const f = requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(f);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  };

  const ask = (text) => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setDraft("");
    setTyping(true);
    const a = answer(q, lang);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, a ? { from: "bot", ...a } : { from: "bot", text: t.fallback, cta: true }]);
    }, 650 + Math.min(q.length * 12, 600));
  };

  const asked = msgs.some((m) => m.from === "me");

  const panel = (
    <div className="chat" data-open={open || undefined} role="dialog" aria-modal="false" aria-label={t.title} aria-hidden={!open} inert={!open}>
      <div className="chat__head">
        <span className="chat__avatar" aria-hidden="true">{site.brand.short.charAt(0)}</span>
        <div className="chat__who">
          <p className="chat__name">{site.brand.short}</p>
          <p className="chat__role">{t.title} <span className="chat__badge">{t.demo}</span></p>
        </div>
        <button type="button" className="chat__close" onClick={close} aria-label={t.close}>
          <span className="menu__x" aria-hidden="true" />
        </button>
      </div>

      <div className="chat__list" ref={list} aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={`chat__msg chat__msg--${m.from}`}>
            <p>{m.text}</p>
            {m.extra && <p className="chat__extra">{m.extra}</p>}
            {m.cta && (
              <a className="btn btn--primary btn--sm chat__cta" href={waLink(lang)} target="_blank" rel="noopener">{t.book}</a>
            )}
          </div>
        ))}
        {typing && (
          <div className="chat__msg chat__msg--bot chat__typing" aria-label="…">
            <span /><span /><span />
          </div>
        )}
        {!asked && !typing && (
          <div className="chat__chips">
            <p className="chat__suggest">{t.suggest}</p>
            {suggestions.map((s) => (
              <button key={s} type="button" className="chat__chip" onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <form className="chat__form" onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
        <label className="sr" htmlFor="chat-input">{t.placeholder}</label>
        <input id="chat-input" ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t.placeholder} autoComplete="off" maxLength={200} />
        <button type="submit" className="chat__send" aria-label={t.send} disabled={!draft.trim() || typing}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
        </button>
      </form>
      <p className="chat__note">{t.note}</p>
    </div>
  );

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className="fab__btn fab__chat"
        aria-label={t.open}
        aria-expanded={open}
        data-open={open || undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <ChatIcon />
      </button>
      {mounted && createPortal(panel, document.body)}
    </>
  );
}
