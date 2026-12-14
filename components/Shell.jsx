import { Young_Serif, Figtree } from "next/font/google";
import Header from "./Header";
import Footer from "./Footer";
import Effects from "./Effects";
import FloatButtons from "./FloatButtons";
import { TransitionDone } from "./TLink";
import { site, copy, waLink, salonJsonLd } from "@/lib/site";
import "@/app/globals.css";

const display = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

// Runs before first paint: marks JS as available and, on the first visit
// of a session, shows the splash card.
const BOOT =
  "document.documentElement.classList.add('js');" +
  (site.splash
    ? "try{if(!sessionStorage.getItem('splashSeen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('splash')}catch(e){}"
    : "");

/** The html/body frame shared by the English and Malay root layouts. */
export default function Shell({ lang, children }) {
  const t = copy(lang);
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(salonJsonLd(lang)) }} />
      </head>
      <body>
        <div className="splash-card" aria-hidden="true">
          <img className="splash-card__logo" src={site.brand.logo.light} width={site.brand.logo.w} height={site.brand.logo.h} alt="" />
        </div>
        <Header lang={lang} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer lang={lang} />
        <FloatButtons waHref={waLink(lang)} waLabel={t.footer.whatsapp} topLabel={t.footer.top} />
        <Effects />
        <TransitionDone />
      </body>
    </html>
  );
}
