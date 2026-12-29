import type { ReactNode } from "react";
import { en } from "@/content/en";
import { brandStyle, buildMetadata, fontClasses } from "@/lib/site";
import "../globals.css";

export const metadata = buildMetadata(en);

export default function EnLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontClasses} style={brandStyle}>
      <body>{children}</body>
    </html>
  );
}
