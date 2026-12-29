import type { Metadata } from "next";
import Link from "next/link";
import { brandStyle, fontClasses } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = { title: "404 | 2devs" };

export default function GlobalNotFound() {
  return (
    <html lang="mk" className={fontClasses} style={brandStyle}>
      <body>
        <main className="not-found">
          <h1>Страницата не постои</h1>
          <Link className="btn solid" href="/">Кон почетната</Link>
          <div lang="en">
            <p>This page does not exist.</p>
            <Link href="/en/">Go to the English home page</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
