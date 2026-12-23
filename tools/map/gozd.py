#!/usr/bin/env python3
"""Forest materials of the 3D island. Rock, bark and plant parts from Poly Haven (CC0, polyhaven.com), needles and flowers drawn here.
python3 tools/map/gozd.py  -> poskus/tex/{rock,bark,leaf,podrast}.webp"""
import cv2, numpy as np, os, math
try: import cairo
except ImportError: import cairocffi as cairo
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../../poskus/tex')
import json, urllib.request
C = '/tmp/ph/pd'; os.makedirs(C, exist_ok=True); R = np.random.default_rng(11)
def url(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'SeaPalace build'}), timeout=60).read()
def get(k, *names):
    f = f'{C}/{k}_{names[0]}.png'
    if not os.path.exists(f): j = json.loads(url('https://api.polyhaven.com/files/' + k)); n = next(n for n in names if n in j); d = j[n]['1k']; open(f, 'wb').write(url(d['jpg' if names[0] == 'Diffuse' or 'png' not in d else 'png']['url']))
    return cv2.imread(f).astype(np.float32) / 255
def ravno(a, sat, con, s=150):
    p = 400; w = cv2.copyMakeBorder(a, p, p, p, p, cv2.BORDER_WRAP); low = cv2.GaussianBlur(w, (0, 0), s)[p:-p, p:-p]; t = a / np.maximum(low, .02); g = t.mean(2, keepdims=True); return 1 + ((g + (t - g) * sat) - 1) * con
def sh(n, a, q=82): f = f'{OUT}/{n}.webp'; cv2.imwrite(f, np.clip(a * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); print(n, a.shape, os.path.getsize(f) // 1024, 'KB')
# ---- apnenec: razpoke in žlebiči, siva patina; povprečje ostane enako kot prej, da se barve sveta ne premaknejo
a = ravno(get('rock_pitted_mossy', 'Diffuse'), .22, 1.25); b = ravno(get('marble_cliff_02', 'Diffuse'), .10, .55); t = a * b; pat = cv2.GaussianBlur(np.tile(R.random((8, 8)).astype(np.float32), (3, 3)).repeat(128, 0).repeat(128, 1), (0, 0), 46)[1024:2048, 1024:2048]; pat = (pat - pat.min()) / np.ptp(pat); t = t * (1 - .22 * pat[..., None]) ; t = t / t.mean((0, 1)); sh('rock', np.clip(t * np.float32([170, 183, 189]) / 255, 0, 1), 78)
# ---- borovo lubje: plošče
a = ravno(get('pine_bark', 'Diffuse'), .6, 1.3); a = cv2.resize(a, (512, 512), interpolation=cv2.INTER_AREA); sh('bark', np.clip(a / a.mean((0, 1)) * np.float32([88, 106, 128]) / 255, 0, 1), 84)
# ---- iglice alepskega bora: šopi na vejicah
def platno(n=512): s = cairo.ImageSurface(cairo.FORMAT_ARGB32, n, n); return s, cairo.Context(s)
def slika(s, n=512): v = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(n, n, 4).astype(np.float32) / 255; al = v[..., 3:]; return np.where(al > 0, v[..., :3] / np.maximum(al, 1e-3), 0), al[..., 0]
def crta(c, x0, y0, x1, y1, w, k): c.set_source_rgb(*k); c.set_line_width(w); c.move_to(x0, y0); c.line_to(x1, y1); c.stroke()
def sop(c, x, y, a, L, sv, n=46):
    for i in range(n):
        q = a + R.normal(0, .72); l = L * (.72 + R.random() * .4) * (1 - .18 * abs(q - a)); m = sv * (.72 + .5 * R.random()); h = R.random(); x1, y1 = x + math.cos(q) * l, y + math.sin(q) * l; xm, ym = x + math.cos(q) * l * .5 + R.normal(0, 1.2), y + math.sin(q) * l * .5 + R.normal(0, 1.2)
        crta(c, x, y, xm, ym, 2.3, (.20 * m, .29 * m, .10 * m)); crta(c, xm, ym, x1, y1, 1.9, ((.43 + .10 * h) * m, (.51 + .05 * h) * m, (.20 + .05 * h) * m))
def veja(seme):
    global R; R = np.random.default_rng(seme); s, c = platno(); c.set_line_cap(cairo.LINE_CAP_ROUND); T = []; bark = (.30, .22, .16)
    pts = [(256 + 26 * math.sin(i * .9 + seme), 500 - i * 58) for i in range(7)]
    for i in range(6): crta(c, *pts[i], *pts[i + 1], 9 - i * 1.1, bark)
    for i in range(1, 7):
        for sd in (-1, 1):
            a = -math.pi / 2 + sd * (1.02 - i * .10 + R.normal(0, .12)); l = (190 - i * 15) * (.8 + .35 * R.random()); x, y = pts[i][0], pts[i][1] + 20; x1, y1 = x + math.cos(a) * l, y + math.sin(a) * l; crta(c, x, y, x1, y1, 3.6, bark)
            for f in (.60, 1.0):
                px, py = x + (x1 - x) * f, y + (y1 - y) * f; T.append((px, py, a + R.normal(0, .25)))
                if f < 1 : b = a + (1 if R.random() < .5 else -1) * .8; qx, qy = px + math.cos(b) * 34, py + math.sin(b) * 34; crta(c, px, py, qx, qy, 2.4, bark); T.append((qx, qy, b))
    T += [(pts[6][0], pts[6][1], -math.pi / 2), (pts[5][0], pts[5][1], -math.pi / 2)]; idx = R.permutation(len(T))
    for j, i in enumerate(idx): x, y, a = T[i]; x = min(462, max(50, x)); y = min(470, max(50, y)); sop(c, x, y, a, 44, .66 + .72 * j / len(T))
    return slika(s)
def polni(J, al):   # barva tudi pod prosojnim delom, da rob ni temen
    d = (al > .35).astype(np.float32); I = J * d[..., None]; w = d.copy()
    for s in (2, 6, 20, 70): b = cv2.GaussianBlur(J * d[..., None], (0, 0), s); k = cv2.GaussianBlur(d, (0, 0), s); e = (w < .01) & (k > .004); I[e] = (b / np.maximum(k, 1e-5)[..., None])[e]; w[e] = 1
    return np.where(al[..., None] > .35, J, I)
st = cv2.imread(os.path.join(H, '../../poskus/orodja/list_stari.webp'), cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; V = [veja(3), veja(8)]; z = np.hstack([np.dstack([polni(i, a), a]) for i, a in V]); st[:512] = z; sh('leaf', st, 86)
# ---- podrast: brškin | smilj / praprot | vres
def sprite(k, alfa): a = get(k, 'Diffuse'); m = (get(k, *alfa).mean(2) > .5).astype(np.uint8); return a, m
def deli(k, alfa, mn, pogoj):
    a, m = sprite(k, alfa); n, lb, s, _ = cv2.connectedComponentsWithStats(m); o = []
    for i in range(1, n):
        X, Y, W, Hh, S = s[i]
        if S < mn or S > 300000: continue
        q = (lb[Y:Y + Hh, X:X + W] == i); c = a[Y:Y + Hh, X:X + W]; h = cv2.cvtColor((c * 255).astype(np.uint8), cv2.COLOR_BGR2HSV)[q].mean(0)
        if pogoj(h, W, Hh, S): o.append((c, q.astype(np.float32)))
    return o
def polozi(I, al, p, x, y, vel, kot, sv, bar=None, sid=None):
    c, m = p; h, w = m.shape; s = vel / max(h, w); cx, cy = sid(w, h) if sid else (w / 2, h / 2); Mx = cv2.getRotationMatrix2D((cx, cy), kot, s); Mx[:, 2] += [x - cx, y - cy]; m = cv2.warpAffine(m, Mx, (512, 512), flags=cv2.INTER_AREA); q = cv2.warpAffine(c, Mx, (512, 512), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    if bar is not None: q = np.clip(q.mean(2, keepdims=True) * 1.7, 0, 1.3) * np.array(bar[::-1], np.float32)
    sn = cv2.GaussianBlur(np.roll(m, (4, 2), (0, 1)), (0, 0), 5); I *= (1 - .4 * sn * (1 - m))[..., None]; m = m[..., None]; I[:] = I * (1 - m) + np.clip(q * sv, 0, 1) * m; al[:] = np.maximum(al, m[..., 0])
nov = lambda: (np.zeros((512, 512, 3), np.float32), np.zeros((512, 512), np.float32)); cvet = deli('periwinkle_plant', ('opacity', 'Alpha'), 900, lambda h, W, H, S: h[0] > 135); list_ = deli('searsia_lucida', ('Alpha', 'opacity'), 1500, lambda h, W, H, S: 25 < h[0] < 70 and max(W, H) < 3.4 * min(W, H))
def grmp(): # kupola: točka na polkrogu
    a = R.random() * math.pi; r = math.sqrt(R.random()); return 256 + math.cos(a) * r * 205, 492 - math.sin(a) * r * 330
I, al = nov(); R = np.random.default_rng(4)
for i in range(190): x, y = grmp(); polozi(I, al, list_[R.integers(len(list_))], x, y, 46 + R.random() * 30, R.random() * 360, (.5 + .65 * i / 190), (.46, .56, .34))
for i in range(26): x, y = grmp(); polozi(I, al, cvet[R.integers(len(cvet))], x, min(y, 440), 38 + R.random() * 16, R.random() * 360, .95, (.93, .52, .74))
brs = np.dstack([polni(I, al), al])
s, c = platno(); c.set_line_cap(cairo.LINE_CAP_ROUND); R = np.random.default_rng(5); K = []
for i in range(230): a = -math.pi / 2 + R.normal(0, .52); l = 230 + R.random() * 150; x0 = 256 + R.normal(0, 34); x1, y1 = x0 + math.cos(a) * l * .8, 500 + math.sin(a) * l; m = .6 + .6 * R.random(); c.set_source_rgb(.52 * m, .57 * m, .42 * m); c.set_line_width(2.6); c.move_to(x0, 500); c.curve_to(x0, 500 - l * .4, x1, y1 + l * .3, x1, y1); c.stroke(); K.append((x1, y1)) if i % 3 == 0 else None; [crta(c, x0 + (x1 - x0) * f, 500 + (y1 - 500) * f, x0 + (x1 - x0) * f + R.normal(0, 13), 500 + (y1 - 500) * f - 12, 1.8, (.56 * m, .62 * m, .46 * m)) for f in (.3, .45, .6, .75, .88)]
for x, y in K:
    for _ in range(9): m = .75 + .4 * R.random(); c.set_source_rgb(min(1, .92 * m), .70 * m, .12 * m); c.arc(x + R.normal(0, 9), y + R.normal(0, 5), 4.6, 0, 7); c.fill()
i, a = slika(s); smi = np.dstack([polni(i, a), a])
def frond(c, x, y, a, L, sv, up):
    n = 26; px, py = x, y
    for i in range(1, n + 1):
        f = i / n; a += up; x1, y1 = px + math.cos(a) * L / n, py + math.sin(a) * L / n; crta(c, px, py, x1, y1, 3.2 - 2 * f, (.30 * sv, .34 * sv, .12 * sv)); l = L * .19 * math.sin(math.pi * min(1, f * .92 + .1)) ** .8
        for sd in (-1, 1):
            b = a + sd * 1.15; m = sv * (.85 + .3 * R.random()); c.set_source_rgb(.38 * m, .48 * m, .18 * m); ex, ey = x1 + math.cos(b) * l, y1 + math.sin(b) * l; nx, ny = math.cos(b + 1.57) * 4.6, math.sin(b + 1.57) * 4.6; c.move_to(x1 + nx, y1 + ny); c.line_to(ex, ey); c.line_to(x1 - nx, y1 - ny); c.close_path(); c.fill()
        px, py = x1, y1
s, c = platno(); c.set_line_cap(cairo.LINE_CAP_ROUND); R = np.random.default_rng(6)
for i in range(15): sd = -1 if i % 2 else 1; frond(c, 256 + R.normal(0, 8), 500, -math.pi / 2 + sd * (.12 + .075 * (14 - i)) , 235 + R.random() * 95, .62 + .5 * i / 15, sd * (.012 + .022 * R.random()))
i, a = slika(s); pra = np.dstack([polni(i, a), a])
s, c = platno(); c.set_line_cap(cairo.LINE_CAP_ROUND); R = np.random.default_rng(9)
for i in range(150):
    a = -math.pi / 2 + R.normal(0, .42); l = 210 + R.random() * 210; x0 = 256 + R.normal(0, 60); m = .62 + .55 * R.random(); cv = R.random() < .62
    for f in np.linspace(0, 1, 34):
        x, y = x0 + math.cos(a) * l * f * (.6 + .4 * f), 500 + math.sin(a) * l * f; q = cv and f > .45; k = (.70 * m, .40 * m, .60 * m) if q else (.27 * m, .36 * m, .17 * m)
        for sd in (-1, 1): crta(c, x, y, x + sd * (7 + 3 * R.random()), y - 7, 3.4 if q else 2.2, k)
i, a = slika(s); vre = np.dstack([polni(i, a), a])
sh('podrast', np.vstack([np.hstack([brs, smi]), np.hstack([pra, vre])]), 84)
