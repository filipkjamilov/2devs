export type Locale = "mk" | "en";

type Item = { title: string; text: string };

export type AppId = "costivo" | "walletless";

export type Content = {
  locale: Locale;
  meta: { title: string; description: string };
  skipLink: string;
  menuLabel: string;
  nav: { work: string; services: string; how: string; contact: string };
  languageSwitch: { locale: Locale; href: string; short: string; label: string };
  hero: { title: string; lead: string; start: string; seeWork: string };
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
    apps: { title: string; items: Record<AppId, string> };
    websites: Item;
  };
  services: { title: string; items: Item[] };
  how: { title: string; steps: Item[] };
  contact: { title: string; details: { label: string; value: string }[] };
  legal: string;
};
