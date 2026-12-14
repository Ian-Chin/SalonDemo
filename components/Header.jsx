"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import TLink from "./TLink";
import { site, copy, PAGES, href, waLink, telLink } from "@/lib/site";

const NAV = ["services", "about", "team", "gallery", "visit"];

export function otherLangPath(lang, pathname) {
  if (lang === "en") return `/ms${pathname === "/" ? "/" : pathname}`;
  return pathname.replace(/^\/ms/, "") || "/";
}

export default function Header({ lang }) {
  const t = copy(lang);
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const norm = (p) => (p.endsWith("/") ? p : p + "/");
  const isCurrent = (id) => norm(pathname) === href(lang, PAGES.find((p) => p.id === id).path);
  const other = lang === "en" ? "ms" : "en";

  const links = NAV.map((id) => (
    <TLink key={id} href={href(lang, PAGES.find((p) => p.id === id).path)} aria-current={isCurrent(id) ? "page" : undefined}>
      {t.nav[id]}
    </TLink>
  ));

  return (
    <header className="hdr" data-scrolled={scrolled || open || undefined}>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <div className="hdr__bar wrap">
        <TLink className="wordmark" href={href(lang, "/")} aria-label={`${site.brand.name}, ${t.nav.home}`}>
          {site.brand.short}
        </TLink>
        <nav className="hdr__nav" aria-label="Main">{links}</nav>
        <div className="hdr__end">
          <a className="hdr__lang" href={otherLangPath(lang, norm(pathname))} hrefLang={other} lang={other} aria-label={t.nav.langLabel}>
            {t.nav.lang}
          </a>
          <a className="hdr__tel" href={telLink()}>{site.contact.phoneDisplay}</a>
          <a className="btn btn--primary btn--sm" href={waLink(lang)} target="_blank" rel="noopener">
            <span className="hdr__wa-long">{t.cta.book}</span>
            <span className="hdr__wa-short">WhatsApp</span>
          </a>
          <button className="hdr__menu" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>
      <div id="site-menu" className="sheet" hidden={!open}>
        <nav className="sheet__nav wrap" aria-label={t.nav.menu}>
          <TLink href={href(lang, "/")} aria-current={norm(pathname) === href(lang, "/") ? "page" : undefined}>{t.nav.home}</TLink>
          {links}
        </nav>
        <div className="sheet__foot wrap">
          <a href={telLink()}>{site.contact.phoneDisplay}</a>
          <a href={otherLangPath(lang, norm(pathname))} hrefLang={other} lang={other}>{t.nav.langLabel}</a>
        </div>
      </div>
    </header>
  );
}
