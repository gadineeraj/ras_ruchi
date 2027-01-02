"use client";

import { useEffect, useRef } from "react";

// The background of the frozen top bar, in the page's own colour. The bar is
// BAR design pixels tall: the space above the name's capitals repeated below
// them. The light / dark switch starts a little higher than that, so with the
// page at the very top the fill stops just above the switch, and grows to the
// full height over the first few pixels of scrolling (--sy, set here).
export function TopBarFill() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const set = () => ref.current?.style.setProperty("--sy", `${Math.min(window.scrollY, 200)}px`);
    set();
    window.addEventListener("scroll", set, { passive: true });
    return () => window.removeEventListener("scroll", set);
  }, []);
  return <div ref={ref} aria-hidden className="topbar-fill" />;
}
