import {
  Hero, PageHead, Shortcuts, Story, Prices, Steps, Feature, ServiceDetails, Faq, GallerySection,
  GalleryGrid, Team, Reviews, Values, PhotoPair, Visit, Closing,
} from "./sections";
import { site, copy, tx, PAGES, href, pageHref, LANG_NAMES, waLink, telLink } from "@/lib/site";
import TLink from "./TLink";

/* One component per page; both language trees render these. */

export function HomeView({ lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Shortcuts lang={lang} />
      <Story lang={lang} />
      <Prices lang={lang} ids={site.homeServices} />
      <Feature lang={lang} />
      <GallerySection lang={lang} />
      <Team lang={lang} limit={3} />
      <Reviews lang={lang} />
      <Faq lang={lang} limit={5} more />
      <Visit lang={lang} />
    </>
  );
}

export function ServicesView({ lang }) {
  return (
    <>
      <PageHead lang={lang} id="services">
        <p className="phead__sub">{copy(lang).prices.note}</p>
      </PageHead>
      <Prices lang={lang} full headingLevel={2} />
      <Steps lang={lang} />
      <ServiceDetails lang={lang} />
      <Feature lang={lang} />
      <Faq lang={lang} />
      <Closing lang={lang} />
    </>
  );
}

export function AboutView({ lang }) {
  return (
    <>
      <PageHead lang={lang} id="about" />
      <Story lang={lang} link={false} />
      <Values lang={lang} />
      <PhotoPair lang={lang} />
      <Team lang={lang} limit={3} />
      <Reviews lang={lang} />
      <Closing lang={lang} />
    </>
  );
}

export function TeamView({ lang }) {
  return (
    <>
      <PageHead lang={lang} id="team">
        <p className="phead__sub">{copy(lang).team.body}</p>
      </PageHead>
      <Team lang={lang} showTitle={false} />
      <Closing lang={lang} />
    </>
  );
}

export function GalleryView({ lang }) {
  return (
    <>
      <PageHead lang={lang} id="gallery" />
      <GallerySection lang={lang} showTitle={false} />
      <GalleryGrid lang={lang} />
      <Closing lang={lang} />
    </>
  );
}

export function VisitView({ lang }) {
  return (
    <>
      <PageHead lang={lang} id="visit" />
      <Visit lang={lang} showTitle={false} />
      <Steps lang={lang} />
    </>
  );
}

export function SitemapView({ lang }) {
  const t = copy(lang);
  const other = lang === "en" ? "ms" : "en";
  const c = site.contact;
  return (
    <>
      <PageHead lang={lang} id="sitemap" />
      <div className="smap wrap">
        <section className="smap__group" aria-labelledby="smap-pages">
          <h2 id="smap-pages" className="smap__h">{t.sitemap.pages}</h2>
          <ul role="list" className="smap__list">
            {PAGES.filter((p) => p.id !== "sitemap").map((p) => (
              <li key={p.id}>
                <TLink className="smap__link" href={href(lang, p.path)}>{t.nav[p.id]}</TLink>
                <p className="smap__desc">{t.pages[p.id].desc.replace(/\{brand\}/g, site.brand.name).replace(/\{area\}/g, site.brand.area)}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="smap__group" aria-labelledby="smap-services">
          <h2 id="smap-services" className="smap__h">{t.sitemap.services}</h2>
          <ul role="list" className="smap__list">
            {site.services.map((s) => (
              <li key={s.id}>
                <TLink className="smap__link" href={`${pageHref(lang, "services")}#${s.id}`}>{tx(s.name, lang)}</TLink>
                <p className="smap__desc">{tx(s.desc, lang)}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="smap__group" aria-labelledby="smap-contact">
          <h2 id="smap-contact" className="smap__h">{t.sitemap.contact}</h2>
          <ul role="list" className="smap__list">
            <li><a className="smap__link" href={waLink(lang)} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a className="smap__link" href={telLink()}>{c.phoneDisplay}</a></li>
            <li><a className="smap__link" href={c.mapsUrl} target="_blank" rel="noopener">{t.cta.directions}</a></li>
            {site.socials.instagram && <li><a className="smap__link" href={site.socials.instagram} target="_blank" rel="noopener">Instagram</a></li>}
          </ul>
          <h2 className="smap__h smap__h--gap">{t.sitemap.other}</h2>
          <ul role="list" className="smap__list">
            <li><a className="smap__link" href={href(other, "/")} hrefLang={other} lang={other}>{LANG_NAMES[other]}</a></li>
          </ul>
        </section>
      </div>
    </>
  );
}
