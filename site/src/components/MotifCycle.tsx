"use client";

import { useEffect, useState } from "react";
import { assets, box, url } from "@/lib";

// The live motif beside "light and material.": each motif shows for 1 s, then
// cross-fades to the next over 0.5 s. Every motif is drawn at its Figma size
// and stands on one base line (y 830), high enough above "01 / The Approach"
// (y 896) to stay on the first screen of a laptop, growing
// upward from there. They share the centre cx; one too wide for that moves
// left until its right side sits on the `right` margin. They are drawn behind
// the words. The bag (motif5) is the one exception to full size: it is too
// large for the space beside the words, so SHRINK scales it until it clears them.
const KEYS = ["motif0", "motif1", "motif2", "motif3", "motif4", "motif5"];
export const MOTIF = { cx: 1300, base: 830, right: 1440, showMs: 1000, fadeMs: 500 };

const SHRINK: Record<string, number> = { motif5: 0.745 };

export function MotifCycle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % KEYS.length), MOTIF.showMs + MOTIF.fadeMs);
    return () => clearInterval(id);
  }, []);
  return (
    <div aria-hidden>
      {KEYS.map((k, n) => {
        const a = assets[k];
        const s = SHRINK[k] ?? 1;
        const w = a.w * s;
        const h = a.h * s;
        const left = Math.min(MOTIF.cx, MOTIF.right - w / 2) - w / 2;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={k} alt="" src={url(a.src)} className={`motif ${n === i ? "on" : ""}`}
            style={{ ...box(left, MOTIF.base - h, w, h), transitionDuration: `${MOTIF.fadeMs}ms` }} />
        );
      })}
    </div>
  );
}
