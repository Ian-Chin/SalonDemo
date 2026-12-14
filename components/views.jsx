import {
  Hero, PageHead, Shortcuts, Story, Prices, Steps, Feature, ServicePhotos, GallerySection,
  GalleryGrid, Team, Reviews, Values, PhotoPair, Visit, Closing,
} from "./sections";
import { site, copy } from "@/lib/site";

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
      <ServicePhotos lang={lang} />
      <Feature lang={lang} />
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
