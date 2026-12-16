import Photo from "./Photo";
import TLink from "./TLink";
import LoopVideo from "./LoopVideo";
import HeroVideos from "./HeroVideos";
import Carousel from "./Carousel";
import HeroRating from "./HeroRating";
import Avatar from "./Avatar";
import { AwardBadge } from "./Awards";
import OpenStatus, { TodayMarker } from "./OpenStatus";
import { site, copy, tx, fill, pageHref, waLink, telLink, serviceById, fmtTime, WEEK, faqItems, faqJsonLd } from "@/lib/site";

const Arrow = () => (
  <svg className="arrow-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const WaIcon = () => (
  <svg className="wa-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

/* ---------- Home hero: full-screen rotating video, oversized headline ---------- */
export function Hero({ lang }) {
  const t = copy(lang);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <HeroVideos slides={site.media.heroSlides} />
      </div>
      <div className="hero__inner wrap">
        <h1 id="hero-title" className="hero__title">{t.hero.title}</h1>
        <div className="hero__foot">
          <a className="btn btn--paper" href={waLink(lang)} target="_blank" rel="noopener">{t.cta.book} <Arrow /></a>
          <HeroRating text={tx(site.rating, lang)} names={site.reviews.map((r) => r.by)} />
        </div>
      </div>
      {site.brands?.length > 0 && (
        <div className="hero__brands" aria-label={t.hero.brands}>
          <p className="hero__brands-label">{t.hero.brands}</p>
          <div className="hero__brands-track">
            {/* Second copy only feeds the mobile loop; hidden from assistive tech. */}
            {[false, true].map((dupe) => (
              <ul key={String(dupe)} role="list" className="hero__brands-list" aria-hidden={dupe || undefined}>
                {site.brands.map((b) => (
                  <li key={b.name} className="brand" data-style={b.style}>
                    {b.logo ? <img src={b.logo} alt={dupe ? "" : b.name} height="28" /> : b.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Page heading for inner pages ---------- */
export function PageHead({ lang, id, children }) {
  const p = copy(lang).pages[id];
  return (
    <header className="phead wrap">
      <h1 className="phead__title">{p.h1}</h1>
      {children}
    </header>
  );
}

/* ---------- Three quick links, uneven on purpose ---------- */
export function Shortcuts({ lang }) {
  const t = copy(lang);
  const s = site.media.shortcuts;
  const item = (id, cls, sizes) => (
    <TLink className={`short ${cls}`} href={pageHref(lang, id)}>
      <span className="short__media" data-reveal>
        <Photo name={s[id]} alt="" sizes={sizes} />
      </span>
      <span className="short__text">
        <span className="short__name">{t.nav[id]}</span>
        <span className="short__desc">{t.shortcuts[id]}</span>
      </span>
    </TLink>
  );
  return (
    <nav className="shorts wrap" aria-label={t.nav.menu}>
      {item("services", "short--big", "(min-width: 900px) 55vw, 100vw")}
      {item("team", "short--a", "(min-width: 900px) 30vw, 50vw")}
      {item("gallery", "short--b", "(min-width: 900px) 30vw, 50vw")}
    </nav>
  );
}

/* ---------- Story ---------- */
export function Story({ lang, link = true, headingLevel = 2 }) {
  const t = copy(lang);
  const H = `h${headingLevel}`;
  return (
    <section className="story wrap" aria-labelledby="story-title">
      <div className="story__text">
        <H id="story-title" className="h2">{t.story.title}</H>
        <p className="story__since">
          {t.story.since} {site.brand.est}
        </p>
        <p>{t.story.p1}</p>
        <p>{t.story.p2}</p>
        {site.storyAwards?.length > 0 && (
          <p className="story__awards">
            {site.storyAwards.map((id) => site.awards.find((a) => a.id === id)).filter(Boolean).map((a) => (
              <AwardBadge key={a.id} award={a} lang={lang} />
            ))}
          </p>
        )}
        {link && (
          <p>
            <TLink className="link" href={pageHref(lang, "about")}>{t.cta.story} <Arrow /></TLink>
          </p>
        )}
      </div>
      <figure className="story__media" data-reveal>
        <div className="story__drift" data-drift="0.08">
          <Photo name={site.media.story} alt={tx(site.media.storyAlt, lang)} sizes="(min-width: 900px) 40vw, 100vw" />
        </div>
      </figure>
    </section>
  );
}

/* ---------- Price list, grouped by stylist level ---------- */
export function Prices({ lang, ids, full = false, headingLevel = 2 }) {
  const t = copy(lang);
  const list = (ids ? ids.map(serviceById) : site.services).filter(Boolean);
  const H = `h${headingLevel}`;
  return (
    <section className="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <div className="prices__head">
          <H id="prices-title" className="h2">{t.prices.title}</H>
          <p>{t.prices.note}</p>
        </div>
        <table className="ptable">
          <caption className="sr">{t.prices.title}</caption>
          <thead>
            <tr>
              <th scope="col">{t.prices.service}</th>
              {site.levels.map((l) => <th scope="col" key={l.id}>{tx(l.label, lang)}</th>)}
              <th scope="col"><span className="sr">{t.cta.bookShort}</span></th>
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id}>
                <th scope="row">
                  <span className="ptable__name">{tx(s.name, lang)}</span>
                  <span className="ptable__desc">{tx(s.desc, lang)}</span>
                </th>
                {site.levels.map((l) => (
                  <td key={l.id} data-level={tx(l.label, lang)}>{tx(s.prices[l.id], lang) || t.prices.na}</td>
                ))}
                <td className="ptable__book">
                  <a className="btn btn--paper btn--sm" href={waLink(lang, tx(s.name, lang))} target="_blank" rel="noopener">
                    {t.cta.bookShort}<span className="sr"> {tx(s.name, lang)}</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!full && (
          <p className="prices__more">
            <TLink className="link link--light" href={pageHref(lang, "services")}>{t.cta.allPrices} <Arrow /></TLink>
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------- Booking steps (real sequence, so an ordered list) ---------- */
export function Steps({ lang }) {
  const t = copy(lang);
  const p = t.prices;
  const message = fill(tx(site.whatsappText, lang), {
    brand: site.brand.name,
    service: tx(site.whatsappGeneric, lang),
  });
  return (
    <section className="steps wrap" aria-labelledby="steps-title">
      <div className="steps__head">
        <h2 id="steps-title" className="h2">{p.how}</h2>
        <p>
          <a className="btn btn--primary" href={waLink(lang)} target="_blank" rel="noopener">{t.cta.book}</a>
        </p>
      </div>
      <ol className="steps__list" role="list">
        {p.steps.map((s, i) => (
          <li key={s} className="step">
            <span className="step__n">{i + 1}</span>
            <div className="step__body">
              <p className="step__text">{s}</p>
              {i === 1 && (
                <p className="step__msg">
                  {message}<span className="step__slot">{p.slot}</span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Specialty: colour, with video in an arch ---------- */
export function Feature({ lang }) {
  const t = copy(lang);
  const s = serviceById(site.featureService);
  return (
    <section className="feature wrap" aria-labelledby="feature-title">
      <div className="feature__media">
        <LoopVideo src={site.media.featureVideo} poster={site.media.featurePoster} className="loop--arch" />
      </div>
      <div className="feature__text">
        <h2 id="feature-title" className="h2">{t.feature.title}</h2>
        <p>{t.feature.body}</p>
        <p className="feature__price">
          {tx(s.name, lang)}: {tx(s.prices.stylist, lang)}
        </p>
        <p>
          <a className="btn btn--primary" href={waLink(lang, tx(s.name, lang))} target="_blank" rel="noopener">{t.feature.cta}</a>
        </p>
      </div>
    </section>
  );
}

/* ---------- Service write-ups for the services page ---------- */
export function ServiceDetails({ lang }) {
  const t = copy(lang);
  const d = t.details;
  return (
    <section className="details wrap" aria-labelledby="details-title">
      <div className="details__head">
        <h2 id="details-title" className="h2">{d.title}</h2>
        <p>{d.lead}</p>
      </div>
      {site.services.map((s) => (
        <article key={s.id} id={s.id} className="detail" aria-labelledby={`${s.id}-title`}>
          <figure className="detail__media" data-reveal>
            <Photo name={s.image} alt={tx(s.name, lang)} sizes="(min-width: 900px) 38vw, 100vw" />
          </figure>
          <div className="detail__text">
            <h3 id={`${s.id}-title`} className="h3">{tx(s.name, lang)}</h3>
            {(s.about?.[lang] || s.about?.en || []).map((para, i) => <p key={i}>{para}</p>)}
            {s.suits && (
              <p className="detail__suits"><strong>{d.suits}:</strong> {tx(s.suits, lang)}</p>
            )}
            <dl className="detail__prices">
              {site.levels.filter((l) => s.prices[l.id]).map((l) => (
                <div key={l.id}>
                  <dt>{tx(l.label, lang)}</dt>
                  <dd>{tx(s.prices[l.id], lang)}</dd>
                </div>
              ))}
            </dl>
            <p>
              <a className="link" href={waLink(lang, tx(s.name, lang))} target="_blank" rel="noopener">
                {d.book}<span className="sr">: {tx(s.name, lang)}</span> <Arrow />
              </a>
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}

/* ---------- Gallery: staggered, captioned strip ---------- */
export function GallerySection({ lang, showTitle = true }) {
  const t = copy(lang);
  return (
    <section className="gallery" aria-labelledby={showTitle ? "gallery-title" : undefined} aria-label={showTitle ? undefined : t.gallery.region}>
      <div className="gallery__head wrap">
        {showTitle && <h2 id="gallery-title" className="h2">{t.gallery.title}</h2>}
        {site.socials.instagram && (
          <a className="link" href={site.socials.instagram} target="_blank" rel="noopener">
            {t.cta.instagram} {site.socials.instagramHandle} <Arrow />
          </a>
        )}
      </div>
      <Carousel lang={lang} />
    </section>
  );
}

/* ---------- Masonry of every gallery photo ---------- */
export function GalleryGrid({ lang }) {
  return (
    <section className="ggrid wrap" aria-label={copy(lang).gallery.title}>
      {site.gallery.map((g, i) => (
        <figure key={g.image + i} className="ggrid__item" data-reveal>
          <Photo name={g.image} alt={tx(g.alt, lang)} sizes="(min-width: 900px) 33vw, 50vw" />
        </figure>
      ))}
    </section>
  );
}

/* ---------- Team ---------- */
export function Team({ lang, limit, showTitle = true }) {
  const t = copy(lang);
  const people = site.team.slice(0, limit || site.team.length);
  return (
    <section className="team wrap" aria-labelledby={showTitle ? "team-title" : undefined} aria-label={showTitle ? undefined : t.team.title}>
      {showTitle && (
        <div className="team__head">
          <h2 id="team-title" className="h2">{t.team.title}</h2>
          <p>{t.team.body}</p>
        </div>
      )}
      <ul className="team__list" role="list">
        {people.map((m, i) => (
          <li key={i} className="person">
            <span className="person__photo" data-reveal>
              <Photo name={m.image} alt={`${m.name}, ${tx(m.role, lang)}`} sizes="(min-width: 900px) 25vw, 50vw" />
            </span>
            <span className="person__name">{m.name}</span>
            <span className="person__role">{tx(m.role, lang)}</span>
          </li>
        ))}
      </ul>
      {limit && (
        <p>
          <TLink className="link" href={pageHref(lang, "team")}>{t.cta.team} <Arrow /></TLink>
        </p>
      )}
    </section>
  );
}

/* ---------- Reviews: two rows drifting in opposite directions ---------- */
export function Reviews({ lang }) {
  const t = copy(lang).reviews;
  const half = Math.ceil(site.reviews.length / 2);
  const rows = [site.reviews.slice(0, half), site.reviews.slice(half)].filter((r) => r.length);
  const card = (r, i, dupe) => (
    <li key={`${dupe}-${i}`} className="rcard" aria-hidden={dupe || undefined}>
      <p className="rcard__stars" aria-label={dupe ? undefined : t.stars}>★★★★★</p>
      <blockquote><p>{tx(r.text, lang)}</p></blockquote>
      <div className="rcard__by">
        <Avatar name={r.by} />
        <p><span className="rcard__name">{r.by}</span>{r.service && <span className="rcard__service">{tx(r.service, lang)}</span>}</p>
      </div>
    </li>
  );
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="reviews__head wrap">
        <h2 id="reviews-title" className="h2">{t.title}</h2>
        <p className="reviews__score">{tx(site.rating, lang)}</p>
        {t.sample && <p className="reviews__sample">{t.sample}</p>}
      </div>
      <div className="reviews__rows">
        {rows.map((row, k) => (
          <div key={k} className="reviews__row" data-dir={k % 2 ? "right" : "left"} style={{ "--dur": `${row.length * 9}s` }}>
            {/* The copy makes the loop seamless; assistive tech reads each review once. */}
            <ul role="list" className="reviews__track">
              {row.map((r, i) => card(r, i, false))}
              {row.map((r, i) => card(r, i, true))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ: plain question-and-answer text, mirrored in FAQPage schema ---------- */
export function Faq({ lang, limit, more = false }) {
  const t = copy(lang);
  const items = faqItems(lang, limit);
  if (!items.length) return null;
  return (
    <section className="faq wrap" aria-labelledby="faq-title">
      <div className="faq__head">
        <h2 id="faq-title" className="h2">{t.faq.title}</h2>
        {more && (
          <p><TLink className="link" href={pageHref(lang, "services") + "#faq-title"}>{t.faq.more} <Arrow /></TLink></p>
        )}
      </div>
      <div className="faq__list">
        {items.map((f, i) => (
          <details key={i} className="qa" open={i === 0}>
            <summary>
              <h3 className="qa__q">{f.q}</h3>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="qa__a">{f.a}</p>
          </details>
        ))}
      </div>
      {!more && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }} />
      )}
    </section>
  );
}

/* ---------- Values (about page) ---------- */
export function Values({ lang }) {
  const t = copy(lang);
  return (
    <section className="values wrap" aria-label={t.nav.about}>
      <dl>
        {t.values.map((v) => (
          <div key={v.t}>
            <dt>{v.t}</dt>
            <dd>{v.d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Photo pair (about page) ---------- */
export function PhotoPair({ lang }) {
  const [a, b] = site.media.about;
  return (
    <section className="pair wrap" aria-hidden="true">
      <figure className="pair__a" data-reveal><Photo name={a} alt="" sizes="(min-width: 900px) 58vw, 100vw" /></figure>
      <figure className="pair__b" data-reveal><Photo name={b} alt="" sizes="(min-width: 900px) 34vw, 100vw" /></figure>
    </section>
  );
}

/* ---------- Visit ---------- */
export function Visit({ lang, showTitle = true }) {
  const t = copy(lang);
  const c = site.contact;
  return (
    <section className="visit wrap" aria-labelledby={showTitle ? "visit-title" : undefined} aria-label={showTitle ? undefined : t.visit.title}>
      <div className="visit__info">
        {showTitle && <h2 id="visit-title" className="h2">{t.visit.title}</h2>}
        <OpenStatus lang={lang} />
        <div className="visit__cols">
          <div>
            <h3 className="h4">{t.visit.address}</h3>
            <p>
              {c.street}<br />{c.locality}<br />{c.postcode} {c.region}
            </p>
            <p><a className="link" href={c.mapsUrl} target="_blank" rel="noopener">{t.cta.directions} <Arrow /></a></p>
          </div>
          <div>
            <h3 className="h4">{t.visit.phone}</h3>
            <p><a className="link" href={telLink()}>{c.phoneDisplay}</a></p>
            <p><a className="btn btn--primary btn--sm" href={waLink(lang)} target="_blank" rel="noopener">{t.cta.book}</a></p>
          </div>
        </div>
        <h3 className="h4">{t.visit.hours}</h3>
        <table className="hours">
          <tbody>
            {WEEK.map((d) => (
              <tr key={d} data-day={d}>
                <th scope="row">{t.days[d]}</th>
                <td>{site.hours[d] ? `${fmtTime(site.hours[d][0], lang)} – ${fmtTime(site.hours[d][1], lang)}` : t.visit.closedDay}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <TodayMarker />
      </div>
      <div className="visit__media">
        {c.mapEmbed ? (
          <iframe src={c.mapEmbed} title={`${site.brand.name} map`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <figure data-reveal>
            <Photo name={site.media.visit} alt={site.brand.name} sizes="(min-width: 900px) 50vw, 100vw" />
          </figure>
        )}
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */
export function Closing({ lang }) {
  const t = copy(lang);
  const c = t.closing;
  return (
    <section className="closing wrap" aria-labelledby="closing-title">
      <div className="closing__card">
        <div className="closing__bg" aria-hidden="true">
          <div data-drift="0.06" className="closing__drift">
            <Photo name={site.media.visit} alt="" sizes="(min-width: 1280px) 1280px, 100vw" />
          </div>
        </div>
        <div className="closing__body">
          <h2 id="closing-title" className="closing__title">{c.title}</h2>
          <p className="closing__line">{t.hero.sub}</p>
          <div className="closing__actions">
            <a className="btn btn--paper closing__wa" href={waLink(lang)} target="_blank" rel="noopener">
              <WaIcon /> {t.cta.book} <Arrow />
            </a>
          </div>
          <div className="closing__meta">
            <HeroRating text={tx(site.rating, lang)} names={site.reviews.map((r) => r.by)} />
          </div>
        </div>
        <div className="closing__steps">
          <p className="closing__steps-title">{c.stepsTitle}</p>
          <ol>
            {c.steps.map((s, i) => (
              <li key={i}><span className="closing__num">{String(i + 1).padStart(2, "0")}</span>{s}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
