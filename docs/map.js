// Geometry and drawings shared by the interactive page (index.html) and the README images (draw.mjs).

export const SOURCES = ["ERP", "APIs", "telemetry", "files"];
export const OUTPUTS = ["reports", "models", "apps", "alerts"];
const LINES = ["blue", "amber", "green", "ink"];

// "along" is the direction of flow, "across" is perpendicular to it; tall layouts swap the two.
export const LAYOUTS = {
  wide: {
    size: [1200, 340], start: 8, from: [40, 108, 192, 260], mid: 150, gap: 17, line: 11,
    join: 320, at: { raw: 400, staging: 550, checks: 710, marts: 870 }, split: 940, to: [40, 108, 192, 260], end: 1192, quarantine: 304, font: 20,
  },
  hero: {
    size: [846, 280], start: 14, from: [36, 98, 162, 224], mid: 130, gap: 13, line: 8,
    join: 236, at: { raw: 290, staging: 396, checks: 506, marts: 612 }, split: 656, to: [36, 98, 162, 224], end: 832, quarantine: 246, font: 15,
  },
  tall: {
    tall: true, size: [360, 634], start: 34, from: [36, 112, 212, 300], mid: 162, gap: 14, line: 9,
    join: 170, at: { raw: 210, staging: 284, checks: 358, marts: 432 }, split: 466, to: [36, 112, 212, 300], end: 602, quarantine: 300, font: 15,
  },
};

const place = (L) => (a, c) => (L.tall ? [c, a] : [a, c]);
const lengthOf = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

function rounded(pts, r) {
  const f = (p) => p.map((n) => +n.toFixed(1)).join(" ");
  let d = `M${f(pts[0])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
    const toward = (q) => {
      const n = Math.hypot(q[0] - b[0], q[1] - b[1]) || 1;
      const k = Math.min(r, n / 2) / n;
      return [b[0] + (q[0] - b[0]) * k, b[1] + (q[1] - b[1]) * k];
    };
    d += `L${f(toward(a))}Q${f(b)} ${f(toward(c))}`;
  }
  return `${d}L${f(pts.at(-1))}`;
}

/** One entry per source line: the path of a good record, of a rejected one, and where the stations sit on them. */
export function lanes(L) {
  const P = place(L);
  return SOURCES.map((_, i) => {
    const track = L.mid + (i - 1.5) * L.gap;
    const nudge = i === 1 || i === 2 ? L.gap * 0.41 : 0; // keeps the 45 degree stretches evenly spaced
    const join = L.join - nudge, split = L.split + nudge;
    const head = [P(L.start, L.from[i]), P(join - Math.abs(track - L.from[i]), L.from[i]), P(join, track)];
    const good = [...head, P(split, track), P(split + Math.abs(L.to[i] - track), L.to[i]), P(L.end, L.to[i])];
    const bad = [...head, P(L.at.checks, track), P(L.at.checks, L.quarantine)];
    const upTo = (a) => lengthOf([...head, P(a, track)]);
    return {
      colour: LINES[i], good: rounded(good, 16), bad: rounded(bad, 12), goodLength: lengthOf(good), badLength: lengthOf(bad),
      checks: upTo(L.at.checks) - 14, marts: upTo(L.at.marts),
    };
  });
}

/** The map, with `trains` running under the stations. `c` maps colour names to values; the page passes CSS variables. */
export function drawMap(L, c, trains = "") {
  const P = place(L), f = L.font, half = L.gap * 1.5;
  const text = ([x, y], s, anchor, fill, weight = 600) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${f}" font-weight="${weight}">${s}</text>`;
  const box = (a, across, long, deep, extra) => {
    const [x, y] = P(a, across), [w, h] = L.tall ? [deep, long] : [long, deep];
    return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" ${extra}/>`;
  };
  const all = lanes(L);
  const spur = [P(L.at.checks, L.mid + half), P(L.at.checks, L.quarantine)];
  let out = `<path d="${rounded(spur, 0)}" stroke="${c.red}" stroke-width="${L.line}" fill="none"/>`;
  out += all.map((l) => `<path d="${l.good}" stroke="${c[l.colour]}" stroke-width="${L.line}" fill="none" stroke-linecap="round"/>`).join("");
  out += `<g class="trains">${trains}</g>`;

  const stop = `fill="${c.bg}" stroke="${c.ink}" stroke-width="${L.line * 0.42}"`;
  for (const [name, a] of Object.entries(L.at)) {
    const big = name === "checks";
    out += box(a, L.mid, L.line * (big ? 3 : 2), half * 2 + L.line * (big ? 3.2 : 2.2), stop);
    out += L.tall
      ? text([L.mid - half - f * 1.6, a + f * 0.35], name, "end", c.ink, 700)
      : text([a, L.mid - half - f * 1.5], name, "middle", c.ink, 700);
  }
  SOURCES.forEach((s, i) => {
    const [x, y] = P(L.start, L.from[i]);
    out += L.tall ? text([x, y - f], s, "middle", c.ink) : text([x - L.line / 2, y - f * 0.8], s, "start", c.ink);
  });
  OUTPUTS.forEach((s, i) => {
    const [x, y] = P(L.end, L.to[i]);
    out += L.tall ? text([x, y + f * 1.7], s, "middle", c.ink) : text([x + L.line / 2, y - f * 0.8], s, "end", c.ink);
  });
  out += box(L.at.checks, L.quarantine, L.line * 2, L.line * 2, `fill="${c.bg}" stroke="${c.red}" stroke-width="${L.line * 0.42}"`);
  const [qx, qy] = P(L.at.checks, L.quarantine);
  out += L.tall ? text([qx, qy + f * 2], "quarantine", "middle", c.red, 700) : text([qx + f * 1.2, qy + f * 0.35], "quarantine", "start", c.red, 700);
  return out;
}

// ---- Product pictures, 416 x 190. Fixed colours: each is a small poster that looks the same in both themes.
const INK = "#10131a", PAPER = "#ffffff", BLUE = "#0a5cff", AMBER = "#ffb400", GREEN = "#00854b", RED = "#e6261f";
const r = (x, y, w, h, fill, rx = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
const t = (x, y, s, size, fill, more = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${more}>${s}</text>`;

function table(x, y, name, columns, marked) {
  return r(x, y, 112, 30 + columns.length * 21, PAPER, 6) + r(x, y, 112, 26, INK, 6) + r(x, y + 16, 112, 10, INK) +
    t(x + 10, y + 18, name, 13, PAPER, 'font-weight="700"') +
    columns.map((n, i) => (i === marked ? r(x, y + 28 + i * 21, 112, 20, AMBER) : "") + t(x + 10, y + 43 + i * 21, n, 13, INK)).join("");
}

export const ART = {
  datafletch: () => r(0, 0, 416, 190, BLUE) +
    `<path d="M132 62H156Q166 62 166 72V95Q166 105 176 105H284M132 150H156Q166 150 166 140V115Q166 105 176 105" fill="none" stroke="${PAPER}" stroke-width="5"/>` +
    `<path class="flow" d="M132 62H156Q166 62 166 72V95Q166 105 176 105H284M132 150H156Q166 150 166 140V115Q166 105 176 105" fill="none" stroke="${AMBER}" stroke-width="5" stroke-dasharray="14 26"/>` +
    table(20, 13, "orders", ["order_id", "amount"], 1) + table(20, 101, "rates", ["currency", "rate"], 1) + table(284, 41, "revenue", ["month", "region", "amount_eur"], 2) +
    `<circle cx="225" cy="105" r="23" fill="${PAPER}"/><path d="M214 105l8 9 15-18" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

  lokma: () => r(0, 0, 416, 190, GREEN) +
    r(22, 44, 206, 44, PAPER, 22) + `<path d="M40 80l-14 22 34-15z" fill="${PAPER}"/>` + t(42, 72, "iki yumurta, bir simit", 16, INK, 'font-weight="600"') +
    r(76, 112, 152, 44, "#006b3c", 22) + t(96, 140, "kaydedildi", 16, PAPER, 'font-weight="600"') +
    `<path d="M196 135l6 7 12-14" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
    r(274, -20, 84, 230, INK, 10) + r(250, 21, 132, 148, "#2b303b", 40) + r(258, 29, 116, 132, INK, 34) + r(382, 78, 8, 30, "#2b303b", 3) +
    `<circle cx="316" cy="95" r="44" fill="none" stroke="#2b303b" stroke-width="10"/>` +
    `<circle class="ring" cx="316" cy="95" r="44" fill="none" stroke="${AMBER}" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="68 100" transform="rotate(-90 316 95)"/>` +
    t(316, 96, "640", 24, PAPER, 'text-anchor="middle" font-weight="700"') + t(316, 113, "kcal left", 13, PAPER, 'text-anchor="middle"'),

  games: () => {
    const bars = [6, 9, 15, 24, 38, 58, 82, 98, 88, 60, 30, 12];
    return r(0, 0, 416, 190, AMBER) +
      r(290, 28, 70, 132, PAPER, 6, 'class="range"') +
      bars.map((h, i) => r(206 + i * 16, 152 - h, 11, h, INK, 2)).join("") + r(200, 154, 200, 4, INK) +
      t(200, 177, "0", 13, INK) + t(400, 177, "100", 13, INK, 'text-anchor="end"') +
      `<path d="M52 66H142C166 66 176 92 180 122C183 146 160 152 148 136L136 120H58L46 136C34 152 11 146 14 122C18 92 28 66 52 66Z" fill="${INK}"/>` +
      `<path d="M52 82h10v-10h11v10h10v11H73v10H62V93H52z" fill="${PAPER}"/>` +
      `<circle cx="128" cy="78" r="6" fill="${RED}"/><circle cx="142" cy="90" r="6" fill="${BLUE}"/><circle cx="114" cy="90" r="6" fill="${GREEN}"/><circle cx="128" cy="102" r="6" fill="${PAPER}"/>`;
  },

  contracts: () => r(0, 0, 416, 190, "#c81a14") +
    `<path d="M28 20H128L152 44V200H28Z" fill="${PAPER}"/><path d="M128 20V44H152Z" fill="#b9c0cc"/>` + t(44, 52, "contract", 16, INK, 'font-weight="700"') +
    [76, 106, 136, 166].map((y, i) => `<path d="M${i === 2 ? `46 ${y - 6}l12 12M58 ${y - 6}l-12 12` : `44 ${y}l6 7 11-13`}" fill="none" stroke="${i === 2 ? RED : GREEN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + r(72, y - 3, [62, 48, 66, 40][i], 7, "#b9c0cc", 3)).join("") +
    `<path d="M190 52H396M190 100H396M190 148H396" stroke="#e2736f" stroke-width="2"/>` +
    `<path class="draw" pathLength="100" d="M192 134L218 128L244 138L270 104L296 110L322 76L348 82L386 48" fill="none" stroke="${PAPER}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="386" cy="48" r="9" fill="${PAPER}" stroke="${AMBER}" stroke-width="5"/>`,
};

export const ART_CSS =
  ".flow{animation:flow 1.6s linear infinite}@keyframes flow{to{stroke-dashoffset:-40}}" +
  ".ring{animation:ring 6s ease-in-out infinite}@keyframes ring{0%,100%{stroke-dasharray:20 100}50%{stroke-dasharray:78 100}}" +
  ".range{animation:range 7s ease-in-out infinite}@keyframes range{0%,100%{transform:translateX(-32px)}50%{transform:translateX(26px)}}" +
  ".draw{stroke-dasharray:100;animation:draw 7s ease-out infinite}@keyframes draw{0%{stroke-dashoffset:100}45%,100%{stroke-dashoffset:0}}" +
  "@media(prefers-reduced-motion:reduce){.flow,.ring,.range,.draw{animation:none}}";
