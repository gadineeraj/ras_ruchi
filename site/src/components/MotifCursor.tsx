"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { assets, url } from "@/lib";

// Shruchi's motifs as the mouse cursor. The pointer motif is the default; a
// section marked data-cursor="<asset key>" swaps in its own motif while the
// mouse is inside it. Sizes are the Figma sizes, scaled with the page.
const KEYS = ["cursorDefault", "cursorAkaara", "cursorDaana", "cursorTyd", "cursorAll", "cursorCta"] as const;
const SIZE = 1; // 1 = the size drawn in Figma. Lower to shrink every cursor.
// Link glow, in design pixels from the button: begins at `start`, full at `full`.
const NEAR = { start: 260, full: 70 };

export function MotifCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>("cursorDefault");
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    let key = "cursorDefault";
    let seen = false;
    const links = Array.from(document.querySelectorAll<HTMLElement>(".more"));
    // A new page starts with the pointer motif until the mouse says otherwise.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(key);

    const draw = () => {
      frame = 0;
      const scale = (root.clientWidth / 1461) * SIZE;
      el.style.setProperty("--s", String(scale));
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // The motifs are large, so a link button glows softly as the mouse nears it.
      const u = root.clientWidth / 1461;
      for (const link of links) {
        const r = link.getBoundingClientRect();
        const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)) / u;
        link.style.setProperty("--near", Math.min(1, Math.max(0, 1 - (d - NEAR.full) / (NEAR.start - NEAR.full))).toFixed(2));
      }
    };
    const pick = (target: Element | null) => {
      const next = target?.closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "cursorDefault";
      if (next !== key) {
        key = next;
        setActive(next);
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      seen = true;
      pick(e.target as Element | null);
      root.classList.add("has-motif-cursor");
      el.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(draw);
    };
    // Scrolling moves the page under a still mouse: look again at what is there.
    const scroll = () => {
      if (!seen) return;
      pick(document.elementFromPoint(x, y));
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => {
      el.style.opacity = "0";
      for (const link of links) link.style.setProperty("--near", "0");
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    root.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerleave", leave);
      root.removeEventListener("mouseleave", leave);
      root.classList.remove("has-motif-cursor");
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <div ref={ref} className="motif-cursor" aria-hidden>
      {KEYS.map((k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={k} alt="" src={url(assets[k].src)} className={k === active ? "on" : ""}
          style={{ width: `calc(${assets[k].w}px * var(--s, 1))`, height: `calc(${assets[k].h}px * var(--s, 1))`, maxWidth: "none",
            // The pointer motif points with its top-left tip; the others sit centred on the mouse.
            transform: k === "cursorDefault" ? undefined : "translate(-50%, -50%)" }} />
      ))}
    </div>
  );
}
