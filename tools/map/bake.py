#!/usr/bin/env python3
"""Bakes the real bay into game assets.  python3 tools/map/bake.py
Input: OpenStreetMap geometry and Terrain Tiles heights, metres from 42.788N 17.37E (x east, z south).
Output: map/*.webp|png textures and src/world/mapdata.js.  Game space: 1 unit = 2 m, x = -(E-700)/2, z = -(S-150)/2 (camera looks south)."""
import numpy as np, cv2, json, os
from scipy.interpolate import griddata
from scipy.ndimage import gaussian_filter, distance_transform_edt, map_coordinates
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union, triangulate
from shapely import affinity, constrained_delaunay_triangles
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '../..'); OUT = os.path.join(ROOT, 'map'); os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
def read(n): return open(os.path.join(HERE, n)).read().strip('\n')
feats = []
for l in read('features.txt').split('\n'):
    k, r = l.split(' ', 1); d = np.array([list(map(int, q.split(','))) for q in r.split(' ')]); feats.append((k, np.cumsum(d, 0).astype(float)))
B = [[(float(v) if v and v != 'c' else 0) for v in b.split(' ')] for b in read('buildings.txt').split(';')]   # E S w d angle fill levels
C = [p for k, p in feats if k == 'C']
sel = lambda s: [p for k, p in feats if k.startswith(s)]

# ---------- land ----------
byStart = {tuple(p[0]): p for p in C}; chain = [byStart[(2285., 120.)]]
while tuple(chain[-1][-1]) in byStart and len(chain) < 5: chain.append(byStart[tuple(chain[-1][-1])])
coast = np.vstack(chain); E1 = 2285
ring = np.vstack([coast, [[-1600, coast[-1][1]], [-1600, 2600], [E1, 2600]]])
mirror = np.array([[2 * E1 - x, z] for x, z in chain[0][chain[0][:, 0] > 1180]])
land = unary_union([Polygon(ring).buffer(0), Polygon(np.vstack([mirror, [[2 * E1 - 1180, 2600], [E1, 2600]]])).buffer(0)])
for p in C:
    if any(p is c for c in chain): continue
    if p[:, 0].max() > 2200: p = np.vstack([p, [[p[-1][0] + 120, p[-1][1] * .7 + p[0][1] * .3], [p[-1][0] + 150, p[-1][1] * .35 + p[0][1] * .65]]])   # islands cut by the data edge
    land = land.union(Polygon(p).buffer(0))
print('land parts', len(getattr(land, 'geoms', [land])))
villageCoast = LineString(chain[0][(chain[0][:, 0] < 1215)])

# ---------- rasters ----------
FB = (-300., -1400., 3300., 2000.); FA = (400., -60., 1320., 400.)
def raster(geom, f, w, h, val=1, lines=None, width=1):
    im = np.zeros((h, w), np.uint8); sx = w / (f[2] - f[0]); sy = h / (f[3] - f[1]); S = 16
    T = lambda c: np.round((np.asarray(c)[:, :2] - [f[0], f[1]]) * [sx, sy] * S).astype(np.int32)
    if geom is not None:
        for g in getattr(geom, 'geoms', [geom]):
            if g.geom_type != 'Polygon': continue
            cv2.fillPoly(im, [T(g.exterior.coords)] + [T(i.coords) for i in g.interiors], 255, cv2.LINE_AA, 4)
    for p in lines or []: cv2.polylines(im, [T(p)], False, 255, max(1, int(round(width * sx))), cv2.LINE_AA, 4)
    return im.astype(np.float32) / 255
def grid(f, w, h): return np.meshgrid(f[0] + (np.arange(w) + .5) * (f[2] - f[0]) / w, f[1] + (np.arange(h) + .5) * (f[3] - f[1]) / h)
def noise(w, h, cell, oct=4, seed=0):
    r = np.random.default_rng(seed); o = np.zeros((h, w), np.float32); a = 1; t = 0
    for i in range(oct):
        c = max(1.5, cell / 2 ** i); g = r.random((int(h / c) + 4, int(w / c) + 4), np.float32); o += a * cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC); t += a; a *= .5
    return np.clip(o / t, 0, 1)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

# ---------- heights at 2.5 m ----------
W, H = 1440, 1360; X, Z = grid(FB, W, H); m = (FB[2] - FB[0]) / W
b36 = lambda s: [int(s[i:i + 2], 36) for i in range(0, len(s), 2)]
pts, val = [], []
for i, r in enumerate(read('dem.txt').split('\n')):
    for j, v in enumerate(b36(r)): pts.append((-200 + 80 * j, -1000 + 80 * i)); val.append(v)
for i, r in enumerate(read('dem_near.txt').split('\n')):
    for j, v in enumerate(b36(r)): pts.append((240 + 80 * j, -160 + 80 * i)); val.append(v)
pts = np.array(pts, float); val = np.array(val, float)
Xm = np.where(X > 2190, 4380 - X, X); dem = griddata(pts, val, (np.clip(Xm, -199, 2199), np.clip(Z, -999, 1719)), 'cubic', fill_value=0)
dem = gaussian_filter(np.maximum(0, dem), 7).astype(np.float32)
L = raster(land, FB, W, H) > .5; dl = distance_transform_edt(L) * m; ds = distance_transform_edt(~L) * m
rough = (noise(W, H, 26, 4, 1) - .5) * 9 + (noise(W, H, 90, 3, 2) - .5) * 14
hl = 0.35 + np.minimum(dl * .11, 1.3) + np.maximum(0, dem + rough * ss(20, 120, dl) - 1) * ss(6, 75, dl)
# village shelf: flat quay strip, street, then the slope
vill = gaussian_filter(((X > 560) & (X < 1220)).astype(np.float32), 8)
hl = hl * (1 - vill) + (0.7 + ss(12, 20, dl) * .7 + np.maximum(0, dem + rough * ss(40, 140, dl) - 1.5) * ss(16, 70, dl)) * vill
# roads cut a bench into the slope
def carve(h, lines, half, soft):
    num = np.zeros_like(h); den = np.zeros_like(h)
    for p in lines:
        ls = LineString(p); n = max(2, int(ls.length / 3)); q = np.array([ls.interpolate(i / (n - 1), True).coords[0] for i in range(n)])
        r = map_coordinates(h, [(q[:, 1] - FB[1]) / m, (q[:, 0] - FB[0]) / m], order=1, mode='nearest'); k = min(31, n // 2 * 2 - 1); r = np.convolve(np.pad(r, k // 2, mode='edge'), np.ones(k) / k, 'valid') if k > 2 else r
        for (x, z), v in zip(q, r):
            i, j = int((z - FB[1]) / m), int((x - FB[0]) / m)
            if 0 <= i < h.shape[0] and 0 <= j < h.shape[1]: num[i, j] += v; den[i, j] += 1
    d, idx = distance_transform_edt(den == 0, return_indices=True); d *= m; ih = gaussian_filter((num / np.maximum(den, 1))[idx[0], idx[1]], 1.2)
    t = 1 - ss(half, half + soft, d); return h * (1 - t) + ih * t, d
hl, dPrim = carve(hl, sel('Wprim') + sel('Wuncl'), 5.5, 9); hl, dRes = carve(hl, sel('Wresi'), 3, 6)
west = 1 - ss(560, 760, X) * 1.; shelter = np.exp(-((X - 560) / 170) ** 2 - ((Z - 90) / 110) ** 2)
depth = np.minimum(19, ds * (.30 - .20 * shelter) + ss(20, 220, ds) * 7 * (1 - shelter)); depth = gaussian_filter(depth, 1.5)
hgt = np.where(L, hl, -.15 - depth).astype(np.float32); hgt = np.where(L, gaussian_filter(hgt, .8), hgt)
def hAt(x, z): return float(map_coordinates(hgt, [[(z - FB[1]) / m - .5], [(x - FB[0]) / m - .5]], order=1)[0])

# ---------- ground colours ----------
def paint(f, w, h, fine):
    px = (f[2] - f[0]) / w; X, Z = grid(f, w, h); lnd = raster(land, f, w, h); d = distance_transform_edt(lnd > .5) * px; dsea = distance_transform_edt(lnd < .5) * px
    N = lambda metres, o, s: noise(w, h, metres / px, o, s)
    def warp(a): return cv2.remap(a.astype(np.float32), ((X - FB[0]) / m - .5).astype(np.float32), ((Z - FB[1]) / m - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    gy, gx = np.gradient(gaussian_filter(hgt, 1.5), m); slope = warp(np.hypot(gx, gy))
    Xw = np.where(X > E1, 2 * E1 - X, X); prim = raster(None, f, w, h, lines=sel('Wprim') + sel('Wuncl'), width=6.4); primD = warp(dPrim)
    resi = raster(None, f, w, h, lines=sel('Wresi') + sel('Wserv'), width=4.6); foot = raster(None, f, w, h, lines=sel('Wtrac') + sel('Wfoot') + sel('Wpath') if fine else sel('Wtrac'), width=2.2 if fine else 3)
    builds = unary_union([rect(b) for b in B]); bd = distance_transform_edt(raster(builds, f, w, h) < .5) * px
    # canopy: cellular crowns, each with its own tone, lit from the south-west
    def crowns(sp, seed):
        r = np.random.default_rng(seed); n = int(w * h * px * px / (sp * sp)); mk = np.ones((h, w), np.uint8); mk[r.integers(0, h, n), r.integers(0, w, n)] = 0
        dd, lab = cv2.distanceTransformWithLabels(mk, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); tone = r.random(lab.max() + 1).astype(np.float32)[lab]
        dd = dd * px / sp; g = cv2.GaussianBlur(dd, (0, 0), max(.6, .55 / px)); dd = cv2.GaussianBlur(dd, (0, 0), max(.4, .3 / px)); sx = cv2.Sobel(g, cv2.CV_32F, 1, 0, ksize=3) / 8 / px * sp; sy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3) / 8 / px * sp
        return dd, tone, np.clip(sx * -.26 + sy * -.36, -1, 1)
    d1, t1, l1 = crowns(4.6, 3); d2, t2, l2 = crowns(8.5, 4)
    pine = ss(.50, .62, N(170, 4, 11) * .75 + N(30, 3, 12) * .25); macc = N(60, 4, 13)
    C3 = lambda r, g, b: np.array([r, g, b], np.float32) / 255
    mix = lambda a, b, t: a + (b - a) * t[..., None]
    low = mix(C3(56, 68, 38) * np.ones((h, w, 3), np.float32), C3(92, 101, 54), t1 * .6 + macc * .4); hi = mix(C3(66, 84, 40) * np.ones((h, w, 3), np.float32), C3(118, 128, 62), t2 * .75 + macc * .25)
    lit = lambda dd, l, r: np.clip(1.10 - (dd / r) ** 2 * .75 + l * .75, .28, 1.5)[..., None]
    col = low * lit(d1, l1, 1.0); big = pine * (d2 < .78 + t2 * .1); col = col * (1 - big[..., None]) + hi * lit(d2, l2, 1.05) * big[..., None]
    soil = mix(C3(150, 128, 92) * np.ones((h, w, 3), np.float32), C3(186, 166, 126), N(9, 4, 14)); grass = mix(C3(116, 118, 62) * np.ones((h, w, 3), np.float32), C3(150, 142, 82), N(14, 4, 15))
    rock = mix(C3(150, 144, 130) * np.ones((h, w, 3), np.float32), C3(214, 208, 194), N(3 if fine else 8, 4, 16))
    gap = ss(.70, .84, d1 + (N(24, 3, 17) - .5) * .7) * (1 - big); col = mix(col, soil * .8, gap * .8)
    rk = ss(.63, .74, N(70, 5, 18) * .7 + N(9, 3, 19) * .3 + slope * .06) * ss(.42, .62, d1 + .25) * (1 - big * .8); col = mix(col, rock, np.clip(rk, 0, 1))
    # cultivated flat ground west of the village, gardens and yards around houses
    field = ss(.35, .10, slope) * ss(30, 60, d) * ss(700, 560, Xw) * ss(420, 470, Xw + 60) * ss(560, 420, Z); col = mix(col, grass * (.8 + .3 * t1[..., None]), np.clip(field * ss(.42, .58, N(38, 3, 20)), 0, 1) * .85)
    yard = ss(15, 5, bd) * ss(.42, .60, N(7, 3, 21) + ss(9, 2, bd) * .35); col = mix(col, soil * 1.02 * (.92 + .12 * t1[..., None]), yard)
    # rocky natural shore
    nat = 1 - warp(vill); col = mix(col, rock * .98, ss(9, 3, d + (N(12, 3, 22) - .5) * 9) * nat); beach = np.exp(-((X - 535) / 45) ** 2 - ((Z - 110) / 62) ** 2) * ss(26, 12, d); col = mix(col, mix(C3(206, 184, 146) * np.ones((h, w, 3), np.float32), C3(228, 210, 174), N(2, 3, 23)), np.clip(beach * 1.4, 0, 1))
    # quay, street, roads with cut banks
    quay = warp(vill) * ss(15.5, 14.5, d); conc = mix(C3(172, 160, 140) * np.ones((h, w, 3), np.float32), C3(204, 192, 170), N(6, 4, 24)) * (.95 + .1 * N(.8 if fine else 4, 2, 25))[..., None]; col = mix(col, conc, quay)
    bank = ss(15, 7, primD + (N(10, 3, 26) - .5) * 9) * (lnd > .5); col = mix(col, rock * np.array([1.02, .96, .86]), bank * .92)
    foot *= (1 - quay); col = mix(col, soil * 1.06, foot * .85)
    asph = mix(C3(120, 113, 103) * np.ones((h, w, 3), np.float32), C3(142, 134, 122), N(5, 3, 27)); col = mix(col, asph * .92, np.clip(resi, 0, 1) * (lnd > .5)); col = mix(col, asph * np.array([1.2, 1.13, 1.02]), prim)
    if fine:
        cl = raster(None, f, w, h, lines=sel('Wprim'), width=.35); col = mix(col, C3(236, 230, 215) * np.ones((h, w, 3), np.float32), cl * .75)
        edge = ss(1.3, .8, d) * warp(vill); col = mix(col, C3(222, 212, 192) * np.ones((h, w, 3), np.float32), edge * .8)
        occ = np.clip(ss(3.2, 0, bd), 0, 1) * .42; col *= (1 - occ)[..., None]
    # sea bed
    bed = mix(C3(214, 202, 164) * np.ones((h, w, 3), np.float32), C3(150, 160, 128), N(26, 4, 28)); weed = ss(.52, .60, N(34, 4, 29)) * ss(10, 26, dsea); bed = mix(bed, C3(58, 84, 66), weed * .85); stones = ss(.6, .7, N(2.5 if fine else 6, 3, 30)) * ss(14, 4, dsea); bed = mix(bed, C3(110, 104, 84), stones * .7)
    col = mix(col, bed, 1 - lnd)
    return np.clip(col, 0, 1), lnd
def rect(b, grow=0):
    e, s, w, d, a = b[:5]; return affinity.translate(affinity.rotate(box(-w / 2 - grow, -d / 2 - grow, w / 2 + grow, d / 2 + grow), a, origin=(0, 0)), e, s)
def save(im, name, q):
    im = cv2.cvtColor((im * 255).round().astype(np.uint8), cv2.COLOR_RGB2BGR)[:, ::-1][::-1]   # game space is rotated 180 degrees
    cv2.imwrite(os.path.join(OUT, name), im, [cv2.IMWRITE_WEBP_QUALITY, q]); print(name, im.shape, os.path.getsize(os.path.join(OUT, name)) // 1024, 'KB')
far, _ = paint(FB, 2048, 1934, False); save(far, 'far.webp', 78)
near, _ = paint(FA, 4096, 2048, True); save(near, 'near.webp', 82)
np.save('/tmp/hgt.npy', hgt)

# binary pack: heights (0.1 m, delta coded) and tree positions, zlib
import zlib
def pack(a): q = np.round((a + 40) * 10).astype(np.int32); q = np.hstack([q[:, :1], np.diff(q, axis=1)]); return (q & 65535).astype('<u2').tobytes()
hf = cv2.resize(hgt, (720, 680), interpolation=cv2.INTER_AREA)[::-1, ::-1]
nw, nh = 460, 230; gx, gz = grid(FA, nw, nh); hn2 = cv2.remap(hgt, ((gx - FB[0]) / m - .5).astype(np.float32), ((gz - FB[1]) / m - .5).astype(np.float32), cv2.INTER_LINEAR)[::-1, ::-1]
builds = unary_union([rect(b, 2.5) for b in B]); keep = []
bmask = raster(builds, FB, W, H) + (dPrim < 6.5) + (dRes < 4) + (vill * (distance_transform_edt(L) * m < 17)) + (np.exp(-((X - 535) / 45) ** 2 - ((Z - 110) / 62) ** 2) > .45)
pn = noise(W, H, 170 / m, 4, 11)
dv = distance_transform_edt(raster(villageCoast.buffer(30), FB, W, H) < .5) * m
cells = {}
for _ in range(120000):
    if len(keep) >= 9000: break
    e, z = rng.uniform(330, 1500), rng.uniform(-330, 640); i, j = int((z - FB[1]) / m), int((e - FB[0]) / m)
    if not L[i, j] or bmask[i, j] > .2 or dl[i, j] < 7 or rng.random() > np.exp(-(dv[i, j] / 210) ** 2) + .03: continue
    pine = pn[i, j] > .56 and rng.random() < .75; r = rng.uniform(2.6, 4.6) if pine else rng.uniform(1.5, 2.9); c = (int(e // 5), int(z // 5))
    if any((e - q[0]) ** 2 + (z - q[1]) ** 2 < ((r + q[2]) * .62) ** 2 for a in (-1, 0, 1) for b in (-1, 0, 1) for q in cells.get((c[0] + a, c[1] + b), [])): continue
    cells.setdefault(c, []).append((e, z, r)); keep.append((round((-(e - 700) / 2 + 1000) * 20), round((-(z - 150) / 2 + 1000) * 20), round(r * 100), int(pine) * 1000 + int(rng.random() * 999)))
raw = pack(hf) + pack(hn2) + np.array(keep, '<u2').tobytes(); import base64; json.dump({'format': 'zlib, uint16 heights and trees, base64', 'data': base64.b64encode(zlib.compress(raw, 9)).decode()}, open(os.path.join(OUT, 'world.json'), 'w')); print('trees', len(keep), 'world.json', os.path.getsize(os.path.join(OUT, 'world.json')) // 1024, 'KB')
# seamless canopy tile for close views of the far forest and for leaf texture
n = 512; mk = np.ones((n, n), np.uint8); r_ = np.random.default_rng(5); q = r_.integers(0, n, (260, 2)); mk[q[:, 0], q[:, 1]] = 0; t = np.tile(mk, (3, 3)); dd = cv2.distanceTransform(t, cv2.DIST_L2, 5); dd = cv2.GaussianBlur(dd, (0, 0), 3) / 26
g = np.tile(cv2.resize(r_.random((128, 128), np.float32), (n, n), interpolation=cv2.INTER_LINEAR), (3, 3)); leaf = np.clip(1.12 - dd ** 2 * .7 + cv2.Sobel(dd, cv2.CV_32F, 0, 1, ksize=5) * -.12 + (g - .5) * .34, .2, 1.35)[n:2 * n, n:2 * n]
cv2.imwrite(os.path.join(OUT, 'leaf.webp'), np.clip(leaf * 190, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 70])

# signed shore distance near the village for crisp water: 1 m
sw, sh = 1024, 512; SF = (380., -140., 1404., 372.); sl = raster(land, SF, sw, sh) > .5
hn = cv2.remap(hgt, *[a.astype(np.float32) for a in ((grid(SF, sw, sh)[0] - FB[0]) / m - .5, (grid(SF, sw, sh)[1] - FB[1]) / m - .5)], cv2.INTER_LINEAR)
dep = np.where(sl, 0, np.clip(-hn, .15, 20)); cv2.imwrite(os.path.join(OUT, 'depth.png'), np.clip(cv2.GaussianBlur(dep.astype(np.float32), (0, 0), .8) * 12.75, 0, 255).astype(np.uint8)[::-1, ::-1])
hd = cv2.resize(np.clip(-hgt, 0, 20) * 12.75, (1024, 967)).astype(np.uint8)[::-1, ::-1]; cv2.imwrite(os.path.join(OUT, 'depthfar.png'), hd)

# ---------- vector data for the game ----------
G = lambda x, z: [round(-(x - 700) / 2, 2), round(-(z - 150) / 2, 2)]
strip = land.intersection(villageCoast.buffer(15.5, cap_style=2)).intersection(box(556, -60, 1216, 330)); strip = max(getattr(strip, 'geoms', [strip]), key=lambda g: g.area).simplify(.35)
tris = [t for t in constrained_delaunay_triangles(strip).geoms]; quay = [c for t in tris for q in list(t.exterior.coords)[:3] for c in G(q[0], q[1])]
wall = [c for q in strip.exterior.coords for c in G(q[0], q[1])]
bl = []
for b in B:
    e, s, w, d, a, f, lv = (b + [0])[:7]; r = rect(b); hs_ = [hAt(x, z) for x, z in list(r.exterior.coords)[:4]] + [hAt(e, s)]; x, z = G(e, s)
    shore = villageCoast.distance(Point(e, s)); q = villageCoast.interpolate(villageCoast.project(Point(e, s))); 
    bl.append([x, z, round(w / 2, 2), round(d / 2, 2), round(a, 0), round(max(min(hs_), .9) / 2, 2), round(max(hs_) / 2, 2), round(shore / 2, 1), *G(q.x, q.y)])
prom = villageCoast.parallel_offset(7.5, 'left', join_style=1); prom = max(getattr(prom, 'geoms', [prom]), key=lambda g: g.length)
if not land.contains(prom.interpolate(.5, True)): prom = villageCoast.parallel_offset(7.5, 'right', join_style=1); prom = max(getattr(prom, 'geoms', [prom]), key=lambda g: g.length)
street = np.vstack([p for p in sel('Wresi') if len(p) > 10][:1]); street = LineString(street[street[:, 0] < 1230]).simplify(.5); path = [G(*street.interpolate(t, True).coords[0]) for t in np.linspace(0, 1, 90)]
quayLine = [G(*villageCoast.simplify(1).interpolate(t).coords[0]) for t in np.arange(0, villageCoast.simplify(1).length, 6)]
prim = [[G(*q) for q in p] for p in sel('Wprim') if near] if False else []
data = dict(far=[-(FB[2] - 700) / 2, -(FB[3] - 150) / 2, (FB[2] - FB[0]) / 2, (FB[3] - FB[1]) / 2], near=[-(FA[2] - 700) / 2, -(FA[3] - 150) / 2, (FA[2] - FA[0]) / 2, (FA[3] - FA[1]) / 2], shore=[-(SF[2] - 700) / 2, -(SF[3] - 150) / 2, (SF[2] - SF[0]) / 2, (SF[3] - SF[1]) / 2], quay=quay, wall=wall, houses=bl, street=path, coast=quayLine)
open(os.path.join(ROOT, 'src/world/mapdata.js'), 'w').write('/* Generated by tools/map/bake.py. Map data (c) OpenStreetMap contributors (ODbL). */\nexport const MAP = ' + json.dumps(data, separators=(',', ':')) + ';\n')
print('quay tris', len(tris), 'houses', len(bl), 'mapdata KB', os.path.getsize(os.path.join(ROOT, 'src/world/mapdata.js')) // 1024)
