import TLink from "./TLink";
import LangSwitch from "./LangSwitch";
import { site, copy, PAGES, href, waLink, telLink, hoursText } from "@/lib/site";

export default function Footer({ lang }) {
  const t = copy(lang);
  const f = t.footer;
  const c = site.contact;
  const s = site.socials;
  const socials = [["Instagram", s.instagram], ["Facebook", s.facebook], ["TikTok", s.tiktok]].filter(([, url]) => url);
  const hours = hoursText(lang).split(/(?<=\.)\s+/);
  return (
    <footer className="ftr">
      <div className="ftr__inner wrap">
        <div className="ftr__top">
          <div>
            <img className="ftr__logo" src={site.brand.logo.light} width={site.brand.logo.w} height={site.brand.logo.h} alt={site.brand.name} loading="lazy" decoding="async" />
            <p className="ftr__line">{t.hero.title}</p>
          </div>
          <p className="ftr__actions">
            <a className="btn btn--paper" href={waLink(lang)} target="_blank" rel="noopener">{t.cta.book}</a>
            <a className="ftr__tel" href={telLink()}>{t.cta.orCall} {c.phoneDisplay}</a>
          </p>
        </div>

        <div className="ftr__cols">
          <div className="ftr__col">
            <h2 className="ftr__h">{f.visit}</h2>
            <p>
              {site.brand.name}<br />
              {c.street}<br />
              {c.locality}<br />
              {c.postcode} {c.region}
            </p>
            <p><a className="ftr__link" href={c.mapsUrl} target="_blank" rel="noopener">{t.cta.directions}</a></p>
          </div>
          <div className="ftr__col">
            <h2 className="ftr__h">{f.hours}</h2>
            <ul role="list" className="ftr__hours">
              {hours.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <nav className="ftr__col" aria-label={f.explore}>
            <h2 className="ftr__h">{f.explore}</h2>
            <ul role="list">
              {PAGES.map((p) => (
                <li key={p.id}><TLink className="ftr__link" href={href(lang, p.path)}>{t.nav[p.id]}</TLink></li>
              ))}
            </ul>
          </nav>
          {socials.length > 0 && (
            <div className="ftr__col">
              <h2 className="ftr__h">{f.follow}</h2>
              <ul role="list">
                {socials.map(([label, url]) => (
                  <li key={label}><a className="ftr__link" href={url} target="_blank" rel="noopener">{label}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="ftr__base">
          {f.privacy && <p className="ftr__privacy">{f.privacy}</p>}
          <LangSwitch lang={lang} label={f.language} />
        </div>
      </div>
      <p className="ribbon">
        <a href="https://www.iunami.com" target="_blank" rel="noopener">{f.sample}</a>
      </p>
    </footer>
  );
}
