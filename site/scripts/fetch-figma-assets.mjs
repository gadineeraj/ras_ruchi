// Downloads every layer in asset-list.mjs from Figma into
// ../figma_assets/export, using Figma's REST API. Not yet run: written while
// the Figma connector's monthly call limit was used up.
//
//   FIGMA_TOKEN=<personal access token, scope "File content: read"> npm run fetch-figma
//   npm run assets
//
// Makes 4 API calls in total (Figma limits these per month on View seats):
// one for layer positions, then one each for the SVG, JPG and PNG renders.
// Layers already present in the export folder are skipped.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ASSETS, FILE_KEY, PAGE_ORIGIN } from "./asset-list.mjs";

const token = process.env.FIGMA_TOKEN;
if (!token) { console.error("Set FIGMA_TOKEN to a Figma personal access token."); process.exit(1); }
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../figma_assets/export");
const FRAME = "2440:2"; // "Website Home page"
await fs.mkdir(OUT, { recursive: true });

const api = async (url) => {
  const r = await fetch(`https://api.figma.com/v1/${url}`, { headers: { "X-Figma-Token": token } });
  if (!r.ok) throw new Error(`Figma ${r.status} for ${url.split("?")[0]}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
};
const have = new Set((await fs.readdir(OUT)).map((f) => f.replace(/\.\w+$/, "")));
const want = ASSETS.filter((a) => !have.has(a.id.replace(":", "-")));
if (!want.length) { console.log("Every layer is already exported."); process.exit(0); }

// Where each text layer's ink sits on the page, so outlines land exactly.
const texts = want.filter((a) => a.kind === "text");
if (texts.length) {
  const ids = [FRAME, ...texts.map((a) => a.id)].join(",");
  const { nodes } = await api(`files/${FILE_KEY}/nodes?ids=${encodeURIComponent(ids)}&depth=1`);
  const frame = nodes[FRAME].document.absoluteBoundingBox;
  const file = path.join(OUT, "bounds.json");
  const bounds = await fs.readFile(file, "utf8").then(JSON.parse, () => ({}));
  for (const a of texts) {
    const b = nodes[a.id]?.document?.absoluteRenderBounds;
    if (b) bounds[a.id] = { x: b.x - frame.x - PAGE_ORIGIN.x, y: b.y - frame.y - PAGE_ORIGIN.y };
  }
  await fs.writeFile(file, JSON.stringify(bounds, null, 1));
}

const formatOf = (a) => (a.kind === "text" ? "svg" : a.format);
for (const format of ["svg", "jpg", "png"]) {
  const batch = want.filter((a) => formatOf(a) === format);
  if (!batch.length) continue;
  const scale = format === "svg" ? 1 : 2;
  const { images, err } = await api(`images/${FILE_KEY}?ids=${encodeURIComponent(batch.map((a) => a.id).join(","))}&format=${format}&scale=${scale}&svg_outline_text=true`);
  if (err) throw new Error(err);
  for (const a of batch) {
    const src = images[a.id];
    if (!src) { console.warn(`No render returned for ${a.key} (${a.id})`); continue; }
    const r = await fetch(src);
    await fs.writeFile(path.join(OUT, `${a.id.replace(":", "-")}.${format}`), Buffer.from(await r.arrayBuffer()));
    console.log(`saved ${a.key}.${format}`);
  }
}
console.log("Done. Now run: npm run assets");
