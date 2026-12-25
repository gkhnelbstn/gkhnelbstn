// Draws the picture at the top of each project README: node draw.mjs <output folder>
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const out = process.argv[2], data = (name) => JSON.parse(readFileSync(new URL(`${name}.json`, import.meta.url)));
const THEMES = { light: { bg: "#ffffff", ink: "#17211f", muted: "#59636e", mark: "#c8401e" }, dark: { bg: "#0d1117", ink: "#e6ebe8", muted: "#9198a1", mark: "#ff7a50" } };
const SERIF = `font-family="Charter,'Iowan Old Style','Source Serif 4',Cambria,Georgia,serif"`;
const SANS = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif"`;
const { sin, cos, sqrt, PI, floor, ceil, round, min, max, exp, log } = Math;
function random(seed) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const normal = (r) => sqrt(-2 * log(1 - r())) * cos(2 * PI * r());
/** k of n indices, picked at random but always the same ones. */
const pick = (n, k, r) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = 0; i < k; i++) { const j = i + floor(r() * (n - i)); [a[i], a[j]] = [a[j], a[i]]; } return new Set(a.slice(0, k)); };
const P = (points, mark = [], labels = []) => ({ points, mark, labels });

/** Each picture gets its box (w, h) and returns ink points, marked points and small labels. */
const ART = {
  "incremental-etl-benchmark": { // one point is 5,000 of 5,000,000 rows
    claim: ["The fastest sync", "was quietly wrong."], sub: ["One point is 5,000 rows.", "The marked ones are wrong."],
    alt: "Four copies of the same table after five syncs. Full reload took 109 seconds and rowversion 25.6, both with no wrong rows. Windowed took 6.9 seconds and left 142,877 wrong rows. Watermark took 4.0 seconds and left 10,125.",
    draw(w, h) {
      const r = random(4), a = { ...P([]), rings: [] }, pw = (w - 36) / 2, ph = (h - 74) / 2;
      [["Full reload", "109 s", 0], ["Windowed", "6.9 s", 142877], ["Watermark", "4.0 s", 10125], ["Rowversion", "25.6 s", 0]].forEach(([name, time, wrong], k) => {
        const x = (k % 2) * (pw + 36), y = floor(k / 2) * (ph + 42) + 22, bad = pick(1000, round(wrong / 5000), r);
        a.labels.push([x, y - 10, name, 0], [x + pw, y - 10, time, 1]);
        for (let i = 0; i < 1000; i++) (bad.has(i) ? (bad.size < 9 ? a.rings : a.mark) : a.points).push([x + 2 + ((i % 50) / 49) * (pw - 4), y + (floor(i / 50) / 19) * ph]);
      });
      return a;
    } },
  "safe-data-remediation": { // one point is 2,000 of 2,000,000 rows
    claim: ["No bulk fix", "without a way back."], sub: ["One point is 2,000 rows. The marked", "ones hold weights 1,000 times too large."],
    alt: "A table drawn three times. Before the fix 293,147 of 2,000,000 rows are wrong, after the fix none are, and after the rollback the same rows are back with the same checksum, 47b1e119.",
    draw(w, h) {
      const a = P([]), tall = w < 400, pw = tall ? w : (w - 48) / 3, ph = tall ? (h - 96) / 3 : h - 90, cols = tall ? 50 : 25, rows = 1000 / cols, bad = pick(1000, 147, random(9));
      [["Before", "47b1e119", 1], ["Fixed", "f5e42d2a", 0], ["Rolled back", "47b1e119", 1]].forEach(([name, sum, wrong], k) => {
        const r = random(5), x = tall ? 0 : k * (pw + 24), y = tall ? k * (ph + 34) + 20 : 38;
        a.labels.push([x, y - 11, name, 0], tall ? [x + pw, y - 11, sum, 1] : [x, y + ph + 26, sum, 1, "start"]);
        for (let i = 0; i < 1000; i++) {
          const q = [x + 2 + ((i % cols) / (cols - 1)) * (pw - 4), y + (floor(i / cols) / (rows - 1)) * ph], off = [3.2 * normal(r), 3.2 * normal(r)];
          if (wrong && bad.has(i)) a.mark.push([q[0] + off[0], q[1] + off[1]]); else a.points.push(q);
        }
      });
      return a;
    } },
  "freight-price-prediction": { // every test shipment, cheapest to most expensive
    claim: ["A price range,", "not a guess."], sub: ["One point is a real shipment. The marked", "ones cost more or less than predicted."],
    alt: "2,036 real shipments sorted by predicted freight cost, each drawn at its actual cost over the predicted P10 to P90 range. Nearly three in four fall inside the range.",
    draw(w, h) {
      const rows = data("freight"), a = P([]), lo = 1.6, hi = 5.6, y = (v) => 6 + (h - 34) * (1 - (min(hi, max(lo, v)) - lo) / (hi - lo));
      a.faint = [];
      rows.forEach(([p10, , p90, actual], i) => {
        const x = 44 + (i / (rows.length - 1)) * (w - 46);
        (actual < p10 || actual > p90 ? a.mark : a.points).push([x, y(actual)]);
        a.faint.push([x, y(p10)], [x, y(p90)]);
      });
      for (const [v, s] of [[2, "$100"], [3, "$1k"], [4, "$10k"], [5, "$100k"]]) a.labels.push([0, y(v) + 5, s, 1, "start"]);
      a.labels.push([44, h - 2, "Cheapest", 1, "start"], [w, h - 2, "Most expensive", 1]);
      return a;
    } },
  "fleet-telemetry-lakehouse": {
    claim: ["Where Helsinki's", "buses lose time."], sub: ["25 minutes of live bus positions. Marked", "buses left a stop over 3 minutes late."],
    alt: "A map of the Helsinki region drawn only from live bus positions, with the departures that left more than three minutes late marked.",
    draw(w, h) {
      const { at, late } = data("fleet"), xs = at.map((p) => p[0]).sort((a, b) => a - b), ys = at.map((p) => p[1]).sort((a, b) => a - b), q = (v, t) => v[floor(t * (v.length - 1))];
      const [x0, x1, y0, y1] = [q(xs, 0.004), q(xs, 0.996), q(ys, 0.002), q(ys, 0.985)], k = min((w - 6) / ((x1 - x0) * 0.5), (h - 6) / (y1 - y0));
      const to = ([x, y]) => [w / 2 + (x - (x0 + x1) / 2) * 0.5 * k, h / 2 - (y - (y0 + y1) / 2) * k], inside = ([x, y]) => x > 1 && x < w - 1 && y > 1 && y < h - 1;
      return { ...P(at.map(to).filter(inside), late.map(to).filter(inside)), small: true };
    } },
  "empty-trip-analysis": {
    claim: ["23% of the distance", "carries nothing."], sub: ["Three simulated trucks over six weeks.", "Marked stretches run empty."],
    alt: "A map of Europe drawn from the GPS tracks of three simulated trucks over six weeks, with the stretches driven empty marked.",
    draw(w, h) {
      const rows = data("empty"), xs = rows.map((p) => p[0]), ys = rows.map((p) => p[1]), [x0, x1, y0, y1] = [min(...xs), max(...xs), min(...ys), max(...ys)], k = min((w - 6) / ((x1 - x0) * 0.66), (h - 6) / (y1 - y0)), a = P([]);
      for (const [x, y, empty] of rows) (empty ? a.mark : a.points).push([w / 2 + (x - (x0 + x1) / 2) * 0.66 * k, h / 2 - (y - (y0 + y1) / 2) * k]);
      return a;
    } },
  "end-to-end-video-game-ml": {
    claim: ["What will the", "critics say?"], sub: ["One point is a game and its Metacritic", "score. The marked ones are hard to predict."],
    alt: "The Metacritic scores of about 5,100 games by release date. The games scored 90 and above or below 50, which the model finds hardest, are marked.",
    draw(w, h) {
      const a = P([]), from = 1995, to = 2024, y = (s) => 4 + (h - 30) * (1 - (s - 15) / 85), r = random(3);
      for (const [date, s] of data("games")) if (date >= from) (s >= 90 || s < 50 ? a.mark : a.points).push([32 + ((date - from) / (to - from)) * (w - 34), y(s + (r() - 0.5) * 0.9)]);
      for (const s of [25, 50, 75, 100]) a.labels.push([0, max(12, y(s) + 5), String(s), 1, "start"]);
      a.labels.push([32, h - 2, "1995", 1, "start"], [w, h - 2, "2023", 1]);
      return a;
    } },
  "dbt-postgres-warehouse-demo": { // one point is 40,000 of 94,588,040 trips, 2,319,504 of them invalid
    claim: ["94.6 million trips,", "all accounted for."], sub: ["One point is 40,000 taxi trips. The", "marked ones broke a validity rule."],
    alt: "Two floors of a warehouse. The lower one holds 94.6 million raw taxi trips, 2.5 percent of them flagged as invalid. The upper one holds the valid trips in order.",
    draw(w, h) {
      const n = 2365, bad = pick(n, 58, random(12)), r = random(8), a = P([]), side = ceil(sqrt(n)), k = min(w * 0.49, h * 0.72), drop = k * 0.31;
      const floorAt = (i, m, y, rough) => { const s = ceil(sqrt(m)), u = (i % s) / (s - 1) - 0.5 + rough * normal(r), v = floor(i / s) / (s - 1) - 0.5 + rough * normal(r); return [w / 2 + (u - v) * k, y + (u + v) * drop]; };
      for (let i = 0; i < n; i++) (bad.has(i) ? a.mark : a.points).push(floorAt(i, n, h - drop - 14, 0.017));
      for (let i = 0; i < n - 58; i++) a.points.push(floorAt(i, n - 58, drop + 12, 0));
      a.labels.push([0, drop * 0.35 + 6, "Used in reports", 0, "start"], [0, h - 6, "Loaded", 0, "start"]);
      return a;
    } },
  "airflow3-elt-pipeline": { // one point is 50 of 50,000 trips
    claim: ["Bad data stops", "at the gate."], sub: ["One point is 50 taxi trips. In the second", "month, one in eight is corrupted."],
    alt: "Two months of taxi trips reach a quality gate. The clean month passes and is published. The month with one in eight rows corrupted is stopped.",
    draw(w, h) {
      const a = P([]), r = random(6), gate = w * 0.56, lane = (h - 34) / 2, bad = pick(1000, 125, random(2));
      for (const k of [0, 1]) {
        const mid = 24 + lane / 2 + k * (lane + 10);
        for (let i = 0; i < 1000; i++) {
          let q;
          if (k === 0 && i < 640) q = [gate + 18 + ((i % 32) / 31) * (w - gate - 20), mid - lane * 0.33 + (floor(i / 32) / 19) * lane * 0.66];
          else { // still on the way: a stream that is dense at the gate only when it is shut
            const u = k ? 1 - r() ** 1.9 : r(), spread = (0.06 + 0.3 * (k ? 0.45 + 0.55 * u ** 3 : (1 - u) ** 1.3)) * lane;
            q = [2 + u * (gate - 12), mid + max(-lane * 0.4, min(lane * 0.4, spread * 0.55 * normal(r))) + 0.05 * lane * sin(u * 7 + k)];
          }
          (k && bad.has(i) ? a.mark : a.points).push(q);
        }
        a.labels.push([0, mid - lane / 2 + 2, k ? "Corrupted month" : "Clean month", 0, "start"], [w, mid - lane / 2 + 2, k ? "Blocked" : "Published", 1]);
      }
      for (let y = 34; y < h - 4; y += 5) a.points.push([gate, y]);
      return a;
    } },
  "lightweight-data-platform": {
    claim: ["The contract", "writes the checks."], sub: ["Eleven contracts, 263 checks a day,", "45 days of history."],
    alt: "Eleven lines, one for each data contract, that rise on the days when checks fail. The peaks are marked.",
    draw(w, h) {
      const a = P([]), r = random(15), gap = (h - 60) / 10, peaks = [[1, 0.62, 1.5], [2, 0.3, 0.9], [4, 0.74, 2.1], [5, 0.44, 1.2], [7, 0.2, 1.7], [8, 0.58, 2.3], [8, 0.36, 0.8], [10, 0.82, 1.4]];
      for (let row = 0; row < 11; row++) {
        const y0 = 52 + row * gap, small = Array.from({ length: 5 }, () => [r(), 0.02 + 0.03 * r(), 0.12 + 0.2 * r()]), mine = peaks.filter((p) => p[0] === row).map(([, at, up]) => [at, 0.024, up]);
        const y = (u) => y0 - gap * [...small, ...mine].reduce((s, [at, wide, up]) => s + up * exp(-(((u - at) / wide) ** 2)), 0);
        for (let u = 0; u <= 1; u += 2.6 / w) a.points.push([u * (w - 4) + 2, y(u)]);
        for (const [at] of mine) a.mark.push([at * (w - 4) + 2, y(at)]);
      }
      return { ...a, big: true };
    } },
  "modded-minecraft-recipe-calculator-mcp": {
    claim: ["One item, down to", "its raw materials."], sub: ["The recipe tree of a modded", "Minecraft item, worked out for you."],
    alt: "A cube made of points that splits into three smaller cubes and then into seven small ones, the raw materials.",
    draw(w, h) {
      const a = P([]), cube = (x, y, s, n, into) => { // three faces with different density, so the light comes from the left
        for (const [ux, uy, vx, vy, m] of [[0.87, -0.5, -0.87, -0.5, n], [-0.87, -0.5, 0, 1, round(n * 0.72)], [0.87, -0.5, 0, 1, round(n * 1.35)]])
          for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) into.push([x + s * (ux * (i + 0.5) + vx * (j + 0.5)) / m, y + s * (uy * (i + 0.5) + vy * (j + 0.5)) / m]);
      };
      const link = ([x0, y0], [x1, y1]) => { const n = round((x1 - x0) / 5); for (let i = 0; i <= n; i++) { const t = i / n, s = t * t * (3 - 2 * t); a.points.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * s]); } };
      const s = min(w * 0.17, h * 0.27), left = [s * 0.95, h / 2], middle = [0.17, 0.5, 0.83].map((v) => [w * 0.55, h * v]), right = [0.07, 0.2, 0.36, 0.5, 0.64, 0.8, 0.93].map((v) => [w - s * 0.28, h * v]);
      cube(...left, s, 17, a.points);
      middle.forEach((m, i) => { link([left[0] + s * 1.02, left[1]], [m[0] - s * 0.55, m[1]]); cube(...m, s * 0.46, 9, a.points); [[0, 1], [2, 3, 4], [5, 6]][i].forEach((j) => link([m[0] + s * 0.52, m[1]], [right[j][0] - s * 0.27, right[j][1]])); });
      right.forEach((q) => cube(...q, s * 0.21, 4, a.mark));
      return { ...a, small: true };
    } },
};

function dots(points) {
  let px = 0, py = 0;
  return points.map(([x, y]) => { const nx = round(2 * x), ny = round(2 * y), d = `m${nx - px} ${ny - py}h0`; [px, py] = [nx, ny]; return d; }).join("");
}
function hero(art, tall, c) {
  const [w, h] = tall ? [360, 500] : [846, 320], box = tall ? [0, 4, 360, 320] : [372, 6, 474, 308], size = tall ? 34 : 38, wide = tall ? 1.7 : 1.9;
  const { points, mark, labels, faint, small, big, rings = [] } = art.draw(box[2], box[3]), r = random(1), layers = [[], [], []];
  for (const p of points) layers[floor(r() * 3)].push(p);
  const path = (list, colour, opacity, width) => list.length ? `<path fill="none" stroke="${colour}"${opacity < 1 ? ` stroke-opacity="${opacity}"` : ""} stroke-width="${2 * width}" stroke-linecap="round" transform="scale(.5)" d="${dots(list)}"/>` : "";
  const text = (x, y, s, px, fill, more = "") => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${px}" fill="${fill}" ${more}>${s}</text>`;
  const top = tall ? 372 : (h - (art.claim.length * size * 1.1 + 16 + art.sub.length * 23)) / 2 + size * 0.8;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" ${SANS}><title>${art.claim.join(" ")} ${art.alt}</title><rect width="${w}" height="${h}" fill="${c.bg}"/>` +
    `<g transform="translate(${box[0]} ${box[1]})">${faint ? path(faint, c.ink, 0.22, 1.2) : ""}${layers.map((l, k) => path(l, c.ink, [0.5, 0.72, 0.95][k], small ? wide * 0.8 : wide)).join("")}${path(mark, c.mark, 1, big ? 5.5 : rings.length ? wide * 1.6 : small ? wide * 1.05 : wide * 1.3)}` +
    rings.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${c.mark}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="none" stroke="${c.mark}" stroke-width="1.25"/>`).join("") + labels.map(([x, y, s, quiet, anchor]) => text(x, y, s, 14, quiet ? c.muted : c.ink, anchor === "start" || !quiet ? "" : 'text-anchor="end"')).join("") + "</g>" +
    art.claim.map((s, i) => text(0, top + i * size * 1.1, s, size, c.ink, `${SERIF} letter-spacing="-.6"`)).join("") +
    art.sub.map((s, i) => text(0, top + art.claim.length * size * 1.1 + 2 + i * 23, s, 16, c.muted)).join("") + "</svg>\n";
}
for (const [repo, art] of Object.entries(ART)) {
  if (process.argv[3] && !process.argv[3].split(",").includes(repo)) continue;
  mkdirSync(`${out}/${repo}`, { recursive: true });
  for (const [theme, c] of Object.entries(THEMES)) for (const [name, tall] of [["wide", false], ["tall", true]]) writeFileSync(`${out}/${repo}/hero-${name}-${theme}.svg`, hero(art, tall, c));
}
writeFileSync(`${out}/alt.json`, JSON.stringify(Object.fromEntries(Object.entries(ART).map(([k, a]) => [k, a.alt]))));
