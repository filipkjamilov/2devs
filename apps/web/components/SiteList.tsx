import Image, { type StaticImageData } from "next/image";
import walletlessIcon from "@/assets/apps/walletless.png";
import ciconiaLogo from "@/assets/sites/ciconia-apartments.png";
import lingvaLogo from "@/assets/sites/lingva-la-luna.png";
import magnolijaLogo from "@/assets/sites/magnolija.png";
import sukaloLogo from "@/assets/sites/sukalo.svg";
import type { Content, SiteId } from "@/content/types";
import { SitePreview } from "./SitePreview";

/** A site without a logo here shows its initial instead. */
export const siteLogos: Partial<Record<SiteId, StaticImageData>> = {
  "lingva-la-luna": lingvaLogo,
  magnolija: magnolijaLogo,
  "ciconia-apartments": ciconiaLogo,
  sukalo: sukaloLogo,
  walletless: walletlessIcon,
};

type Props = { sites: Content["work"]["websites"]; labels: Content["work"]["preview"] };

/** Client and demo websites with a short recording, logo or initial, text and a link. */
export function SiteList({ sites: { title, link, items }, labels }: Props) {
  return (
    <div className="websites">
      <h3>{title}</h3>
      <div className="app-grid">
        {items.map((site) => {
          const logo = siteLogos[site.id];
          return (
            <div className="site" key={site.id}>
              <SitePreview id={site.id} href={site.href} barLabel={site.barLabel} title={site.title} labels={labels} />
              <div className="site-text">
                <div className="site-name">
                  {logo ? (
                    <Image src={logo} alt="" width={64} height={64} />
                  ) : (
                    <span className="initial" aria-hidden="true">{site.title.split(" ").at(-1)?.[0]}</span>
                  )}
                  <h4>{site.title}</h4>
                </div>
                <p className="muted">{site.text}</p>
                <div className="store-links">
                  <a href={site.href} aria-label={`${link}, ${site.title}`}>{link}</a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
