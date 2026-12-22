// ---------------------------------------------------------------------------
// The room of the illustrated header: it takes the mood of the active scene
// ---------------------------------------------------------------------------
import { ART } from "./styles-2.js";

const sceneR = (x, y, w, h, fill, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ""} ${extra}/>`;
const sceneP = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const sceneL = (d, stroke, w = 1, extra = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sceneO = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const sceneSeq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const scenePlant = (x, y, s, night) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${sceneP("M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10", night ? "#2f7a4e" : "#4aa564")}` +
  `${sceneP("M-7 -11H7L5 0H-5Z", night ? "#8a4a2c" : "#d0744a")}${sceneR(-8, -13, 16, 3.2, night ? "#9b5635" : "#e08a5e", 1)}</g>`;
const sceneGlow = (id, x, y, rx, ry, color, o) =>
  `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>` +
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
const sceneCloud = (x, y, s, fill, line) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${fill}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>` +
  `${sceneL("M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6", line, 1.5, 'opacity=".75"')}</g>`;

// The mood of a scene, from the words of its name (beginnings of words, without accents, in the card's languages): a
// film night, a morning; null for any other scene, whose room is simply lit.
const SCENE_MOODS = {
  cinema: "movie film cine kino tv tele theater theatre bio$ elokuv mozi фильм филм кино телев ταινι σινεμ",
  morning: "morning matin morgen manana mattin ochtend manha poranek rano$ jutro jutra diminea morgon reggel rano wake reveil aufwach sunrise breakfast dejeuner$ утр ранок сутрин јутр πρωι rits rita$",
};
export const sceneMood = (names) => {
  const words = (names || []).join(" ").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").split(/[^\p{L}]+/u).filter(Boolean);
  for (const [mood, list] of Object.entries(SCENE_MOODS))
    if (list.split(" ").some((w) => words.some((x) => (w.endsWith("$") ? x === w.slice(0, -1) : x.startsWith(w))))) return mood;
  return null;
};

const SCENE_STARS = [[238, 17, 0.6], [246, 30, 0.5], [256, 14, 0.55], [262, 34, 0.5], [272, 20, 0.5]];

// A film on the screen between two speakers, seats, popcorn, a light strip under the ceiling
const sceneCinema = (uid, k, night) => {
  const speaker = (x) =>
    sceneR(x, 36, 17, 44, k("#3d4854", "#262f3a"), 3) + [[47, 3.6], [64, 6]].map(([y, q]) => sceneO(x + 8.5, y, q, "#6b7786") + sceneO(x + 8.5, y, q * 0.6, "#222b36") + sceneO(x + 8.5, y, q * 0.25, "#8b98a8")).join("");
  const seat = (x) =>
    `<g transform="translate(${x} 80)">${sceneP("M3 -22q0 -5 5 -5h18q5 0 5 5v14H3Z", k("#8a3bb5", "#5f2a85"))}${sceneP("M0 -12q0 -3 3 -3t3 3v5h22v-5q0 -3 3 -3t3 3v10q0 2 -2 2H2q-2 0 -2 -2Z", k("#6f2b98", "#4a1f69"))}</g>`;
  return (
    sceneGlow(`sc-led-${uid}`, 326, 28, 120, 50, "#ff5fc4", night ? 0.35 : 0.28) +
    `<g class="sc-strip">${sceneR(214, 3, 216, 3, "#ff5fc4", 1.5)}${sceneR(214, 3, 216, 1.2, "#ffd0ee", 0.6)}</g>` +
    `<defs><linearGradient id="sc-film-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27377a"/><stop offset="1" stop-color="#f08a5d"/></linearGradient></defs>` +
    sceneR(262, 9, 124, 48, "#14101f", 2) +
    sceneR(265, 12, 118, 42, `url(#sc-film-${uid})`, 0.5) +
    `<circle class="sc-filmsun" cx="346" cy="38" r="9" fill="#ffd98a"/>` +
    sceneP("M265 54l24 -19l18 11l20 -16l24 17l14 -9l18 16Z", "#2b1f4f") +
    sceneP("M265 54l40 -9l30 6l48 -4v7Z", "#1a1233") +
    sceneSeq(6, (i) => sceneO(274 + i * 15, 17 + ((i * 7) % 9), 0.8, "#fff", `class="sc-star${i % 2 ? " tw" : ""}"`)) +
    speaker(238) +
    speaker(394) +
    [258, 296, 334].map(seat).join("") +
    sceneP("M374 66h14l-2 14h-10Z", "#fff") +
    sceneL("M378 67l1 12M384 67l-1 12", "#e5383b", 2.4) +
    [[376, 64], [381, 62], [386, 64], [379, 60], [384, 60]].map(([x, y]) => sceneO(x, y, 2.5, "#ffe9a8")).join("")
  );
};

// The living room: a window, a plant, the floor lamp and the card's own sofa under its lamp (ART); in the morning the
// window is wide, the sun comes in and a hot cup waits on the side table
const sceneLiving = (uid, k, night, morning) => {
  const [x, w] = morning ? [226, 66] : [232, 44];
  const sun = night
    ? SCENE_STARS.map(([a, b, q], i) => sceneO(a, b, q, "#fff", `class="sc-star${i % 2 ? " tw" : ""}"`)).join("") + sceneO(x + w * 0.72, 19, 4, "#f1ecd2")
    : sceneO(x + w * 0.72, 20, morning ? 11 : 7, "#ffdf70", 'opacity=".4"') + sceneO(x + w * 0.72, 20, morning ? 6 : 4, "#ffc62e");
  const curtain = (a, dir) => `<path class="sc-curtain" d="M${a} 8h${dir * 10}q${-dir} 24 ${-dir * 5} 43h${-dir * 5}Z"/>`;
  // The card's drawing (120 × 100, sofa legs down to y 90): 76 px high, its legs on the floor
  const art = ART.replace("<svg ", '<svg class="sc-art" x="338" y="11.6" width="91.2" height="76" ');
  return (
    `<defs><linearGradient id="sc-sky-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k(morning ? "#ffd9a0" : "#8fcbf3", "#14233f")}"/><stop offset="1" stop-color="${k(morning ? "#fff3d6" : "#dff2fd", "#2a406a")}"/></linearGradient></defs>` +
    (morning ? sceneGlow(`sc-dawn-${uid}`, 262, 30, 110, 52, "#ffd257", night ? 0.3 : 0.5) : "") +
    sceneR(x - 2.5, 7.5, w + 5, 43, k("#fff", "#8b95a6"), 1.5) +
    `<svg x="${x}" y="10" width="${w}" height="38" viewBox="${x} 10 ${w} 38">${sceneR(x, 10, w, 38, `url(#sc-sky-${uid})`)}${sun}<g class="sc-cloud">${sceneCloud(x + w * 0.3, 27, 0.36, k("#fff", "#4a5d80"), k("#b7cfe6", "#33456a"))}</g>` +
    `${sceneP(`M${x} 42q${w * 0.3} -7 ${w * 0.6} -2t${w * 0.5} 0V48H${x}Z`, k("#8ccb6d", "#1f4a3a"))}</svg>` +
    sceneL(`M${x + w / 2} 10V48M${x} 29H${x + w}`, k("#fff", "#8b95a6"), 1.6) +
    sceneR(x - 4, 49, w + 8, 2.4, k("#e6e9ee", "#717b8c"), 1) +
    curtain(x - 6, 1) +
    curtain(x + w + 6, -1) +
    sceneR(x - 9, 5.6, w + 18, 1.8, k("#9a7650", "#6b5a48"), 0.9) +
    scenePlant(morning ? 236 : 254, 80, 0.72, night) +
    (morning
      ? sceneR(270, 62, 24, 2.6, k("#c99a68", "#7a5a40"), 1) + sceneL("M274 65v14M290 65v14", k("#a57a4e", "#5b4130"), 2.2) + sceneP("M277 54h9v5q0 3 -3 3h-3q-3 0 -3 -3Z", "#fff") + sceneL("M286 55.5q3.5 0 0 4", "#fff", 1.4) + sceneL("M280 51q-2 -3 0 -5M284 51q-2 -3 0 -5", k("#c9a06a", "#fff"), 1.3, 'class="sc-steam"')
      : sceneR(289, 14, 18, 14, k("#fff", "#a5aebf"), 0.8, 'stroke="#b8895a" stroke-width="1.3"') + sceneP("M290.5 26.5l5 -7l4 4l3 -3l4 6Z", "#7fb89a")) +
    `<g class="sc-floorlamp" transform="translate(205 0)">
      <circle class="sc-halo" cx="113" cy="40" r="17" fill="url(#sc-glow-${uid})"/>
      <path class="sc-lamplight" d="M107.6 45h10.8l7 32h-24.8Z"/>
      <rect class="sc-pole" x="112.3" y="44" width="1.4" height="34"/><ellipse class="sc-pole" cx="113" cy="79" rx="5" ry="1.2"/>
      <path class="sc-shade" d="M108.4 35h9.2l2.6 10h-14.4Z"/>
    </g>${art}`
  );
};

// The banner picture, the right end of a 430 × 80 room (viewBox 200 0 230 80), the floor being the strip under it.
// `uid` keeps each card's gradient ids apart on a page.
export const sceneSvg = (uid, mood, night) => {
  const k = (day, dark) => (night ? dark : day);
  return `<svg class="sc-scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    <defs><radialGradient id="sc-glow-${uid}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
    ${mood === "cinema" ? sceneCinema(uid, k, night) : sceneLiving(uid, k, night, mood === "morning")}
  </svg>`;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".sc-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
