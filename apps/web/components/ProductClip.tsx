"use client";

import type { Content } from "@/content/types";
import { PreviewVideo } from "./PreviewVideo";

type Props = { title: string; labels: Content["work"]["preview"] };

/** Small window on the cover with a few seconds of the fleet software. */
export function ProductClip({ title, labels }: Props) {
  return (
    <PreviewVideo src="/products/fleet-short" width={960} height={540} title={title} labels={labels}>
      {(video, button) => (
        <div className="window">
          <div className="window-bar">
            <span className="address" aria-hidden="true">{title}</span>
            {button}
          </div>
          {video}
        </div>
      )}
    </PreviewVideo>
  );
}
