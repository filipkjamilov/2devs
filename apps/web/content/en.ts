import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  meta: {
    title: "2devs | Web and mobile software",
    description: "2devs builds web systems, mobile apps and websites for companies in North Macedonia and abroad.",
  },
  skipLink: "Skip to content",
  menuLabel: "Main menu",
  nav: {
    work: "Work",
    services: "Services",
    how: "How we work",
    contact: "Contact",
  },
  languageSwitch: {
    locale: "mk",
    href: "/",
    short: "MK",
    label: "Македонска верзија",
  },
  hero: {
    title: "Web and mobile software for growing companies",
    lead: "We build the systems your team uses every day, from back-office tools to the apps your customers open.",
    start: "Start a project",
    seeWork: "See our work",
  },
  work: {
    title: "What we have built",
    fleet: {
      title: "Fleet management for car rental",
      text: "A system built for a car rental company. Staff work with the same data on a computer and on a phone.",
    },
    points: [
      {
        title: "Contracts",
        text: "Every rental is tracked from reservation to return, and the contract prints already filled in.",
      },
      {
        title: "Damage",
        text: "Damage is marked on a drawing of the car, so anything new stands out when it comes back.",
      },
      {
        title: "Deadlines",
        text: "The system warns when registration, insurance or inspection is about to expire, and when a service is due.",
      },
      {
        title: "History",
        text: "Mileage, services and photos of invoices are kept for every vehicle.",
      },
    ],
    overview: {
      today: "Fleet today",
      rented: "Rented",
      available: "Available",
      service: "In service",
      attention: "Needs attention",
      alerts: [
        { title: "Registration expires", vehicle: "Vehicle 4", when: "in 6 days" },
        { title: "Service due", vehicle: "Vehicle 11", when: "in 400 km" },
        { title: "Late return", vehicle: "Vehicle 2", when: "1 day" },
      ],
      caption: "Illustration with made-up data.",
    },
    apps: {
      title: "Mobile apps",
      items: {
        costivo:
          "Tradespeople enter materials and labor, and the app works out the price. The finished quote goes to the client straight from the phone.",
        walletless:
          "All your loyalty cards in one place. The app sorts them by location, so the card for the nearest store comes first.",
      },
    },
    websites: {
      title: "Websites",
      text: "[Client names and links to the sites]",
    },
  },
  services: {
    title: "What we can build for you",
    items: [
      {
        title: "Web systems",
        text: "Bookings, stock, customers, reports. Software shaped around the way you already work.",
      },
      {
        title: "Mobile apps",
        text: "iPhone and Android apps for your customers or for your own team.",
      },
      {
        title: "Websites",
        text: "Fast sites that say clearly what you offer and how to reach you.",
      },
    ],
  },
  how: {
    title: "From first call to support",
    steps: [
      {
        title: "Talk",
        text: "You tell us what slows your work down and what you want to achieve.",
      },
      {
        title: "Proposal",
        text: "You get the scope, timeline and price in writing.",
      },
      {
        title: "Build",
        text: "We show you finished parts regularly, so you can react in time.",
      },
      {
        title: "Support",
        text: "After launch we stay available for fixes and improvements.",
      },
    ],
  },
  contact: {
    title: "Tell us what you need built.",
    details: [
      {
        label: "Email",
        value: "[your email]",
      },
      {
        label: "Phone",
        value: "+389 78 748 743",
      },
      {
        label: "Location",
        value: "North Macedonia",
      },
    ],
  },
  legal: "[Legal company name, registration number, tax number and address]",
};
