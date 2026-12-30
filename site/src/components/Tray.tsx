"use client";

import { useEffect, useRef, useState } from "react";
import { assets, box, u, url } from "@/lib";

// Section 03: the technique tiles as a tray that slides sideways. Arrows show
// only on the sides that still have tiles; the tray also answers a sideways
// trackpad swipe and the arrow keys, and nudges once when it first comes into
// view to show there is more.
const TOP = 4649; // top of the tray on the page
const HEIGHT = 660; // room for five lines of caption under the tiles
const PAGE = 1461;
const MARGIN = 74;
const STEP = 1034; // two tiles
const TILES = [
  "Explored the regional adaptation of Kantha embroidery, a craft rooted in Bengal, through a collection of cushions handcrafted in collaboration with embroiderers from Gujarat.",
  "Explored traditional Ikat weaving through a hands-on project, learning the resist-dyeing technique and creating a handcrafted table runner.",
  "Explored Ajrakh through collaborations with block makers and printers, developing three collections rooted in traditional techniques and contemporary design.",
  "Worked with Kalamkari craftsmen from Pedana, Andhra Pradesh, to create a block-printed bag for a design festival merchandise collection.",
  "Collaborated with traditional Tangaliya weavers of Gujarat to develop a collection of bedcovers and cushions, translating the craft into contemporary home textiles.",
  "Collaborated with traditional Tangaliya weavers of Gujarat to develop a collection of bedcovers and cushions, translating the craft into contemporary home textiles.",
  "Worked with Kalamkari craftsmen from Pedana, Andhra Pradesh, to create a block-printed bag for a design festival merchandise collection.",
  "Studied and documented Sujani weaving in depth, examining its history, techniques, processes, motifs and the communities behind the craft.",
  "Explored traditional Etikoppaka toy-making, crafting three children's toys on a lathe machine and finishing them with natural wax-based colours.",
];
const TITLES = ["Kaantha embroidery", "Ikat weaving", "Ajrakh block printing", "Kalamkari block printing", "Screen printing", "Tangaliya weaving", "Rotary printing", "Sujani weaving", "Etikoppaka toys"];
const last = assets[`tile${TILES.length - 1}`];
const MAX = last.x + last.w + MARGIN - PAGE;

export function Tray() {
  const [offset, setOffset] = useState(0);
  const [nudge, setNudge] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => setOffset((o) => Math.max(0, Math.min(MAX, o + d)));

  useEffect(() => {
    const el = ref.current!;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNudge(true);
        seen.disconnect();
      }
    }, { threshold: 0.6 });
    seen.observe(el);
    // A sideways swipe moves the tray; an up-down scroll is left to the page.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const scale = el.clientWidth / PAGE;
      setOffset((o) => Math.max(0, Math.min(MAX, o + e.deltaX / scale)));
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      seen.disconnect();
      el.removeEventListener("wheel", wheel);
    };
  }, []);

  return (
    <div ref={ref} role="group" aria-label="Crafts and textile techniques" tabIndex={0} className="abs"
      style={{ ...box(0, TOP, PAGE, HEIGHT), overflow: "hidden" }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(STEP / 2);
        if (e.key === "ArrowLeft") go(-STEP / 2);
      }}>
      <div className={`tray-strip ${nudge && offset === 0 ? "nudge" : ""}`} style={{ transform: `translate3d(calc(var(--u) * ${-offset}), 0, 0)` }}>
        {TILES.map((text, i) => {
          const photo = assets[`tile${i}`];
          const title = assets[`tileTitle${i}`];
          const x = [74, 591, 1108, 1625, 2144, 2661, 3179, 3696, 4214][i];
          return (
            <figure key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="abs photo" src={url(photo.src)} style={box(photo.x, photo.y - TOP, photo.w, photo.h)} draggable={false} />
              <figcaption>
                <span aria-hidden className="ink-mask" style={{ ...box(title.x, title.y - TOP, title.w, title.h), ["--src" as string]: `url(${url(title.src)})` }} />
                <span className="ws" style={{ ...box(x, 5173 - TOP, 413), fontSize: u(18), color: "var(--gold)" }}>
                  <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{TITLES[i]}. </span>
                  {text}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <button type="button" className="tray-arrow" aria-label="Previous techniques" hidden={offset <= 0} onClick={() => go(-STEP)}
        style={box(22, 4884 - TOP - 30, 60, 60)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 4 7 12l8 8" /></svg>
      </button>
      <button type="button" className="tray-arrow" aria-label="More techniques" hidden={offset >= MAX} onClick={() => go(STEP)}
        style={box(PAGE - 22 - 60, 4884 - TOP - 30, 60, 60)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 4 8 8-8 8" /></svg>
      </button>
    </div>
  );
}
