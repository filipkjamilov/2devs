import Image, { type StaticImageData } from "next/image";
import costivoIcon from "@/assets/apps/costivo.png";
import walletlessIcon from "@/assets/apps/walletless.png";
import type { AppId, Content } from "@/content/types";
import { AppPreview } from "./AppPreview";

type App = {
  id: AppId;
  name: string;
  icon: StaticImageData;
  /** The phone its screenshots come from. */
  device: "iphone" | "android";
  /** Width of the walkthrough video. All are 900 high. */
  videoWidth: number;
  stores: { name: string; href: string }[];
};

/** Names and store links are the same in every language. Descriptions live in content/. */
const apps: App[] = [
  {
    id: "costivo",
    name: "Costivo",
    icon: costivoIcon,
    device: "iphone",
    videoWidth: 414,
    stores: [{ name: "App Store", href: "https://apps.apple.com/app/id6758861678" }],
  },
  {
    id: "walletless",
    name: "WalletLess",
    icon: walletlessIcon,
    device: "android",
    videoWidth: 426,
    stores: [
      { name: "App Store", href: "https://apps.apple.com/mk/app/walletless-app/id1622182327" },
      { name: "Google Play", href: "https://play.google.com/store/apps/details?id=com.walletless.walletlessApp" },
    ],
  },
];

type Props = { apps: Content["work"]["apps"]; labels: Content["work"]["preview"] };

export function AppList({ apps: { title, items }, labels }: Props) {
  return (
    <div className="apps">
      <h3>{title}</h3>
      <div className="app-grid">
        {apps.map(({ id, name, icon, device, videoWidth, stores }) => (
          <div className="app" key={id}>
            <div>
              <Image src={icon} alt="" width={72} height={72} />
              <h4>{name}</h4>
              <p className="muted">{items[id]}</p>
              <div className="store-links">
                {stores.map((store) => (
                  <a key={store.name} href={store.href} aria-label={`${name}, ${store.name}`}>
                    {store.name}
                  </a>
                ))}
              </div>
            </div>
            <AppPreview id={id} device={device} width={videoWidth} title={name} labels={labels} />
          </div>
        ))}
      </div>
    </div>
  );
}
