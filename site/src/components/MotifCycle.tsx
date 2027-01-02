"use client";

import { useEffect, useState } from "react";
import { assets, box, url } from "@/lib";

// The live motif beside "light and material.": each motif shows for 1 s, then
// cross-fades to the next over 0.5 s. Each one has its own place and size,
// measured from Shruchi's placement screenshots (Drive, "top motifs /
// placement"): [key, x, y, width] in design pixels; the height follows from
// the file's proportions. They sit behind all the text (the page places this
// before the hero's words), in the order the screenshots were taken.
const MOTIFS: [string, number, number, number][] = [
  ["motifFigure", 1154, 277, 160],
  ["motifTassel", 1161, 519, 170],
  ["motifBlueFlowers", 1146, 465, 133],
  ["motifPomegranate", 1170, 535, 122],
  ["motifBag", 1029, 336, 376],
  ["motifRedFlowers", 1149, 408, 207],
  ["motifElephant", 1013, 490, 355],
  ["motifCushion", 1122, 476, 258],
  ["motifBolster", 1040, 573, 378],
  ["motifCarpet", 1145, 484, 223],
];
export const MOTIF = { showMs: 1000, fadeMs: 500 };

export function MotifCycle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % MOTIFS.length), MOTIF.showMs + MOTIF.fadeMs);
    return () => clearInterval(id);
  }, []);
  return (
    <div aria-hidden>
      {MOTIFS.map(([k, x, y, w], n) => {
        const a = assets[k];
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={k} alt="" src={url(a.src)} className={`motif ${n === i ? "on" : ""}`}
            style={{ ...box(x, y, w, (w * a.h) / a.w), transitionDuration: `${MOTIF.fadeMs}ms` }} />
        );
      })}
    </div>
  );
}
