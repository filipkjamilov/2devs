import Image from "next/image";
import costivoIcon from "@/assets/apps/costivo.png";
import walletlessIcon from "@/assets/apps/walletless.png";
import type { Content } from "@/content/types";
import { Chevrons } from "./Chevrons";
import { FleetCars } from "./FleetOverview";
import { siteLogos } from "./SiteList";

type Props = {
  labels: Content["work"]["overview"];
  sites: Content["work"]["websites"]["items"];
};

/** Decoration for the hero: the symbol, a drawing of the fleet dashboard, the app icons and the client logos. */
export function HeroStage({ labels, sites }: Props) {
  return (
    <div className="stage" aria-hidden="true">
      <Chevrons first="var(--white)" />
      <div className="window">
        <p className="window-bar">{labels.caption}</p>
        <div className="window-body">
          <FleetCars labels={labels} />
        </div>
      </div>
      <div className="tile">
        <Image src={costivoIcon} alt="" width={64} height={64} loading="eager" />
        <span>Costivo</span>
      </div>
      <div className="tile">
        <Image src={walletlessIcon} alt="" width={64} height={64} loading="eager" />
        <span>WalletLess</span>
      </div>
      {sites.map(({ id, title }) => {
        // WalletLess is already here as an app.
        const logo = id !== "walletless" && siteLogos[id];
        return logo && (
          <div className="tile" key={id}>
            <Image src={logo} alt="" width={64} height={64} loading="eager" />
            <span>{title}</span>
          </div>
        );
      })}
    </div>
  );
}
