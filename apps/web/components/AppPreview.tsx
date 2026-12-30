"use client";

import type { AppId, Content } from "@/content/types";
import { PreviewVideo } from "./PreviewVideo";

type Props = { id: AppId; device: "iphone" | "android"; width: number; title: string; labels: Content["work"]["preview"] };

/** Phone with a walkthrough of the app, made from its store screenshots. */
export function AppPreview({ id, device, width, title, labels }: Props) {
  return (
    <PreviewVideo src={`/apps/${id}`} width={width} height={900} title={title} labels={labels}>
      {(video, button) => (
        <div className="phone">
          <div className={`device ${device}`}>{video}</div>
          {button}
        </div>
      )}
    </PreviewVideo>
  );
}
