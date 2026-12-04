"""Generate the Semaphore logo: the mark and the mark + wordmark lockup, light and dark.

The wordmark is Atkinson Hyperlegible Next Bold, converted to paths so the SVGs need no fonts.
Colours come from packages/tokens/tokens.json.

    curl -sSfLo /tmp/ahn.ttf 'https://github.com/google/fonts/raw/main/ofl/atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext%5Bwght%5D.ttf'
    uv run --with fonttools --with uharfbuzz python scripts/logo.py /tmp/ahn.ttf assets
"""
import json, os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import uharfbuzz as hb
import io

font_path, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)

TOKENS = os.path.join(os.path.dirname(__file__), "..", "packages", "tokens", "tokens.json")
_raw = {t["name"]: t["value"] for t in json.load(open(TOKENS))["color"]["tokens"]}


def colour(name, theme):
    v = _raw[name]
    if isinstance(v, dict):
        v = v[theme]
    return colour(v[1:-1], theme) if v.startswith("{") else v


THEMES = {
    theme: dict(ink=colour("ink", theme), on_fill=colour("pattern-ink", theme),
                blue=colour("cat-1", theme), yellow=colour("cat-2", theme),
                yellow_edge=colour("yellow-edge", theme),
                purple=colour("cat-3", theme), green=colour("cat-4", theme))
    for theme in ("light", "dark")
}

# ---- Mark geometry (64-unit grid) -------------------------------------------
POLE = (7, 4, 6, 56)           # x, y, w, h  — the mast, in ink
FX, FY, FW, FH = 13, 4, 44, 32  # the flag, attached to the top of the mast
QW, QH = FW / 2, FH / 2
W = 2.0                         # pattern line weight
DOT = 1.6                       # dot radius


def quadrant(x, y, fill, edge, pattern, t):
    parts = [f'<rect x="{x}" y="{y}" width="{QW}" height="{QH}" fill="{fill}"/>']
    ink = t["on_fill"]
    if pattern == "dots":
        nx, ny = 4, 3
        for i in range(nx):
            for j in range(ny):
                cx = x + QW * (i + 0.5) / nx
                cy = y + QH * (j + 0.5) / ny
                parts.append(f'<circle cx="{cx:g}" cy="{cy:g}" r="{DOT}" fill="{ink}"/>')
    elif pattern == "hlines":
        n = 3
        for j in range(n):
            cy = y + QH * (j + 0.5) / n
            parts.append(f'<rect x="{x}" y="{cy - W / 2:g}" width="{QW}" height="{W}" fill="{ink}"/>')
    elif pattern == "vlines":
        n = 4
        for i in range(n):
            cx = x + QW * (i + 0.5) / n
            parts.append(f'<rect x="{cx - W / 2:g}" y="{y}" width="{W}" height="{QH}" fill="{ink}"/>')
    # 1px edge outline, inset so it stays inside the quadrant
    parts.append(f'<rect x="{x + 0.5}" y="{y + 0.5}" width="{QW - 1}" height="{QH - 1}" '
                 f'fill="none" stroke="{edge}" stroke-width="1"/>')
    return "\n    ".join(parts)


def mark(t):
    px, py, pw, ph = POLE
    q = [
        quadrant(FX, FY, t["blue"], t["blue"], "solid", t),                  # cat-1
        quadrant(FX + QW, FY, t["yellow"], t["yellow_edge"], "dots", t),     # cat-2
        quadrant(FX, FY + QH, t["purple"], t["purple"], "hlines", t),        # cat-3
        quadrant(FX + QW, FY + QH, t["green"], t["green"], "vlines", t),     # cat-4
    ]
    return (f'<rect x="{px}" y="{py}" width="{pw}" height="{ph}" fill="{t["ink"]}"/>\n    '
            + "\n    ".join(q))


# ---- Wordmark ---------------------------------------------------------------
data = open(font_path, "rb").read()
var = TTFont(io.BytesIO(data))
bold = instantiateVariableFont(var, {"wght": 700})
buf = io.BytesIO(); bold.save(buf); bold_bytes = buf.getvalue()
bold = TTFont(io.BytesIO(bold_bytes))
upem = bold["head"].unitsPerEm
cap = bold["OS/2"].sCapHeight

hbfont = hb.Font(hb.Face(bold_bytes))
TEXT = "Semaphore"
b = hb.Buffer(); b.add_str(TEXT); b.guess_segment_properties()
hb.shape(hbfont, b, {"kern": True, "liga": True})

# Cap height spans the flag: cap top at FY, baseline at FY + FH.
size = FH / cap * upem
scale = size / upem
tracking = -0.01 * upem      # display style letter-spacing
TX = 71
baseline = FY + FH

gs = bold.getGlyphSet()
names = bold.getGlyphOrder()
pen = SVGPathPen(gs)
x = 0
for info, pos in zip(b.glyph_infos, b.glyph_positions):
    tp = TransformPen(pen, (scale, 0, 0, -scale, TX + (x + pos.x_offset) * scale, baseline - pos.y_offset * scale))
    gs[names[info.codepoint]].draw(tp)
    x += pos.x_advance + tracking
x -= tracking
text_w = x * scale
word_path = pen.getCommands()
LOCKUP_W = round(TX + text_w + 4)


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w * 4}" height="{h * 4}" '
            f'role="img" aria-label="{title}">\n  <title>{title}</title>\n  {body}\n</svg>\n')


for name, t in THEMES.items():
    with open(f"{out}/mark-{name}.svg", "w") as f:
        f.write(svg(64, 64, f'<g>\n    {mark(t)}\n  </g>', "Semaphore"))
    with open(f"{out}/logo-{name}.svg", "w") as f:
        body = (f'<g>\n    {mark(t)}\n  </g>\n  '
                f'<path fill="{t["ink"]}" d="{word_path}"/>')
        f.write(svg(LOCKUP_W, 64, body, "Semaphore"))

print("lockup width", LOCKUP_W, "font size", round(size, 2))
