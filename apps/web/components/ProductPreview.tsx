"use client";

import type { Content } from "@/content/types";
import { PreviewVideo } from "./PreviewVideo";

type Props = { id: "fleet"; title: string; labels: Content["work"]["preview"] };

/** Wide window with a recording of one of our products. */
export function ProductPreview({ id, title, labels }: Props) {
  return (
    <PreviewVideo src={`/products/${id}`} width={1280} height={720} title={title} labels={labels}>
      {(video, button) => (
        <div className="preview">
          <div className="bar">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="address" aria-hidden="true">{title}</span>
            {button}
          </div>
          {video}
        </div>
      )}
    </PreviewVideo>
  );
}
