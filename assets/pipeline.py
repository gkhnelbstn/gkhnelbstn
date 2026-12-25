"""Draws the README pipeline graphic: python assets/pipeline.py (standard library only)."""
from math import dist
from pathlib import Path

THEMES = {
    "light": dict(fg="#1f2328", muted="#59636e", line="#c4ccd4", good="#0f766e", bad="#bc4c00", bg="#ffffff"),
    "dark": dict(fg="#f0f6fc", muted="#9198a1", line="#3d444d", good="#2dd4bf", bad="#fb923c", bg="#0d1117"),
}
SOURCES = ["ERP", "APIs", "telemetry", "files"]
STAGES = ["raw", "staging", "checks", "marts"]
OUTPUTS = ["reports", "models", "alerts"]
WIDE = dict(
    size=(840, 236), vertical=False,
    sources=[(92, 32), (92, 80), (92, 128), (92, 176)],
    stages=[(220, 104), (350, 104), (480, 104), (610, 104)],
    outputs=[(738, 48), (738, 104), (738, 160)], quarantine=(480, 200),
)
TALL = dict(
    size=(360, 456), vertical=True,
    sources=[(48, 36), (136, 36), (224, 36), (312, 36)],
    stages=[(180, 116), (180, 188), (180, 260), (180, 332)],
    outputs=[(80, 412), (180, 412), (280, 412)], quarantine=(290, 260),
)
SPEED = 95  # px per second


def curve(a, b, vertical):
    """Cubic segment that leaves and arrives along the direction of flow."""
    if vertical:
        m = (a[1] + b[1]) / 2
        return (a, (a[0], m), (b[0], m), b)
    m = (a[0] + b[0]) / 2
    return (a, (m, a[1]), (m, b[1]), b)


def straight(a, b):
    return (a, a, b, b)


def length(seg, n=60):
    def at(t):
        return [sum(w * p[i] for w, p in zip(((1-t)**3, 3*t*(1-t)**2, 3*t*t*(1-t), t**3), seg)) for i in (0, 1)]
    return sum(dist(at(i / n), at((i + 1) / n)) for i in range(n))


def d(segs):
    f = lambda p: f"{p[0]:g} {p[1]:g}"
    return f"M{f(segs[0][0])}" + "".join(f"C{f(s[1])} {f(s[2])} {f(s[3])}" for s in segs)


def draw(spec, c):
    v, (w, h) = spec["vertical"], spec["size"]
    src, st, out, q = spec["sources"], spec["stages"], spec["outputs"], spec["quarantine"]
    fan_in = [curve(s, st[0], v) for s in src]
    spine = [straight(a, b) for a, b in zip(st, st[1:])]
    fan_out = [curve(st[-1], o, v) for o in out]
    reject = straight(st[2], q)

    el = [f'<path d="{d([s])}" stroke="{c["line"]}"/>' for s in fan_in + spine + fan_out]
    el.append(f'<path d="{d([reject])}" stroke="{c["bad"]}" stroke-dasharray="3 5"/>')

    # A bad record looks like any other until the checks: it changes colour there, not before.
    dots = [(0, 0, 0), (1, 1, .42), (2, None, .2), (3, 2, .74), (0, 1, .6), (2, 0, .88)]
    for s, o, phase in dots:
        segs = [fan_in[s], *spine[:2], reject] if o is None else [fan_in[s], *spine, fan_out[o]]
        total = sum(map(length, segs))
        dur = f"{total / SPEED:.2f}s"
        timing = f'dur="{dur}" begin="{-phase * total / SPEED:.2f}s" repeatCount="indefinite"'
        turn = ""
        if o is None:
            at = 1 - length(reject) / total
            turn = f'<animate attributeName="fill" values="{c["good"]};{c["bad"]}" keyTimes="0;{at:.3f}" calcMode="discrete" {timing}/>'
        el.append(
            f'<circle class="dot" r="4.5" fill="{c["good"]}" stroke="none">'
            f'<animateMotion path="{d(segs)}" {timing}/>'
            f'<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.04;.95;1" {timing}/>{turn}</circle>'
        )

    def node(p, r, stroke):
        return f'<circle cx="{p[0]}" cy="{p[1]}" r="{r}" fill="{c["bg"]}" stroke="{stroke}"/>'

    def label(p, text, dx, dy, anchor, colour, weight=400):
        return (f'<text x="{p[0] + dx}" y="{p[1] + dy}" text-anchor="{anchor}" fill="{colour}" '
                f'font-weight="{weight}" stroke="none">{text}</text>')

    for p, t in zip(src, SOURCES):
        el += [node(p, 4, c["muted"]), label(p, t, *((0, -14, "middle") if v else (-14, 5, "end")), c["muted"])]
    for p, t in zip(st, STAGES):
        gate = t == "checks"
        el += [node(p, 11 if gate else 8, c["good"] if gate else c["fg"]),
               label(p, t, *((-22, 5, "end") if v else (0, -22, "middle")), c["fg"], 600)]
    for p, t in zip(out, OUTPUTS):
        el += [node(p, 4, c["muted"]), label(p, t, *((0, 26, "middle") if v else (14, 5, "start")), c["muted"])]
    el += [node(q, 6, c["bad"]), label(q, "quarantine", *((0, 28, "middle") if v else (16, 5, "start")), c["bad"], 600)]

    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" '
        f'fill="none" stroke-width="1.75" font-size="15" '
        f'font-family="-apple-system,BlinkMacSystemFont,\'Segoe UI\',\'Noto Sans\',Helvetica,Arial,sans-serif">'
        "<title>Records flow from sources through raw, staging and checks to marts; bad ones go to quarantine</title>"
        "<style>@media (prefers-reduced-motion:reduce){.dot{display:none}}</style>"
        + "".join(el) + "</svg>\n"
    )


if __name__ == "__main__":
    for layout, spec in (("wide", WIDE), ("tall", TALL)):
        for theme, colours in THEMES.items():
            path = Path(__file__).with_name(f"pipeline-{layout}-{theme}.svg")
            path.write_text(draw(spec, colours), encoding="utf-8", newline="\n")
