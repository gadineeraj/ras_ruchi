import manifest from "@/data/assets.json";

export type Asset = { id: string; kind: string; src: string; x: number; y: number; w: number; h: number; standIn: boolean };
export const assets = manifest as Record<string, Asset>;

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const url = (src: string) => `${BASE}${src}`;

// One design pixel of the 1461-wide Figma page, scaled to the page's width.
export const u = (n: number) => `calc(var(--u) * ${n})`;
export const box = (x: number, y: number, w?: number, h?: number) => ({
  left: u(x),
  top: u(y),
  ...(w === undefined ? {} : { width: u(w) }),
  ...(h === undefined ? {} : { height: u(h) }),
});
