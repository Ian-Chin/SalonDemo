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
];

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
    makesOffer: site.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: tx(s.name, lang) } })),
  };
}
