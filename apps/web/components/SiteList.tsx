import Image, { type StaticImageData } from "next/image";
import lingvaLogo from "@/assets/sites/lingva-la-luna.png";
import magnolijaLogo from "@/assets/sites/magnolija.png";
import type { Content, SiteId } from "@/content/types";

export const siteLogos: Record<SiteId, StaticImageData> = {
  "lingva-la-luna": lingvaLogo,
  magnolija: magnolijaLogo,
};

/** Client websites with logo, text and a link. */
export function SiteList({ sites: { title, link, items } }: { sites: Content["work"]["websites"] }) {
  return (
    <div className="websites">
      <h3>{title}</h3>
      <div className="app-grid">
        {items.map((site) => (
          <div className="site" key={site.id}>
            <Image src={siteLogos[site.id]} alt="" width={112} height={112} />
            <div>
              <h4>{site.title}</h4>
              <p className="muted">{site.text}</p>
              <div className="store-links">
                <a href={site.href} aria-label={`${link}, ${site.title}`}>{link}</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
