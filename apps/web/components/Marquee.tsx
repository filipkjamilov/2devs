import { Fragment } from "react";
import { Chevrons } from "./Chevrons";

/** Decorative strip of moving words. The same words appear as normal text further down the page. */
export function Marquee({ words }: { words: string[] }) {
  // Two identical halves, so moving by half the width loops without a jump.
  const half = [...words, ...words, ...words];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...half, ...half].map((word, index) => (
          <Fragment key={index}>
            <span>{word}</span>
            <Chevrons second="var(--white)" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
