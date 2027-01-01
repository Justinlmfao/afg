"""Writes the signatures in src/assets/signatures/ with PenGPT (github.com/greydanus/pengpt), one hand per person.

They are decoration, made by a computer, not anyone's real signature. Nothing on the site runs this: it is here so a
name can be changed later. Each SVG takes the colour of the text around it.

usage: python3 scripts/make-signatures.py en|zh
  en  needs PENGPT_SRC (the repository) and PENGPT_CACHE (its models)
  zh  needs PENGPT_ZH_SCRIPTS (the folder of write_zh.py) as well. Those weights are for non-commercial use only.
"""
import os, sys
import numpy as np

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../src/assets/signatures")

# slug: (name, hand, seed, temperature, slant, line width against the letters)
EN = {
    "justin-lo": ("Justin Lo", "uflhz", 10, 0.3, 0, 0.95),
    "ka-hei-ng": ("Ka Hei Ng", "x011f", 1, 0.15, 0, 1.1),
    "oscar-zheng": ("Oscar Zheng", "b09qm", 0, 0, 0, 1.0),
    "david-dong": ("David Dong", "sq7uc", 3, 0.25, 0, 1.25),
    "jackie-xue": ("Jackie Xue", "oi5r0", 0, 0, 0, 0.95),
}
# slug: (Traditional, Simplified, hand, seed, slant, line width, stretched sideways by)
ZH = {
    "justin-lo": ("羅子傑", "罗子杰", "c720", 2, 0, 1.0, 1),
    "ka-hei-ng": ("伍家希", "伍家希", "c060", 2, 0, 1.1, 1),
    "oscar-zheng": ("鄭珺堯", "郑珺尧", "c1004", 2, 0, 0.9, 1),
    "david-dong": ("董浩揚", "董浩扬", "c530", 2, 0, 1.05, 1),
    "jackie-xue": ("學澤仁", "学泽仁", "c620", 2, 0, 0.9, 1.35),
}


def thin(s, tol):
    """Ramer-Douglas-Peucker: drop points the eye can't miss."""
    if len(s) < 3:
        return s
    a, d = s[0], s[-1] - s[0]
    n = np.hypot(*d)
    gap = np.abs(d[0] * (s[:, 1] - a[1]) - d[1] * (s[:, 0] - a[0])) / n if n > 1e-9 else np.hypot(*(s - a).T)
    i = int(gap.argmax())
    return np.r_[thin(s[:i + 1], tol)[:-1], thin(s[i:], tol)] if gap[i] > tol else s[[0, -1]]


def save(strokes, path, height, slant, weight):
    """strokes: a list of (N, 2) arrays, y down. Scaled so the whole name is `height` units tall."""
    strokes = [np.c_[s[:, 0] - slant * s[:, 1], s[:, 1]] for s in strokes]
    pts = np.concatenate(strokes)
    k, pad, d = height / np.ptp(pts[:, 1]), 4, ""
    lo = pts.min(0)
    for s in strokes:
        q = thin((s - lo) * k + pad, 0.05)
        if len(q) < 2 or np.ptp(q, 0).max() < 0.3:                  # a dot
            d += f"M{q[0][0]:.1f} {q[0][1]:.1f}h.01"
            continue
        d += f"M{q[0][0]:.1f} {q[0][1]:.1f}"
        for a, b in zip(q[1:-1], q[2:]):                            # curves through the midpoints, so no corners show
            m = (a + b) / 2
            d += f"Q{a[0]:.1f} {a[1]:.1f} {m[0]:.1f} {m[1]:.1f}"
        d += f"L{q[-1][0]:.1f} {q[-1][1]:.1f}"
    w, h = np.ptp(pts, 0) * k + 2 * pad
    ink = f'fill="none" stroke="currentColor" stroke-width="{2.6 * weight:.2f}" stroke-linecap="round" stroke-linejoin="round"'
    with open(path, "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" {ink}><path d="{d}"/></svg>\n')


def english():
    sys.path.insert(0, os.environ["PENGPT_SRC"] + "/inference")
    from pen import Pen, layout, strokes
    pen = Pen(os.environ["PENGPT_CACHE"] + "/hand.npz")
    for slug, (name, hand, seed, temperature, slant, weight) in EN.items():
        words = layout(pen.write(name, hand, temperature=temperature, seed=seed), line_width=99)
        ink = [w[a:b, :2] for w in words for a, b in strokes(w)]
        # the same width for everyone: the names are all eight to ten letters
        size = np.ptp(np.concatenate(ink), 0)
        save(ink, f"{OUT}/{slug}-en.svg", 190 * size[1] / size[0], slant, weight)


def jun(pen, hand, seed, body):
    """The model has no strokes for 珺, so build it: a 王 side written at full size, set small to the left of a 君."""
    side = pen.standard("理")[:4]
    lo = np.concatenate(side).min(0)
    made = min(pen.candidates("\ue000", pen.hand(hand, seed), hand, 0.2, 8, [(s - lo) * [1.5, 1.25] + [0, -0.19] for s in side]), key=lambda m: m[0])[2]
    body = [np.asarray(s, float) for s in body]
    p, q = np.concatenate(made), np.concatenate(body)
    size = np.array([0.085, np.ptp(q[:, 1]) * 0.66]) / np.ptp(p, 0)
    at = [q[:, 0].min() - 0.085 - 0.008, q[:, 1].min() + np.ptp(q[:, 1]) * 0.14]
    mid = q[:, 0].min()
    return [(np.asarray(s, float) - p.min(0)) * size + at for s in made] + [(s - [mid, 0]) * [0.88, 1] + [mid, 0] for s in body]


def chinese():
    sys.path.insert(0, os.environ["PENGPT_ZH_SCRIPTS"])
    from write_zh import ZhPen
    pen, only = ZhPen(), sys.argv[2:]
    for slug, (zh, hans, hand, seed, slant, weight, wide) in ZH.items():
        if only and slug not in only:
            continue
        for lang, name in (("zh", zh), ("hans", hans)):
            ink, x = [], 0
            for c, (_, strokes, how) in zip(name, pen.write(name.replace("珺", "君"), hand, seed=seed)):
                if c == "珺":
                    strokes = jun(pen, hand, seed, strokes)
                p = np.concatenate([np.asarray(s, float) for s in strokes])
                ink += [np.asarray(s, float) + [x - p[:, 0].min(), 0] for s in strokes]
                x += np.ptp(p[:, 0]) + 0.05                             # closer together than in a sentence
                if how != "model":
                    print(slug, lang, c, how)
            # the same height for everyone
            ink = [s * [wide, 1] for s in ink]
            save(ink, f"{OUT}/{slug}-{lang}.svg", 62, slant, weight)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    english() if sys.argv[1] == "en" else chinese()
