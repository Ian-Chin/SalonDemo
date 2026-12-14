"use client";

import { usePathname } from "next/navigation";
import { LANGS, LANG_NAMES, otherLangPath } from "@/lib/site";

const norm = (p) => (p.endsWith("/") ? p : p + "/");

export default function LangSwitch({ lang, label }) {
  const pathname = norm(usePathname() || "/");
  return (
    <nav className="langs" aria-label={label}>
      {LANGS.map((l) =>
        l === lang ? (
          <span key={l} className="langs__item" aria-current="true" lang={l}>{LANG_NAMES[l]}</span>
        ) : (
          <a key={l} className="langs__item" href={otherLangPath(lang, pathname)} hrefLang={l} lang={l}>{LANG_NAMES[l]}</a>
        )
      )}
    </nav>
  );
}
