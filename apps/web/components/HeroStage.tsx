import Image from "next/image";
import costivoIcon from "@/assets/apps/costivo.png";
import walletlessIcon from "@/assets/apps/walletless.png";
import type { Content, SiteId } from "@/content/types";
import { Chevrons } from "./Chevrons";
import { ProductClip } from "./ProductClip";
import { siteLogos } from "./SiteList";

/** Kept off the cover: Sukalo is a demo, not a client, and WalletLess is already there as an app. */
const notOnCover: SiteId[] = ["sukalo", "walletless"];

type Props = { products: Content["products"]; work: Content["work"] };

/** The symbol, the app icons and the client logos as decoration, around a short clip of the fleet software. */
export function HeroStage({ products, work }: Props) {
  return (
    <div className="stage">
      <Chevrons first="var(--white)" />
      <div className="tile" aria-hidden="true">
        <Image src={costivoIcon} alt="" width={64} height={64} loading="eager" />
        <span>Costivo</span>
      </div>
      <div className="tile" aria-hidden="true">
        <Image src={walletlessIcon} alt="" width={64} height={64} loading="eager" />
        <span>WalletLess</span>
      </div>
      {work.websites.items.map(({ id, title }) => {
        const logo = !notOnCover.includes(id) && siteLogos[id];
        return logo && (
          <div className="tile" key={id} aria-hidden="true">
            <Image src={logo} alt="" width={64} height={64} loading="eager" />
            <span>{title}</span>
          </div>
        );
      })}
      {/* Last, so the numbered tile positions in globals.css stay the same. */}
      <ProductClip title={products.fleet.title} caption={products.recording} labels={work.preview} />
    </div>
  );
}
