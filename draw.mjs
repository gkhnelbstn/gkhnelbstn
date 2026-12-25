// Draws every README image into docs/img: GH_TOKEN=... node draw.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { shape, wrong } from "./docs/points.js";

const LOGIN = "gkhnelbstn";
const THEMES = {
  light: { bg: "#ffffff", ink: "#17211f", muted: "#59636e", wrong: "#c8401e" },
  dark: { bg: "#0d1117", ink: "#e6ebe8", muted: "#9198a1", wrong: "#ff7a50" },
};
const SERIF = `font-family="Charter,'Iowan Old Style','Source Serif 4',Cambria,Georgia,serif"`;
const SANS = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif"`;
// The background keeps a picture readable when the browser and GitHub use different themes.
const svg = (c, w, h, title, body, css = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" ${SANS}>` +
  `<title>${title}</title>${css && `<style>${css}</style>`}<rect width="${w}" height="${h}" fill="${c.bg}"/>${body}</svg>\n`;
mkdirSync(new URL("docs/img/", import.meta.url), { recursive: true });
const save = (name, content) => writeFileSync(new URL(`docs/img/${name}.svg`, import.meta.url), content);

/** Points as one path of zero-length strokes. Whole numbers at twice the scale keep the file small. */
function dots(points, [x, y, r]) {
  let px = 0, py = 0;
  return points.map(([a, b]) => {
    const nx = Math.round(2 * (x + a * r)), ny = Math.round(2 * (y + b * r)), d = `m${nx - px} ${ny - py}h0`;
    [px, py] = [nx, ny];
    return d;
  }).join("");
}
const LAYERS = [0.5, 0.72, 0.95];
const layer = (list, k) => list.filter((_, i) => i % LAYERS.length === k);
const stroke = (c, k, width) => `fill="none" stroke="${c.ink}" stroke-opacity="${LAYERS[k]}" stroke-width="${2 * width}" stroke-linecap="round" transform="scale(.5)"`;
const ring = (c, [x, y], r = 8) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="${c.wrong}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${c.wrong}" stroke-width="1.25"/>`;

const N = 1500, SCENE = 6; // seconds per scene
const STORY = [
  ["sheet", ["Three of these", "1,500 points", "are wrong."], "Bad data looks like all the rest."],
  ["people", ["I started", "with people."], "My first degree is in psychology."],
  ["scattered", ["At work, data", "was everywhere."], "Spreadsheets and separate systems."],
  ["warehouse", ["I gave it", "one home."], "A data warehouse, built from scratch."],
  ["grid", ["Here are", "the three."], "You only see them if you check."],
];
function hero(tall, c) {
  const [w, h] = tall ? [360, 590] : [846, 430], place = tall ? [180, 172, 138] : [626, 215, 176], size = tall ? 38 : 46;
  const scenes = STORY.map(([name]) => shape(name, N)), all = scenes.length, total = all * SCENE, bad = wrong(N);
  const timing = `dur="${total}s" begin="2s" repeatCount="indefinite"`;
  // Scene k is at rest around k * SCENE; the points travel half way between two scenes.
  const visible = (k, rest = 0.5, seconds = 0.2) => {
    const fade = seconds / total, from = (k - rest) / all + fade, to = (k + rest) / all - fade;
    const frames = k === 0 ? [[0, 1], [to, 1], [to + fade, 0], [1 + from - fade, 0], [1 + from, 1], [1, 1]] : [[0, 0], [from - fade, 0], [from, 1], [to, 1], [to + fade, 0], [1, 0]];
    return `<animate attributeName="opacity" ${timing} keyTimes="${frames.map((f) => f[0].toFixed(4)).join(";")}" values="${frames.map((f) => f[1]).join(";")}"/>`;
  };
  const words = ([, lines, sub]) => {
    const top = tall ? 368 : 215 - ((lines.length * size * 1.08 + 34) / 2) - 18;
    return lines.map((s, i) => `<text x="0" y="${(top + size * 0.8 + i * size * 1.08).toFixed(1)}" ${SERIF} font-size="${size}" letter-spacing="-.8" fill="${c.ink}">${s}</text>`).join("") +
      `<text x="0" y="${(top + lines.length * size * 1.08 + 22).toFixed(1)}" font-size="17" fill="${c.muted}">${sub}</text>`;
  };
  const moving = LAYERS.map((_, k) => {
    const frames = [...scenes, scenes[0]].map((s) => dots(layer(s, k), place));
    const ease = Array(all).fill(["0.8 0 0.2 1", "0.86 0 0.2 1", "0.8 0 0.14 1"][k]).join(";");
    return `<path ${stroke(c, k, 1.8)} d="${frames[0]}"><animate attributeName="d" ${timing} calcMode="spline" keySplines="${ease}" values="${frames.join(";")}"/></path>`;
  }).join("");
  const found = bad.map((p) => ring(c, [place[0] + scenes.at(-1)[p][0] * place[2], place[1] + scenes.at(-1)[p][1] * place[2]])).join("");
  const y = tall ? 540 : 372, bw = tall ? w : 158;
  return svg(c, w, h, "Three of these 1,500 points are wrong. The same points draw a bell curve for a degree in psychology, scattered spreadsheets, a data warehouse in three floors, and a straight grid where the three wrong points are circled.",
    `<g class="moving">${moving}${STORY.map((s, k) => `<g opacity="${k ? 0 : 1}">${words(s)}${visible(k)}</g>`).join("")}<g opacity="0">${found}${visible(all - 1, 0.36, 0.4)}</g></g>` +
    `<g class="still">${LAYERS.map((_, k) => `<path ${stroke(c, k, 1.8)} d="${dots(layer(scenes[0], k), place)}"/>`).join("")}${words(STORY[0])}</g>` +
    `<rect x="0" y="${y}" width="${bw}" height="46" rx="2" fill="${c.ink}"/><text x="${bw / 2}" y="${y + 29}" text-anchor="middle" font-size="17" font-weight="600" fill="${c.bg}">Read the story</text>`,
    ".still{display:none}@media(prefers-reduced-motion:reduce){.moving{display:none}.still{display:inline}}");
}

const CARDS = { // the last value marks the products that find wrong points
  datafletch: ["DataFletch", ["A self-hosted data platform:", "catalog, quality, governance", "and contracts on PostgreSQL."], "Private, pre-alpha", true],
  lokma: ["Lokma", ["Turkish for “a bite”. A nutrition", "and fitness coach for the web,", "phone and watch."], "Private, live"],
  games: ["Game Insight", ["A video game database that", "predicts review scores as a", "range, not a single number."], "Open source"],
  contracts: ["Lightweight Data Platform", ["Data contracts that write their", "own daily checks, on top of", "OpenDataDiscovery."], "Open source", true],
};
function card(id, c, w = 420) {
  const [name, lines, status, finds] = CARDS[id], points = shape(id, 1000), place = [80, 88, 76], [x, down] = w < 420 ? [0, 160] : [180, 0];
  const text = (y, s, size, fill, more = "") => `<text x="${x}" y="${y + down}" font-size="${size}" fill="${fill}" ${more}>${s}</text>`;
  return svg(c, w, 184 + down, `${name}. ${lines.join(" ")} ${status}.`,
    LAYERS.map((_, k) => `<path ${stroke(c, k, 1.35)} d="${dots(layer(points, k), place)}"/>`).join("") +
    (finds ? wrong(1000) : []).map((p) => ring(c, [place[0] + points[p][0] * place[2], place[1] + points[p][1] * place[2]], 6)).join("") +
    text(36, name, 21, c.ink, SERIF) + lines.map((s, i) => text(66 + i * 22, s, 15.5, c.ink)).join("") + text(142, status, 14.5, c.muted));
}

async function activity() {
  const query = `query($login:String!,$merged:String!){user(login:$login){
    repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){nodes{stargazerCount}}
    contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount}}}}}
    search(query:$merged,type:ISSUE){issueCount}}`;
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST", headers: { Authorization: `Bearer ${process.env.GH_TOKEN}` },
    body: JSON.stringify({ query, variables: { login: LOGIN, merged: `author:${LOGIN} is:pr is:merged is:public -user:${LOGIN}` } }),
  });
  const { data, errors } = await response.json();
  if (!data?.user || errors) throw new Error(`GitHub API: ${response.status} ${JSON.stringify(errors)}`); // keep yesterday's image
  const calendar = data.user.contributionsCollection.contributionCalendar;
  const weeks = calendar.weeks.map((w) => w.contributionDays.reduce((s, d) => s + d.contributionCount, 0));
  const stars = data.user.repositories.nodes.reduce((s, n) => s + n.stargazerCount, 0);
  return { weeks, stats: [[calendar.totalContributions, "contributions in a year"], [Math.max(...weeks), "in the busiest week"], [data.search.issueCount, "PRs merged upstream"], [stars, "stars"]] };
}
function drawActivity({ weeks, stats }, w, perRow, c) {
  const each = 10, gap = w > 400 ? 4 : 3, columns = weeks.map((n) => Math.ceil(n / each)), step = w / weeks.length;
  const top = Math.ceil(stats.length / perRow) * 70, base = top + 14 + Math.max(...columns) * gap;
  const points = columns.flatMap((n, i) => Array.from({ length: n }, (_, k) => [(i + 0.5) * step, base - k * gap]));
  return svg(c, w, base + 40, stats.map(([n, s]) => `${n.toLocaleString("en")} ${s}`).join("; "),
    stats.map(([n, label], i) => {
      const x = ((i % perRow) * w) / perRow, y = Math.floor(i / perRow) * 70;
      return `<text x="${x}" y="${y + 32}" ${SERIF} font-size="34" letter-spacing="-.5" fill="${c.ink}">${n.toLocaleString("en")}</text><text x="${x}" y="${y + 54}" font-size="15" fill="${c.muted}">${label}</text>`;
    }).join("") +
    `<path ${stroke(c, 2, w > 400 ? 2.2 : 1.7)} d="${dots(points, [0, 0, 1])}"/>` +
    `<text x="0" y="${base + 30}" font-size="15" fill="${c.muted}">One column is a week, one point is ${each} contributions.</text>`);
}

const live = await activity();
for (const [theme, c] of Object.entries(THEMES)) {
  save(`hero-wide-${theme}`, hero(false, c));
  save(`hero-tall-${theme}`, hero(true, c));
  for (const id of Object.keys(CARDS)) {
    save(`${id}-${theme}`, card(id, c));
    save(`${id}-340-${theme}`, card(id, c, 340));
    save(`${id}-268-${theme}`, card(id, c, 268));
  }
  save(`activity-wide-${theme}`, drawActivity(live, 846, 4, c));
  save(`activity-tall-${theme}`, drawActivity(live, 360, 2, c));
}
