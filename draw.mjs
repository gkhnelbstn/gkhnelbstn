// Draws every README image into docs/img: GH_TOKEN=... node draw.mjs
import { writeFileSync } from "node:fs";
import { ART, ART_CSS, LAYOUTS, drawMap, lanes } from "./docs/map.js";

const LOGIN = "gkhnelbstn";
const THEMES = {
  light: { bg: "#ffffff", ink: "#10131a", muted: "#59636e", rule: "#d1d9e0", blue: "#0a5cff", amber: "#ffb400", green: "#00a05a", red: "#e6261f" },
  dark: { bg: "#0d1117", ink: "#f0f6fc", muted: "#9198a1", rule: "#3d444d", blue: "#4d8dff", amber: "#ffc233", green: "#2bc47d", red: "#ff5a4f" },
};
const FONT = `font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif"`;
const svg = (w, h, title, body, css = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" ${FONT}>` +
  `<title>${title}</title>${css && `<style>${css}</style>`}${body}</svg>\n`;
const save = (name, content) => writeFileSync(new URL(`docs/img/${name}.svg`, import.meta.url), content);

function hero(tall, c) {
  const L = tall ? LAYOUTS.tall : LAYOUTS.hero;
  const title = tall ? ["Finding bad data", "in a report means", "finding it too late."] : ["Finding bad data in a report", "means finding it too late."];
  const size = tall ? 32 : 40, top = title.length * size * 1.12 + 34, [w, mapHeight] = L.size, h = top + mapHeight + 78;
  const line = (s, i) => `<text x="0" y="${size + i * size * 1.12}" font-size="${size}" font-weight="800" letter-spacing="-.8" fill="${c.ink}">${s}</text>`;

  // Every train looks the same until the checks; only the route gives the bad one away.
  const trains = lanes(L).flatMap((l, i) => {
    const speed = tall ? 62 : 90;
    const run = (d, length, phase) => {
      const s = length / speed;
      return `<rect class="train" x="${-L.line}" y="${-L.line * 0.25}" width="${L.line * 2}" height="${L.line * 0.5}" rx="${L.line * 0.25}" fill="${c.bg}">` +
        `<animateMotion path="${d}" dur="${s.toFixed(2)}s" begin="${(-phase * s).toFixed(2)}s" rotate="auto" repeatCount="indefinite"/></rect>`;
    };
    return [run(l.good, l.goodLength, 0.13 + i * 0.21), run(l.good, l.goodLength, 0.6 + i * 0.17), ...(i % 2 ? [run(l.bad, l.badLength, i * 0.3)] : [])];
  }).join("");

  const y = top + mapHeight + 20, bw = tall ? w : 262;
  const button = `<rect x="0" y="${y}" width="${bw}" height="46" rx="23" fill="${c.ink}"/>` +
    `<text x="${bw / 2}" y="${y + 29}" text-anchor="middle" font-size="17" font-weight="700" fill="${c.bg}">Run the pipeline yourself</text>`;
  const hint = tall ? "" : `<text x="${bw + 20}" y="${y + 29}" font-size="16" fill="${c.muted}">Send a broken record, switch a check off, watch the report go wrong.</text>`;
  return svg(w, h, "Records from ERP, APIs, telemetry and files run through raw, staging and checks to marts. Bad ones leave at the checks for quarantine.",
    title.map(line).join("") + `<g transform="translate(0 ${top})">${drawMap(L, c, trains)}</g>${button}${hint}`,
    "@media(prefers-reduced-motion:reduce){.train{display:none}}");
}

const CARDS = {
  datafletch: ["DataFletch", "Private, pre-alpha", ["A self-hosted data platform. Catalog, quality,", "governance and contracts on PostgreSQL."], "Go, Python, React"],
  lokma: ["Lokma", "Private, live", ["A Turkish nutrition and fitness coach.", "Type, say or photograph what you ate."], "FastAPI, React Native, Wear OS"],
  games: ["Game Insight", "Open source", ["A video game database that predicts", "Metacritic scores as a range."], "Celery, PostgreSQL, MLflow, React"],
  contracts: ["Lightweight Data Platform", "Open source", ["Data contracts that write their own daily", "checks, on top of OpenDataDiscovery."], "Python, PostgreSQL"],
};
function card(id, c) {
  const [name, status, lines, stack] = CARDS[id];
  const say = (y, s, size, fill, more = "") => `<text x="0" y="${y}" font-size="${size}" fill="${fill}" ${more}>${s}</text>`;
  // 12px of air on the right: two cards sit side by side in the README.
  return svg(420, 326, `${name}. ${lines.join(" ")}`,
    `<clipPath id="r"><rect width="416" height="190" rx="10"/></clipPath><g transform="scale(.981)"><g clip-path="url(#r)">${ART[id]()}</g></g>` +
    say(222, name, 21, c.ink, 'font-weight="700"') + `<text x="408" y="222" text-anchor="end" font-size="14" fill="${c.muted}">${status}</text>` +
    lines.map((s, i) => say(249 + i * 23, s, 17, c.ink)).join("") + say(300, stack, 15, c.muted), ART_CSS);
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
  return { weeks, stats: [[calendar.totalContributions, "contributions in a year"], [Math.max(...weeks), "in the busiest week"], [data.search.issueCount, "PRs merged upstream"], [stars, "stars earned"]] };
}
function drawActivity({ weeks, stats }, w, perRow, c) {
  const base = Math.ceil(stats.length / perRow) * 66 + 108, step = w / weeks.length, peak = Math.max(...weeks) || 1;
  const body = stats.map(([n, label], i) => {
    const x = ((i % perRow) * w) / perRow, y = Math.floor(i / perRow) * 66;
    return `<text x="${x}" y="${y + 30}" font-size="32" font-weight="800" fill="${c.ink}">${n.toLocaleString("en")}</text><text x="${x}" y="${y + 51}" font-size="15" fill="${c.muted}">${label}</text>`;
  }).join("") + weeks.map((n, i) => {
    const h = Math.max(3, (n / peak) * 92);
    return `<rect x="${(i * step).toFixed(1)}" y="${(base - h).toFixed(1)}" width="${(step * 0.72).toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${n === peak ? c.amber : n ? c.blue : c.rule}"/>`;
  }).join("") + `<path d="M0 ${base + 30}H${w}" stroke="${c.rule}" stroke-width="2" stroke-dasharray="12 9"/>` +
    `<g class="truck"><g transform="translate(0 ${base + 7})"><rect width="30" height="16" rx="2" fill="${c.amber}"/><path d="M32 4h8l5 6v6H32z" fill="${c.ink}"/>` +
    [8, 21, 38].map((x) => `<circle cx="${x}" cy="18" r="3.8" fill="${c.bg}" stroke="${c.ink}" stroke-width="2.2"/>`).join("") + "</g></g>";
  return svg(w, base + 34, stats.map(([n, s]) => `${n.toLocaleString("en")} ${s}`).join("; "), body,
    `.truck{transform:translateX(${w - 56}px);animation:drive ${Math.round(w / 45)}s linear infinite}@keyframes drive{from{transform:translateX(-50px)}to{transform:translateX(${w}px)}}@media(prefers-reduced-motion:reduce){.truck{animation:none}}`);
}

const live = await activity();
for (const [theme, c] of Object.entries(THEMES)) {
  save(`hero-wide-${theme}`, hero(false, c));
  save(`hero-tall-${theme}`, hero(true, c));
  for (const id of Object.keys(CARDS)) save(`${id}-${theme}`, card(id, c));
  save(`activity-wide-${theme}`, drawActivity(live, 846, 4, c));
  save(`activity-tall-${theme}`, drawActivity(live, 360, 2, c));
}
