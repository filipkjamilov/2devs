"use client";

import type { Content, SiteId } from "@/content/types";
import { PreviewVideo } from "./PreviewVideo";

type Props = { id: SiteId; href: string; barLabel?: string; title: string; labels: Content["work"]["preview"] };

/** Small browser window with a recording of the website. */
export function SitePreview({ id, href, barLabel, title, labels }: Props) {
  return (
    <PreviewVideo src={`/sites/${id}`} width={800} height={450} title={title} labels={labels}>
      {(video, button) => (
        <div className="preview">
          <div className="bar">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="address" aria-hidden="true">{barLabel ?? href.replace(/^https:\/\/(www\.)?|\/$/g, "")}</span>
            {button}
          </div>
          {/* The text link below the video goes to the same place, so this one is for pointers only. */}
          <a href={href} tabIndex={-1} aria-hidden="true">{video}</a>
        </div>
      )}
    </PreviewVideo>
  );
}
