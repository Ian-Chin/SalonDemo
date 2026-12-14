import { site, PAGES, href, LANGS } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return LANGS.flatMap((lang) =>
    PAGES.map((p) => ({ url: site.brand.url + href(lang, p.path), changeFrequency: "monthly", priority: p.id === "home" ? 1 : 0.7 }))
  );
}
