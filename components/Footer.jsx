import TLink from "./TLink";
import { site, copy, PAGES, href, waLink, telLink } from "@/lib/site";

export default function Footer({ lang }) {
  const t = copy(lang);
  const c = site.contact;
  return (
    <footer className="ftr">
      <div className="ftr__inner wrap">
        <div className="ftr__lead">
          <p className="ftr__name">{site.brand.name}</p>
          <p>
            {c.street}
            <br />
            {c.locality}
            <br />
            {c.postcode} {c.region}
          </p>
          <p className="ftr__actions">
            <a className="btn btn--paper btn--sm" href={waLink(lang)} target="_blank" rel="noopener">{t.cta.book}</a>
            <a className="ftr__tel" href={telLink()}>{c.phoneDisplay}</a>
          </p>
        </div>
        <nav className="ftr__nav" aria-label="Footer">
          {PAGES.map((p) => (
            <TLink key={p.id} href={href(lang, p.path)}>{t.nav[p.id]}</TLink>
          ))}
        </nav>
        <ul className="ftr__social" role="list">
          <li><a href={site.socials.instagram} target="_blank" rel="noopener">Instagram {site.socials.instagramHandle}</a></li>
          <li><a href={site.socials.facebook} target="_blank" rel="noopener">Facebook</a></li>
          <li><a href={site.socials.tiktok} target="_blank" rel="noopener">TikTok</a></li>
        </ul>
        <p className="ftr__privacy">{t.footer.privacy}</p>
      </div>
      <p className="ribbon">
        <a href="https://www.iunami.com" target="_blank" rel="noopener">{t.footer.sample}</a>
      </p>
    </footer>
  );
}
