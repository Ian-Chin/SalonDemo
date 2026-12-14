"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import TLink from "./TLink";
import OpenStatus from "./OpenStatus";
import { site, copy, PAGES, href, waLink, telLink } from "@/lib/site";

// Split either side of the centred logo on desktop.
const LEFT = ["services", "about", "team"];
const RIGHT = ["gallery", "visit"];

const Logo = ({ variant = "dark", className }) => (
  <img
    className={className}
    src={site.brand.logo[variant]}
    width={site.brand.logo.w}
    height={site.brand.logo.h}
    alt={site.brand.name}
    decoding="async"
  />
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M6.6 3.5h3l1.4 4.2-2 1.4a11 11 0 0 0 5.9 5.9l1.4-2 4.2 1.4v3a2 2 0 0 1-2.2 2A17.6 17.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export default function Header({ lang }) {
  const t = copy(lang);
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Full-screen menu: lock the page behind it and close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const norm = (p) => (p.endsWith("/") ? p : p + "/");
  const pathOf = (id) => href(lang, PAGES.find((p) => p.id === id).path);
  const isCurrent = (id) => norm(pathname) === pathOf(id);

  const link = (id, cls) => (
    <TLink key={id} className={cls} href={pathOf(id)} aria-current={isCurrent(id) ? "page" : undefined}>
      {t.nav[id]}
    </TLink>
  );

  return (
    <>
      <div className="topbar" role="region" aria-label={site.brand.name}>
        <div className="topbar__inner wrap">
          <div className="topbar__start">
            <OpenStatus lang={lang} />
            <span className="topbar__area">{site.brand.area}</span>
          </div>
          <div className="topbar__end">
            <a href={telLink()}>{site.contact.phoneDisplay}</a>
            <a href={site.socials.instagram} target="_blank" rel="noopener">Instagram</a>
          </div>
        </div>
      </div>

      <header className="hdr" data-scrolled={scrolled || undefined}>
        <a className="skip" href="#main">{t.nav.skip}</a>
        <div className="hdr__bar wrap">
          <button
            className="hdr__menu"
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <span className="hdr__burger" aria-hidden="true" />
            <span className="sr">{t.nav.menu}</span>
          </button>

          <nav className="hdr__nav hdr__nav--left" aria-label="Main">
            {LEFT.map((id) => link(id, "hdr__link"))}
          </nav>

          <TLink className="hdr__logo" href={href(lang, "/")} aria-label={`${site.brand.name}, ${t.nav.home}`}>
            <Logo />
          </TLink>

          <div className="hdr__end">
            <nav className="hdr__nav hdr__nav--right" aria-label="More">
              {RIGHT.map((id) => link(id, "hdr__link"))}
            </nav>
            <a className="btn btn--primary btn--sm hdr__book" href={waLink(lang)} target="_blank" rel="noopener">
              {t.cta.bookShort}
            </a>
            <a className="hdr__call" href={telLink()} aria-label={`${t.cta.call} ${site.contact.phoneDisplay}`}>
              <PhoneIcon />
            </a>
          </div>
        </div>
      </header>

      <div id="site-menu" className="menu" data-open={open || undefined} aria-hidden={!open} inert={!open}>
        <div className="menu__bar wrap">
          <button className="menu__close" type="button" onClick={() => setOpen(false)}>
            <span className="menu__x" aria-hidden="true" />
            <span className="sr">{t.nav.close}</span>
          </button>
          <TLink className="menu__logo" href={href(lang, "/")} aria-label={`${site.brand.name}, ${t.nav.home}`}>
            <Logo />
          </TLink>
          <span className="menu__spacer" />
        </div>
        <nav className="menu__nav wrap" aria-label={t.nav.menu}>
          {["home", ...LEFT, ...RIGHT].map((id, i) => (
            <TLink
              key={id}
              href={pathOf(id)}
              aria-current={isCurrent(id) ? "page" : undefined}
              style={{ "--i": i }}
            >
              {t.nav[id]}
            </TLink>
          ))}
        </nav>
        <div className="menu__foot wrap">
          <OpenStatus lang={lang} />
          <p className="menu__actions">
            <a className="btn btn--primary" href={waLink(lang)} target="_blank" rel="noopener">{t.cta.book}</a>
            <a className="link" href={telLink()}>{t.cta.orCall} {site.contact.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </>
  );
}
