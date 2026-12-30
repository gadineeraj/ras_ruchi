// Copies the Figma exports in ../figma_assets/export into public/figma and
// writes src/data/assets.json, the manifest the pages read. A layer with no
// export yet gets a labelled stand-in, so the site always builds; rerun this
// (npm run assets) after adding exports and the stand-ins are replaced.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ASSETS, PAGE_ORIGIN } from "./asset-list.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.resolve(ROOT, "../figma_assets/export");
const OUT = path.join(ROOT, "public/figma");
const EXTS = ["svg", "png", "jpg", "jpeg", "webp"];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const exists = (f) => fs.access(f).then(() => true, () => false);
let bounds = {};
if (await exists(path.join(SRC, "bounds.json"))) bounds = JSON.parse(await fs.readFile(path.join(SRC, "bounds.json"), "utf8"));

// SVGs exported through the Figma connector are wrapped in the frame's dark
// background and record the frame offset; remove the first and read the second.
function unwrapSvg(svg) {
  let at = null;
  svg = svg.replace(/<rect width="[\d.]+" height="[\d.]+" fill="#292929"\/>\n?/, "");
  svg = svg.replace(/<rect width="18477" height="8677" transform="translate\((-?[\d.]+) (-?[\d.]+)\)" fill="#292929"\/>\n?/, (_, x, y) => {
    at = { x: -x - PAGE_ORIGIN.x, y: -y - PAGE_ORIGIN.y };
    return "";
  });
  const size = svg.match(/<svg width="([\d.]+)" height="([\d.]+)"/);
  return { svg, at, w: size ? +size[1] : null, h: size ? +size[2] : null };
}

// Type exported from the Figma app is sized to its text box, but italics and
// shadows reach past the box. Widen the canvas so nothing is cut off.
const PAD = 24;
function padSvg(svg, w, h) {
  return svg.replace(/<svg width="[\d.]+" height="[\d.]+" viewBox="0 0 [\d.]+ [\d.]+"/,
    `<svg width="${w + PAD * 2}" height="${h + PAD * 2}" viewBox="${-PAD} ${-PAD} ${w + PAD * 2} ${h + PAD * 2}"`);
}

function standIn(a) {
  if (a.kind === "text") {
    const lines = a.text.split("\n");
    const lh = a.lh ?? a.size * 1.19;
    const top = a.center ? (a.h - lh * lines.length) / 2 : 0;
    const weight = a.style.includes("bold") ? 700 : 400;
    const slant = a.style.includes("italic") ? "italic" : "normal";
    const spans = lines.map((l, i) => `<tspan x="${a.dx ?? 0}" y="${(top + (a.dy ?? 0) + lh * i + lh / 2 + a.size * 0.34).toFixed(1)}">${esc(l)}</tspan>`).join("");
    return `<svg width="${a.w}" height="${a.h}" viewBox="0 0 ${a.w} ${a.h}" xmlns="http://www.w3.org/2000/svg"><text font-family="Georgia, 'Times New Roman', serif" font-size="${a.size}" font-weight="${weight}" font-style="${slant}" letter-spacing="${(-0.01 * a.size).toFixed(2)}" fill="${a.fill}">${spans}</text></svg>`;
  }
  const label = `<text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.max(11, Math.min(a.w, a.h) / 12).toFixed(0)}" fill="#686761">${esc(a.key)} · ${a.id}</text>`;
  if (a.kind === "photo") return `<svg width="${a.w}" height="${a.h}" viewBox="0 0 ${a.w} ${a.h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="${a.key === "daanaTop" ? "none" : "#cfc8ba"}"/>${a.key === "daanaTop" ? "" : label}</svg>`;
  if (a.kind === "cursor") return a.key === "cursorDefault"
    ? `<svg width="${a.w}" height="${a.h}" viewBox="0 0 ${a.w} ${a.h}" xmlns="http://www.w3.org/2000/svg"><path d="M4 3 L${a.w - 8} ${a.h * 0.55} L${a.w * 0.42} ${a.h * 0.62} L${a.w * 0.3} ${a.h - 6} Z" fill="#4c5e3e" stroke="#efe9de" stroke-width="2"/></svg>`
    : `<svg width="${a.w}" height="${a.h}" viewBox="0 0 ${a.w} ${a.h}" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50%" cy="50%" rx="${a.w / 2 - 4}" ry="${a.h / 2 - 4}" fill="none" stroke="#ffffff" stroke-width="3"/><ellipse cx="50%" cy="50%" rx="${a.w / 2 - 8}" ry="${a.h / 2 - 8}" fill="none" stroke="#9e0d0d" stroke-width="1.5"/></svg>`;
  return `<svg width="${a.w}" height="${a.h}" viewBox="0 0 ${a.w} ${a.h}" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="${a.w - 4}" height="${a.h - 4}" rx="${Math.min(a.w, a.h) / 2}" fill="none" stroke="#8d6a00" stroke-width="2" stroke-dasharray="6 6"/>${label}</svg>`;
}

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
const manifest = {};
const missing = [];
for (const a of ASSETS) {
  const base = a.id.replace(":", "-");
  let ext = null;
  for (const e of EXTS) if (await exists(path.join(SRC, `${base}.${e}`))) { ext = e; break; }
  const entry = { id: a.id, kind: a.kind, x: a.x, y: a.y, w: a.w, h: a.h, standIn: !ext };
  if (!ext) {
    missing.push(`${a.key} (${a.id})`);
    await fs.writeFile(path.join(OUT, `${base}.svg`), standIn(a));
    entry.src = `/figma/${base}.svg`;
  } else if (ext === "svg") {
    const u = unwrapSvg(await fs.readFile(path.join(SRC, `${base}.svg`), "utf8"));
    const b = bounds[a.id] ?? u.at;
    const pad = a.kind === "text" && !b && u.w && /viewBox="0 0 /.test(u.svg);
    await fs.writeFile(path.join(OUT, `${base}.svg`), pad ? padSvg(u.svg, u.w, u.h) : u.svg);
    entry.src = `/figma/${base}.svg`;
    if (b && a.kind === "text") Object.assign(entry, { x: b.x, y: b.y });
    if (pad) Object.assign(entry, { x: a.x - PAD, y: a.y - PAD, w: u.w + PAD * 2, h: u.h + PAD * 2 });
    else if (u.w && ["text", "cursor", "motif", "icon"].includes(a.kind)) Object.assign(entry, { w: u.w, h: u.h });
  } else {
    await fs.copyFile(path.join(SRC, `${base}.${ext}`), path.join(OUT, `${base}.${ext}`));
    entry.src = `/figma/${base}.${ext}`;
  }
  manifest[a.key] = entry;
}
await fs.mkdir(path.join(ROOT, "src/data"), { recursive: true });
await fs.writeFile(path.join(ROOT, "src/data/assets.json"), JSON.stringify(manifest, null, 1));
console.log(`${ASSETS.length - missing.length} of ${ASSETS.length} Figma exports in place.`);
if (missing.length) console.log(`Stand-ins used for ${missing.length}:\n  ${missing.join("\n  ")}`);
