import type { ReactNode } from "react";
import { mk } from "@/content/mk";
import { brandStyle, buildMetadata, fontClasses } from "@/lib/site";
import "../globals.css";

export const metadata = buildMetadata(mk);

export default function MkLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mk" className={fontClasses} style={brandStyle}>
      <body>{children}</body>
    </html>
  );
}
