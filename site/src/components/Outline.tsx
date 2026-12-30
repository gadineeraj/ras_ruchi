import { assets, box, u, url } from "@/lib";

// A piece of LT Remark display type, placed where Figma has it. The visible
// glyphs are an image, so the words are given to screen readers separately.
export function Outline({ name, themed, dx = 0, dy = 0 }: { name: string; themed?: boolean; dx?: number; dy?: number }) {
  const a = assets[name];
  const style = box(a.x - dx, a.y - dy, a.w, a.h);
  if (themed) return <span aria-hidden className="ink-mask" style={{ ...style, ["--src" as string]: `url(${url(a.src)})` }} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img aria-hidden alt="" className="abs" src={url(a.src)} style={style} draggable={false} />;
}

export function Photo({ name, dx = 0, dy = 0, className = "" }: { name: string; dx?: number; dy?: number; className?: string }) {
  const a = assets[name];
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" className={`abs photo ${className}`} src={url(a.src)} style={box(a.x - dx, a.y - dy, a.w, a.h)} draggable={false} />;
}

// "View Collection" with its rule and arrow, as drawn in Figma.
export function More({ label, x, y, w, color, weight = 500, rule = 1.5, shadow }: { label: string; x: number; y: number; w: number; color: string; weight?: number; rule?: number; shadow?: string }) {
  return (
    <span className="abs more" style={{ ...box(x, y, w, 25 + rule / 2), color }}>
      <span className="ws nowrap" style={{ left: u(1), top: 0, fontSize: u(16), fontWeight: weight, textShadow: shadow }}>{label}</span>
      <span className="chev" style={{ right: u(3.5), top: u(7.5), width: u(8), height: u(8), borderTopWidth: u(2), borderRightWidth: u(2) }} />
      <span className="rule" style={{ height: u(rule) }} />
    </span>
  );
}
