"""Draws the README activity graphic from the GitHub API: GH_TOKEN=... python assets/activity.py"""
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

from pipeline import THEMES

LOGIN = "gkhnelbstn"
QUERY = """
query($login: String!, $merged: String!) {
  user(login: $login) {
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) { nodes { stargazerCount } }
    contributionsCollection { contributionCalendar {
      totalContributions
      weeks { contributionDays { contributionCount } }
    } }
  }
  search(query: $merged, type: ISSUE) { issueCount }
}"""


def fetch():
    variables = {"login": LOGIN, "merged": f"author:{LOGIN} is:pr is:merged is:public -user:{LOGIN}"}
    request = Request(
        "https://api.github.com/graphql",
        json.dumps({"query": QUERY, "variables": variables}).encode(),
        {"Authorization": f"Bearer {os.environ['GH_TOKEN']}"},
    )
    with urlopen(request, timeout=30) as response:
        body = json.load(response)
    if body.get("errors"):
        raise SystemExit(f"GitHub API: {body['errors']}")  # keep yesterday's graphic
    user = body["data"]["user"]
    calendar = user["contributionsCollection"]["contributionCalendar"]
    weeks = [sum(d["contributionCount"] for d in w["contributionDays"]) for w in calendar["weeks"]]
    return weeks, [
        (calendar["totalContributions"], "contributions in a year"),
        (max(weeks), "in the busiest week"),
        (body["data"]["search"]["issueCount"], "PRs merged upstream"),
        (sum(r["stargazerCount"] for r in user["repositories"]["nodes"]), "stars earned"),
    ]


def draw(weeks, stats, width, per_row, c):
    rows = -(-len(stats) // per_row)
    base = rows * 58 + 96  # y of the road
    height, step, peak = base + 34, width / len(weeks), max(weeks) or 1
    el = []
    for i, (value, label) in enumerate(stats):
        x, y = i % per_row * width / per_row, i // per_row * 58
        el.append(f'<text x="{x:g}" y="{y + 26}" font-size="26" font-weight="600" fill="{c["fg"]}">{value:,}</text>'
                  f'<text x="{x:g}" y="{y + 45}" font-size="14" fill="{c["muted"]}">{label}</text>')
    for i, n in enumerate(weeks):
        h = max(2, n / peak * 80)
        el.append(f'<rect x="{i * step:.1f}" y="{base - h:.1f}" width="{step * .7:.1f}" height="{h:.1f}" '
                  f'rx="1" fill="{c["good"] if n else c["line"]}"/>')
    el.append(f'<path d="M0 {base + 27}H{width}" stroke="{c["line"]}" stroke-width="1.75" stroke-dasharray="10 8"/>')
    el.append(f'<g class="truck"><g transform="translate(0 {base + 5})">'
              f'<rect width="27" height="15" rx="2" fill="{c["bad"]}"/>'
              f'<path d="M29 4h7l5 6v5H29z" fill="{c["fg"]}"/>'
              + "".join(f'<circle cx="{x}" cy="17" r="3.5" fill="{c["bg"]}" stroke="{c["fg"]}" stroke-width="2"/>' for x in (8, 20, 35))
              + "</g></g>")
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" '
        f'font-family="-apple-system,BlinkMacSystemFont,\'Segoe UI\',\'Noto Sans\',Helvetica,Arial,sans-serif">'
        f"<title>{'; '.join(f'{v:,} {t}' for v, t in stats)}</title>"
        f"<style>.truck{{transform:translateX({width - 50}px);animation:drive {width // 45}s linear infinite}}"
        f"@keyframes drive{{from{{transform:translateX(-45px)}}to{{transform:translateX({width}px)}}}}"
        "@media (prefers-reduced-motion:reduce){.truck{animation:none}}</style>"
        + "".join(el) + "</svg>\n"
    )


if __name__ == "__main__":
    weeks, stats = fetch()
    for layout, width, per_row in (("wide", 840, 4), ("tall", 360, 2)):
        for theme, colours in THEMES.items():
            path = Path(__file__).with_name(f"activity-{layout}-{theme}.svg")
            path.write_text(draw(weeks, stats, width, per_row, colours), encoding="utf-8", newline="\n")
