import type { Metadata } from "next";
import { Fira_Sans_Extra_Condensed, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import type { CSSProperties } from "react";
import { colors } from "@2devs/brand";
import socialShare from "@2devs/brand/logo/png/social-share.png";
import type { Content } from "@/content/types";

const heading = Fira_Sans_Extra_Condensed({
  subsets: ["latin", "cyrillic"],
  weight: ["800", "900"],
  variable: "--font-heading",
});

const label = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["500"],
  variable: "--font-label",
});

const body = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const fontClasses = `${heading.variable} ${label.variable} ${body.variable}`;

/** Exposes each brand color to CSS as --carbon, --ember and so on. */
export const brandStyle = Object.fromEntries(
  Object.entries(colors).map(([name, value]) => [`--${name}`, value]),
) as CSSProperties;

/** The public address, for example https://2devs.mk. Unset until launch. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export function buildMetadata({ locale, meta }: Content): Metadata {
  const base: Metadata = { title: meta.title, description: meta.description };

  // Without a public address this is a draft, so keep it out of search engines.
  if (!siteUrl) return { ...base, robots: { index: false, follow: false } };

  return {
    ...base,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: locale === "mk" ? "/" : "/en/",
      languages: { mk: "/", en: "/en/", "x-default": "/en/" },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: locale === "mk" ? "mk_MK" : "en_US",
      type: "website",
      images: [{ url: socialShare.src, width: 1200, height: 630, alt: "2devs" }],
    },
  };
}
