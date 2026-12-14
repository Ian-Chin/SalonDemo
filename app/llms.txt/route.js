import { site, copy, tx, PAGES, href, hoursText, faqItems } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants and answer engines (llmstxt.org), built from site.config.js. */
export function GET() {
  const t = copy("en");
  const c = site.contact;
  const url = (path) => site.brand.url + path;
  const lines = [
    `# ${site.brand.name}`,
    "",
    `> Hair salon in ${site.brand.area}. ${t.hero.sub}`,
    "",
    `- Address: ${c.street}, ${c.locality}, ${c.postcode} ${c.region}`,
    `- Phone and WhatsApp: ${c.phoneDisplay}`,
    `- Hours: ${hoursText("en")}`,
    `- Languages: English, Bahasa Melayu`,
    "",
    "## Services and prices",
    ...site.services.map((s) => {
      const prices = site.levels.filter((l) => s.prices[l.id]).map((l) => `${tx(l.label, "en")} ${tx(s.prices[l.id], "en")}`).join(", ");
      return `- [${tx(s.name, "en")}](${url(href("en", "/services/"))}#${s.id}): ${tx(s.desc, "en")}. ${prices}.`;
    }),
    "",
    "## Pages",
    ...PAGES.map((p) => `- [${t.nav[p.id]}](${url(href("en", p.path))}): ${t.pages[p.id].desc.replace(/\{brand\}/g, site.brand.name).replace(/\{area\}/g, site.brand.area)}`),
    "",
    "## Common questions",
    ...faqItems("en").flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
