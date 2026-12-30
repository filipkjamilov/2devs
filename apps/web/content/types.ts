export type Locale = "mk" | "en";

type Item = { title: string; text: string };

export type AppId = "costivo" | "walletless";

export type SiteId = "lingva-la-luna" | "magnolija" | "ciconia-apartments" | "studio-lunela" | "sukalo" | "walletless";

export type Content = {
  locale: Locale;
  meta: { title: string; description: string };
  skipLink: string;
  menuLabel: string;
  nav: { products: string; work: string; services: string; how: string; faq: string };
  languageSwitch: { locale: Locale; href: string; short: string; label: string };
  /** One entry per line of the headline. The second line is outlined and the last is orange. */
  hero: { title: string[]; lead: string; start: string; seeWork: string };
  products: {
    title: string;
    fleet: Item;
    points: Item[];
  };
  work: {
    title: string;
    preview: { play: string; pause: string };
    apps: { title: string; items: Record<AppId, string> };
    websites: {
      title: string;
      link: string;
      /** `barLabel` replaces the address in the small browser window, for sites without their own domain. */
      items: (Item & { id: SiteId; href: string; barLabel?: string })[];
    };
  };
  services: { title: string; items: Item[] };
  how: { title: string; steps: Item[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: { title: string; cta: string; details: { label: string; value: string; href?: string }[] };
};
