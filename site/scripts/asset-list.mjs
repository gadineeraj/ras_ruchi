// Every Figma layer the home page uses as a file, with its place on the page.
// Coordinates are design pixels on the light-mode page of the Figma frame
// "Website Home page", measured from frame x 2455, y 530. Figma now has the
// header 62px higher than that to make room for the light / dark switch; the
// site keeps the header 27px from the top and fits a smaller switch instead.
// id is the Figma node id; the exported file is <id with ":" as "-">.<ext>.
export const FILE_KEY = "DaFTgYyCp8OppJTwzGEJ0C";
export const PAGE_ORIGIN = { x: 2455, y: 530 };

const t = (id, key, text, x, y, w, h, size, style, fill, opts = {}) =>
  ({ id, key, kind: "text", text, x, y, w, h, size, style, fill, ...opts });
const p = (id, key, x, y, w, h, format = "jpg") => ({ id, key, kind: "photo", x, y, w, h, format });
const v = (id, key, kind, w, h, format = "svg") => ({ id, key, kind, x: 0, y: 0, w, h, format });

const tileX = [74, 591, 1108, 1625, 2144, 2661, 3179, 3696, 4214];
const tileTitles = [
  ["2615:200", "Kaantha embroidery"], ["2615:203", "Ikat weaving"], ["2615:207", "Ajrakh block printing"],
  ["2652:102", "Kalamkari block printing"], ["2655:106", "Screen printing"], ["2652:100", "Tangaliya weaving"],
  ["2655:107", "Rotary printing"], ["2652:98", "Sujani weaving"], ["2714:4389", "Etikoppaka toys"],
];
const tilePhotos = [
  ["2640:17", 74, 4652, 413, 463], ["2694:20", 591, 4652, 414, 466], ["2648:21", 1108, 4652, 413, 466],
  ["2649:26", 1626, 4650, 414, 465], ["2655:111", 2145, 4650, 411, 465], ["2649:22", 2662, 4652, 413, 466],
  ["2655:110", 3180, 4649, 412, 466], ["2714:4394", 3696, 4652, 414, 466], ["2714:4390", 4214, 4652, 414, 466],
];

export const ASSETS = [
  // Display type (LT Remark), exported as outlines.
  t("2448:69", "name", "SHRUCHI JAISWAL", 27, 27, 187, 24, 20, "bold", "#4c5e3e"),
  t("2535:73", "quoteLead", "To make it visible and tangible, we need", 822, 311, 408, 25, 24, "", "#334922"),
  t("2535:74", "heroWhite", "light and\nmaterial.", 715, 363, 573, 257, 134.5, "bold italic", "#ffffff", { lh: 118.4, center: true }),
  t("2535:75", "heroGold", "light and\nmaterial.", 807, 363, 481, 257, 134.5, "bold italic", "#8d6a00", { lh: 118.4, center: true, dx: -92 }),
  t("2455:89", "approach", "A practice rooted in\ntextiles, craft and\ncreative leadership.", 129, 986, 547, 210, 64, "", "#8d6a00", { lh: 70.4 }),
  t("2460:95", "stat1", "5+", 170, 1382, 128, 110, 128, "", "#334922"),
  t("2460:108", "stat2", "7", 536, 1382, 63, 120, 128, "", "#334922"),
  t("2460:113", "stat3", "10+", 800, 1382, 187, 110, 128, "", "#334922"),
  t("2460:115", "stat4", "100+", 1097, 1382, 260, 110, 128, "", "#334922"),
  t("2490:19", "akaaraTitle", "Akaara", 68, 2239.6, 330, 113.7, 112.1, "italic", "#efe9de"),
  t("2490:18", "akaaraDesc", "a collection of Ajrakh prints\nthat gained nationwide popularity", 68, 2358, 510, 90, 38.1, "", "#efe9de", { lh: 45.4 }),
  t("2533:63", "daanaDesc", "Handcrafted collection of\nTangaliya bed set & hand\nknotted rugs", 161, 2719, 388, 220, 38.3, "", "#8d6a00", { lh: 45.6 }),
  t("2533:62", "daanaGold", "daana", 903, 3280, 824, 183, 206.7, "", "#8d6a00"),
  t("2583:25", "daanaCream", "daana", 731, 3095, 678, 291, 206.7, "", "#efe9de", { dx: 172, dy: 185 }),
  t("2586:178", "tydThe", "The", 33, 3687, 160, 113, 95.2, "", "#ffffff"),
  t("2586:182", "tydYellow", "Yellow", 501, 3687, 261, 113, 95.2, "", "#ffffff"),
  t("2586:183", "tydDwelling", "Dwelling", 1070, 3687, 356, 113, 95.2, "", "#ffffff"),
  t("2563:5", "tydDesc", "defining the visual and product\nidentity of an emerging home brand", 166, 4296, 734, 111, 38.3, "", "#ffffff", { lh: 45.6 }),
  ...tileTitles.map(([id, text], i) => t(id, `tileTitle${i}`, text, tileX[i], 5137, 300, 28, 24, "", "#334922")),
  t("2694:15", "allWhite", "All\nprojects", 940, 5447, 573, 257, 134.5, "bold italic", "#ffffff", { lh: 118.4, center: true }),
  t("2694:16", "allBrown", "All\nprojects", 1098, 5447, 355, 257, 134.5, "bold italic", "#a96b40", { lh: 118.4, center: true, dx: -158 }),
  t("2694:31", "ctaTitle", "Have an idea?", 85, 6307, 783, 257, 134.5, "bold", "#efe9de", { lh: 118.4, center: true }),
  t("2694:36", "ctaSub", "Let\u2019s make it happen.", 85, 6512, 547, 70, 64, "", "#efe9de"),
  // Photographs, exported with their Figma crop and colour adjustments.
  p("2535:2", "hero", 129, 134, 678, 603),
  p("2472:191", "akaara", -1, 1794, 1462, 777),
  p("2533:64", "daanaBase", -1, 2914, 1462, 472),
  p("2579:17", "daanaTop", 0, 2804, 1462, 582, "png"),
  p("2586:185", "tyd", -1, 3654, 1462, 769),
  p("2694:3", "allProjects", -1, 5409, 1099, 699),
  ...tilePhotos.map(([id, x, y, w, h], i) => p(id, `tile${i}`, x, y, w, h)),
  // Cursor motifs.
  v("2707:4324", "cursorDefault", "cursor", 63, 77),
  v("2701:55", "cursorAkaara", "cursor", 159, 201),
  v("2703:3385", "cursorDaana", "cursor", 145, 131),
  v("2703:3734", "cursorTyd", "cursor", 204, 200),
  v("2703:3890", "cursorAll", "cursor", 176, 185),
  v("2703:3895", "cursorCta", "cursor", 158, 315),
  // Hero motifs. The first five are Figma layers; the "drive:" ones are Shruchi's
  // PNGs from the Drive folder "top motifs", cropped to their painted area.
  v("2715:4578", "motifTassel", "motif", 170, 209),
  v("2715:4439", "motifPomegranate", "motif", 122, 132),
  v("2715:4479", "motifBlueFlowers", "motif", 133, 234),
  v("2715:4855", "motifRedFlowers", "motif", 138, 213),
  v("2715:4724", "motifBag", "motif", 376, 565, "png"),
  v("drive:fi", "motifFigure", "motif", 215, 743, "png"),
  v("drive:ele", "motifElephant", "motif", 369, 260, "png"),
  v("drive:cus", "motifCushion", "motif", 390, 381, "png"),
  v("drive:pil", "motifBolster", "motif", 819, 319, "png"),
  v("drive:carpet", "motifCarpet", "motif", 478, 792, "png"),
  // Light / dark switch icons.
  v("2733:217", "toggleSun", "icon", 45, 48),
  v("2733:123", "toggleMoon", "icon", 46, 48),
];
