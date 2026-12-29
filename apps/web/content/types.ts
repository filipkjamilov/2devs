export type Locale = "mk" | "en";

type Item = { title: string; text: string };

export type AppId = "costivo" | "walletless";

export type SiteId = "lingva-la-luna" | "magnolija" | "ciconia-apartments" | "studio-lunela" | "walletless";

export type Content = {
  locale: Locale;
  meta: { title: string; description: string };
  skipLink: string;
  menuLabel: string;
  nav: { work: string; services: string; how: string; faq: string };
  languageSwitch: { locale: Locale; href: string; short: string; label: string };
  /** One entry per line of the headline. The second line is outlined and the last is orange. */
  hero: { title: string[]; lead: string; start: string; seeWork: string };
  work: {
    title: string;
    fleet: Item;
    points: Item[];
    overview: {
      today: string;
      rented: string;
      available: string;
      service: string;
      attention: string;
      alerts: { title: string; vehicle: string; when: string }[];
      caption: string;
    };
    preview: { play: string; pause: string };
    apps: { title: string; items: Record<AppId, string> };
    websites: {
      title: string;
      link: string;
      items: (Item & { id: SiteId; href: string })[];
    };
  };
  services: { title: string; items: Item[] };
  how: { title: string; steps: Item[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: { title: string; details: { label: string; value: string; href?: string }[] };
  legal: string;
};
