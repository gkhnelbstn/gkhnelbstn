// The shapes the points take, shared by the page (index.html) and the README images (draw.mjs).
// Every shape returns n [x, y] pairs in a box of about -1..1, ordered left to right so that
// points keep their neighbours when one shape turns into the next.

function random(seed) { // mulberry32: the drawing must come out the same every day
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const { sin, cos, sqrt, PI, floor, ceil, round, hypot } = Math;
const normal = (r) => sqrt(-2 * Math.log(1 - r())) * cos(2 * PI * r());
const lattice = (n, ratio) => { const cols = round(sqrt(n * ratio)); return [cols, ceil(n / cols)]; };

const SHAPES = {
  // A sheet that has not been straightened yet. "grid" is the same sheet, checked.
  sheet(n) {
    const [cols] = lattice(n, 1.5), rows = ceil(n / cols);
    return Array.from({ length: n }, (_, i) => {
      const u = (i % cols) / (cols - 1), v = floor(i / cols) / (rows - 1);
      const fold = 0.17 * sin(4.4 * u + 3.1 * v) + 0.1 * sin(9.2 * u - 5.3 * v + 1) + 0.05 * sin(15 * u + 9 * v);
      return [-1.3 + 2.65 * u ** 0.86 + 0.13 * sin(6 * v + 3.4 * u) + 0.05 * sin(13 * v - 7 * u), -1.12 + 2.24 * v + fold];
    });
  },
  grid(n) {
    const [cols, rows] = lattice(n, 1.07);
    return Array.from({ length: n }, (_, i) => [-1 + (2 * (i % cols)) / (cols - 1), -0.94 + (1.88 * floor(i / cols)) / (rows - 1)]);
  },
  // Psychology: a normal distribution, one point per person.
  people(n, r) {
    const bins = round(sqrt(n) * 0.95), stack = Array(bins).fill(0), peak = (n * 0.4 * 6) / bins;
    return Array.from({ length: n }, () => {
      const b = Math.min(bins - 1, Math.max(0, floor(((normal(r) + 3) / 6) * bins)));
      return [-1 + (2 * (b + 0.5)) / bins, 0.78 - (1.5 * stack[b]++) / peak];
    });
  },
  // The thesis: posts on a page, each a few lines of words.
  words(n, r) {
    const lines = 27, out = [], step = 1.8 / ((n / lines / 2) * 1.32);
    let left = 0;
    for (let line = 0, end = 1; out.length < n; line++) {
      if (left-- <= 0) { left = 1 + floor(r() * 3); continue; } // blank line between posts
      end = left === 0 ? -0.5 + r() * 1.2 : 0.86 + r() * 0.14;
      for (let x = -0.95; x < end; x += step * 3) {
        for (const stop = x + step * (4 + r() * 13); x < stop && x < end; x += step) for (const dy of [0, 0.018]) out.push([x, line + dy * 22]);
      }
    }
    const last = out[n - 1][1];
    return out.slice(0, n).map(([x, y]) => [x, -0.95 + (1.9 * y) / last]);
  },
  // Spreadsheets nobody has joined up.
  scattered(n, r) {
    const at = [[-0.66, -0.66, 0.2], [0.08, -0.72, -0.13], [0.72, -0.5, 0.3], [-0.78, 0.1, -0.24], [-0.05, -0.02, 0.09], [0.66, 0.2, -0.17], [-0.42, 0.74, 0.12], [0.3, 0.72, -0.3], [0.86, 0.82, 0.1]];
    const each = ceil(n / at.length);
    return Array.from({ length: n }, (_, i) => {
      const k = i % at.length, j = floor(i / at.length), [x, y, turn] = at[k], [cols, rows] = lattice(each, [0.8, 1.7, 1.1, 0.7, 1.4, 0.9, 1.9, 1, 0.8][k]);
      const a = ((j % cols) - (cols - 1) / 2) * (0.5 / sqrt(each)), b = (floor(j / cols) - (rows - 1) / 2) * (0.5 / sqrt(each));
      return [x + a * cos(turn) - b * sin(turn) + 0.004 * normal(r), y + a * sin(turn) + b * cos(turn) + 0.004 * normal(r)];
    });
  },
  // The warehouse: three floors, rough at the bottom and exact at the top.
  warehouse(n, r) {
    const floors = [[-0.56, 0], [0.06, 0.02], [0.68, 0.075]], each = ceil(n / 3), side = ceil(sqrt(each));
    return Array.from({ length: n }, (_, i) => {
      const [y, rough] = floors[i % 3], j = floor(i / 3);
      const a = (j % side) / (side - 1) - 0.5 + rough * normal(r) * 0.6, b = floor(j / side) / (side - 1) - 0.5 + rough * normal(r) * 0.6;
      return [(a - b) * 0.98, y + (a + b) * 0.31];
    });
  },
  // DataFletch: lineage, from many sources to a few tables people use.
  datafletch(n, r) {
    const columns = [[-0.95, [-0.8, -0.42, -0.05, 0.36, 0.78]], [-0.32, [-0.58, -0.02, 0.56]], [0.32, [-0.68, -0.18, 0.3, 0.72]], [0.95, [-0.36, 0.36]]];
    const links = [[0, 0, 0], [0, 1, 0], [0, 2, 1], [0, 3, 1], [0, 3, 2], [0, 4, 2], [1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 2], [1, 2, 2], [1, 2, 3], [2, 0, 0], [2, 1, 0], [2, 2, 1], [2, 3, 1]];
    const nodes = columns.flatMap(([x, ys]) => ys.map((y) => [x, y]));
    return Array.from({ length: n }, (_, i) => {
      if (i % 4 === 0) { const [x, y] = nodes[(i / 4) % nodes.length], a = 2 * PI * r(), d = 0.075 * sqrt(r()); return [x + d * cos(a), y + d * sin(a)]; }
      const [c, from, to] = links[(i - ceil(i / 4)) % links.length], [x0, ys] = columns[c], [x1, zs] = columns[c + 1], t = r(), s = t * t * (3 - 2 * t);
      return [x0 + (x1 - x0) * t, ys[from] + (zs[to] - ys[from]) * s + (0.012 + 0.022 * sin(PI * t)) * normal(r)];
    });
  },
  // Lokma is Turkish for "a bite": a plate with one taken out.
  lokma(n) {
    const out = [];
    for (let i = 1, scale = 0.985 / sqrt(n * 1.125); out.length < n; i++) {
      const d = scale * sqrt(i), a = i * 2.39996, p = [d * cos(a), d * sin(a)];
      if (hypot(p[0] - 0.8, p[1] + 0.62) > 0.42) out.push(p);
    }
    return out;
  },
  // Game Insight: every prediction is a range, sorted from low to high.
  games(n, r) {
    const bars = round(sqrt(n) * 0.72), each = ceil(n / bars), width = Array.from({ length: bars }, () => 0.2 + 0.3 * r()), shift = width.map(() => 0.08 * normal(r));
    return Array.from({ length: n }, (_, i) => {
      const b = i % bars, u = b / (bars - 1), k = floor(i / bars) / (each - 1) - 0.5;
      return [-1 + 2 * u, 0.62 - 1.24 * (u + 0.12 * sin(2 * PI * u)) + shift[b] + k * width[b] * 1.5];
    });
  },
  // Lightweight Data Platform: one line per check, day after day, with the days that went wrong.
  contracts(n, r) {
    const rows = round(sqrt(n) * 0.42), cols = ceil(n / rows);
    const bumps = Array.from({ length: rows }, () => Array.from({ length: 3 }, () => [-0.55 + 1.1 * r(), 0.05 + 0.08 * r(), 0.08 + 0.2 * r()]));
    return Array.from({ length: n }, (_, i) => {
      const row = floor(i / cols), x = -1 + (2 * (i % cols)) / (cols - 1);
      return [x, -0.72 + (1.6 * row) / (rows - 1) - bumps[row].reduce((s, [at, w, h]) => s + h * Math.exp(-(((x - at) / w) ** 2)), 0)];
    });
  },
};

export function shape(name, n) {
  const r = random(7), points = SHAPES[name](n, r);
  return points.map((p) => [p, p[0] + 0.12 * r()]).sort((a, b) => a[1] - b[1]).map(([p]) => p);
}

/** Which points are the wrong ones: one in 500, spread from left to right. */
export function wrong(n) {
  const r = random(21);
  return Array.from({ length: round(n / 500) }, (_, i) => floor((i + 0.2 + 0.6 * r()) * 500));
}
