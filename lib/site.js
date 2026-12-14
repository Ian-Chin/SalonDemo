import site from "@/site.config";

export { site };

export const LANGS = ["en", "ms"];

export const PAGES = [
  { id: "home", path: "/" },
  { id: "services", path: "/services/" },
  { id: "about", path: "/about/" },
  { id: "team", path: "/team/" },
  { id: "gallery", path: "/gallery/" },
  { id: "visit", path: "/visit/" },
  { id: "sitemap", path: "/sitemap/" },
];

export const LANG_NAMES = { en: "English", ms: "Bahasa Melayu" };

/** Same page in the other language. */
export function otherLangPath(lang, pathname) {
  if (lang === "en") return `/ms${pathname === "/" ? "/" : pathname}`;
  return pathname.replace(/^\/ms/, "") || "/";
}

export const fill = (str, vars = {}) =>
  str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

export const brandVars = () => ({ brand: site.brand.name, area: site.brand.area });

/** Copy dictionary for a language. */
export const copy = (lang) => site.copy[lang] || site.copy.en;

/** Pick the language variant of a { en, ms } value. */
export const tx = (v, lang) => (v == null ? "" : typeof v === "string" ? v : v[lang] ?? v.en ?? "");

/** Localised path: English at the root, Malay under /ms. */
export const href = (lang, path = "/") => (lang === "ms" ? `/ms${path}` : path);

export const pageHref = (lang, id) => href(lang, PAGES.find((p) => p.id === id).path);

export const serviceById = (id) => site.services.find((s) => s.id === id);

export const waLink = (lang, serviceName) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    fill(tx(site.whatsappText, lang), {
      brand: site.brand.name,
      service: serviceName || tx(site.whatsappGeneric, lang),
    })
  )}`;

export const telLink = () => `tel:${site.contact.phone}`;

export const WEEK = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export const fmtTime = (s, lang) => {
  const [h, m] = s.split(":").map(Number);
  if (lang === "ms") return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${h >= 12 ? "pm" : "am"}`;
};

/** Next.js metadata for a page in a language. */
export function pageMeta(lang, id) {
  const c = copy(lang).pages[id];
  const vars = brandVars();
  const path = href(lang, PAGES.find((p) => p.id === id).path);
  const title = fill(c.title, vars);
  const description = fill(c.desc, vars);
  return {
    title,
    description,
    metadataBase: new URL(site.brand.url),
    alternates: {
      canonical: path,
      languages: {
        en: href("en", PAGES.find((p) => p.id === id).path),
        ms: href("ms", PAGES.find((p) => p.id === id).path),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.brand.name,
      title,
      description,
      url: path,
      locale: lang === "ms" ? "ms_MY" : "en_MY",
      images: [{ url: site.media.og, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function salonJsonLd(lang) {
  const dayNames = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const nums = site.services
    .flatMap((s) => Object.values(s.prices))
    .map((p) => parseInt(String(p ?? "").replace(/\D/g, ""), 10))
    .filter((n) => n > 0);
  const c = site.contact;
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: site.brand.name,
    description: fill(copy(lang).pages.home.desc, brandVars()),
    areaServed: { "@type": "City", name: site.brand.area },
    knowsLanguage: ["en", "ms"],
    url: site.brand.url,
    image: site.brand.url + site.media.og,
    telephone: c.phone,
    email: c.email,
    priceRange: nums.length ? `RM ${Math.min(...nums)} - RM ${Math.max(...nums)}` : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.street,
      addressLocality: c.locality,
      postalCode: c.postcode,
      addressRegion: c.region,
      addressCountry: c.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
    hasMap: c.mapsUrl,
    openingHoursSpecification: WEEK.filter((d) => site.hours[d]).map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayNames[d],
      opens: site.hours[d][0],
      closes: site.hours[d][1],
    })),
    sameAs: [site.socials.instagram, site.socials.facebook, site.socials.tiktok].filter(Boolean),
    makesOffer: site.services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: tx(s.name, lang), description: tx(s.desc, lang) },
    })),
  };
}

/** Opening hours as one sentence per run of matching days, e.g. "Tuesday to Thursday, 10am to 8pm." */
export function hoursText(lang) {
  const t = copy(lang);
  const h = t.hoursText;
  const runs = [];
  for (const d of WEEK) {
    const key = site.hours[d] ? site.hours[d].join("-") : null;
    const last = runs[runs.length - 1];
    if (last && last.key === key) last.days.push(d);
    else runs.push({ key, days: [d] });
  }
  const open = runs.filter((r) => r.key).map((r) => {
    const [a, b] = site.hours[r.days[0]];
    const first = t.days[r.days[0]];
    const span = r.days.length > 1 ? fill(h.join, { from: first, to: t.days[r.days[r.days.length - 1]] }) : first;
    return `${span}, ${fill(h.range, { a: fmtTime(a, lang), b: fmtTime(b, lang) })}.`;
  });
  const closed = WEEK.filter((d) => !site.hours[d]).map((d) => t.days[d]);
  if (closed.length) open.push(fill(h.closed, { days: closed.join(", ") }));
  return open.join(" ");
}

const fullAddress = () => {
  const c = site.contact;
  return `${c.street}, ${c.locality}, ${c.postcode} ${c.region}`;
};

/** Stylist-level price, or the first level that offers the service. */
const startPrice = (id, lang) => {
  const s = serviceById(id);
  if (!s) return "";
  const lvl = site.levels.find((l) => s.prices[l.id]);
  return lvl ? tx(s.prices[lvl.id], lang) : "";
};

/** FAQ entries with config facts filled in. */
export function faqItems(lang, limit) {
  const vars = {
    ...brandVars(),
    phone: site.contact.phoneDisplay,
    address: fullAddress(),
    hours: hoursText(lang),
  };
  const fillAll = (str) =>
    fill(str, vars).replace(/\{price:([\w-]+)\}/g, (m, id) => startPrice(id, lang) || m);
  return (site.faq || []).slice(0, limit || undefined).map((f) => ({ q: fillAll(tx(f.q, lang)), a: fillAll(tx(f.a, lang)) }));
}

export const faqJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
