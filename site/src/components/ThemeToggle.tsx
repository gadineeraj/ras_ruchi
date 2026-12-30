"use client";

import { useEffect, useState } from "react";
import { assets, box, u, url } from "@/lib";

// Light / dark switch, as drawn in the Figma header: a pill with a gold knob
// that sits under the sun in light mode and under the moon in dark mode.
// FIGMA holds the sizes as drawn; SCALE shrinks the pill and its icons (the
// labels keep their 11px). RIGHT and TOP place it under "DESIGNER & CREATIVE".
const SCALE = 0.75;
const FIGMA = { w: 123, h: 62, sun: { x: 8, y: 7 }, moon: { x: 70, y: 7 }, labelGap: 8 };
const RIGHT = 1428;
const TOP = 62;
const W = FIGMA.w * SCALE;
const H = FIGMA.h * SCALE;
const LABEL_Y = H + FIGMA.labelGap * SCALE;

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    // The saved theme is applied to <html> before React starts; mirror it here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };
  const sun = assets.toggleSun;
  const moon = assets.toggleMoon;
  const icon = (a: typeof sun, at: { x: number; y: number }, color: string) => (
    <span className="ink-mask" style={{ ...box(at.x * SCALE, at.y * SCALE, a.w * SCALE, a.h * SCALE), backgroundColor: color, ["--src" as string]: `url(${url(a.src)})` }} />
  );
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" className="theme-toggle" onClick={flip}
      style={box(RIGHT - W, TOP, W, LABEL_Y + 14)}>
      <span className="abs pill" style={{ ...box(0, 0, W, H), borderRadius: u(H / 2), boxShadow: `inset 0 0 0 ${u(1)} var(--ink)` }}>
        <span className="abs knob" style={{ ...box(0, 0, H, H), transform: dark ? `translateX(${u(W - H)})` : "none" }} />
        {icon(sun, FIGMA.sun, dark ? "var(--gold)" : "var(--cream)")}
        {icon(moon, FIGMA.moon, dark ? "var(--cream)" : "var(--ink)")}
      </span>
      <span className="ws nowrap" style={{ ...box(0, LABEL_Y, W / 2), textAlign: "center", fontSize: u(11), fontWeight: 500, color: dark ? "var(--muted)" : "var(--gold)" }}>Light</span>
      <span className="ws nowrap" style={{ ...box(W / 2, LABEL_Y, W / 2), textAlign: "center", fontSize: u(11), fontWeight: 500, color: dark ? "var(--gold)" : "var(--muted)" }}>Dark</span>
    </button>
  );
}
