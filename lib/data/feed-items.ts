import { editorialGuides } from "./editorial-guides";
import { seoArticles } from "./blog-posts";
import type { Locale } from "../i18n";

export type FeedItem = {
  title: string;
  description: string;
  path: string;
  date: string;
};

const englishGuides: FeedItem[] = editorialGuides.map((guide) => ({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: `/blog/${guide.slug}/`,
  date: guide.dateModified,
}));

const englishArticles: FeedItem[] = seoArticles.map((article) => ({
  title: article.metaTitle,
  description: article.metaDescription,
  path: `/blog/${article.slug}/`,
  date: article.datePublished,
}));

const germanItems: FeedItem[] = [
  {
    title: "Lieferzeiten-Checkliste: 8 Fragen vor der Bestellung",
    description:
      "Acht Fragen zu Produktionsstart, Ware-fertig-Datum, Transportstrecke und Puffer – mit Rechenbeispiel und anpassbarer Nachricht an den Lieferanten.",
    path: "/de/lieferzeiten-checkliste/",
    date: "2026-12-28",
  },
  {
    title: "Chinesisches Neujahr 2027: Lieferkette und Bestellschluss",
    description:
      "Feiertage 5.–13. Februar 2027: wie Sie aus Lieferzeit, Transport und Puffer den spätesten Bestelltermin je SKU berechnen – mit Rechenbeispiel.",
    path: "/de/chinesisches-neujahr-2027-lieferkette/",
    date: "2026-12-27",
  },
];

function newestFirst(items: FeedItem[]): FeedItem[] {
  return [...items].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getFeedItems(locale: Locale): FeedItem[] {
  if (locale === "de") return newestFirst(germanItems);
  return newestFirst([...englishGuides, ...englishArticles]);
}

export const feedMeta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "China Supply Radar — Shopify reorder planning guides",
    description:
      "Reorder planning guides for Shopify brands sourcing from China: lead times, days of cover, Chinese New Year shutdowns and stockout cost.",
  },
  de: {
    title: "China Supply Radar — Planungsratgeber für Nachbestellungen",
    description:
      "Ratgeber zur Nachbestellplanung für Shopify-Shops mit Lieferanten in China: Lieferzeiten, Bestandsdeckung, Stillstand zum Neujahrsfest und Fehlmengenkosten.",
  },
};
