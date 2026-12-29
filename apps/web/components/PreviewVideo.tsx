"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Content } from "@/content/types";

type Props = {
  /** Path without extension, for example "/sites/magnolija". Needs an .mp4 and a .jpg of its first frame. */
  src: string;
  width: number;
  height: number;
  title: string;
  labels: Content["work"]["preview"];
  /** Places the video and its pause button. */
  children: (video: ReactNode, button: ReactNode) => ReactNode;
};

/** Silent looping video with a pause button. Plays only while it is on screen. */
export function PreviewVideo({ src, width, height, title, labels, children }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  /** True when the visitor paused it, or prefers reduced motion and hasn't pressed play. */
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        // Browsers may refuse to autoplay, for example in low power mode. The poster stays then.
        else if (!held.current) element.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const element = video.current;
    if (!element) return;
    held.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  }

  return children(
    <video
      ref={video}
      src={`${src}.mp4`}
      poster={`${src}.jpg`}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />,
    <button
      className="play"
      type="button"
      onClick={toggle}
      aria-label={`${playing ? labels.pause : labels.play}, ${title}`}
    >
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 2l10 6-10 6z"} />
      </svg>
    </button>,
  );
}
