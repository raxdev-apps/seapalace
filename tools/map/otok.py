"""Celoten otok za pogled od zgoraj v zalivu -> map/otok.json. Isti podatki kot 3D vožnja: OSM obala in ceste, SRTM višine.
Vhod: poskus/otok/visine.png, raba.png, obzorje.png, poskus/{otok,rute,mreza,data}.json, OSM poskus/orodja/otok/map_2.gz. (c) OpenStreetMap contributors (ODbL)."""
import os, json, zlib, base64, numpy as np, cv2
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; PO = ROOT / 'poskus'; os.chdir(PO / 'orodja/otok')
pot = open('pot.py').read().split("if __name__")[0]; exec('\n'.join(l for l in pot.split('\n') if not l.startswith('G=')))
exec(open('bake.py').read().split('\n', 1)[1].split("# Pelješac")[0]); os.chdir(ROOT)   # P, lakes, isl, land (4 m), X0, Y1, S, w, hh
vis = cv2.imread(str(PO / 'otok/visine.png')); H = (vis[:, :, 2].astype(np.float32) * 256 + vis[:, :, 1]) / 5 - 80
u8 = land.astype(np.uint8); sd = cv2.distanceTransform(u8, cv2.DIST_L2, 5) * F - cv2.distanceTransform(1 - u8, cv2.DIST_L2, 5) * F; sd = cv2.resize(sd, (w, hh), interpolation=cv2.INTER_AREA)
D = -np.clip(-sd * .2 + np.clip(-sd - 14, 0, None) * .3, .15, 30)
bad = (H > .2) & (sd < -10); lb, n = label(bad); c = np.bincount(lb.ravel()); big = np.isin(lb, [k for k in range(1, n + 1) if c[k] > 60]); print('lažno kopno v morju', big.sum())
# isti popravek za 3D vožnjo: samo lažne plošče v morju ob otoku (ne celina)
near_isl = cv2.distanceTransform((~cv2.resize(ras(P[:40]), (w, hh), interpolation=cv2.INTER_AREA).astype(bool)).astype(np.uint8), cv2.DIST_L2, 5) * S < 1500
fix = np.isin(lb, np.unique(lb[big & near_isl & (np.arange(hh)[:, None] > 120)])) & big; XX_ = X0 + (np.arange(w) + .5) * S; fix &= ~((XX_ > 21500) & (np.arange(hh)[:, None] < 440)); print('popravek vožnje, celic', fix.sum())
D6 = -np.clip(-sd * .2 + np.clip(-sd - 14, 0, None) * .3, .15, 60); XQ, ZQ = np.meshgrid(XX_, -Y1 + (np.arange(hh) + .5) * S); fix |= (sd < -12) & ~((XQ > 20000) & (ZQ < 2600)) & (H > D6 + .6)   # tudi plitvina okoli nekdanjih plošč
q = np.round((np.where(fix, D6, H) + 80) * 5).astype(np.uint16); cv2.imwrite(str(PO / 'otok/visine.png'), np.dstack([np.zeros_like(q), q & 255, q >> 8]).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 9])
A = np.where(sd > 0, np.maximum(H, .3 + np.clip(sd, 0, None) * .07), D); A = np.clip(A, -30, 600)
raba = np.round(cv2.imread(str(PO / 'otok/raba.png'), 0) / 40).astype(np.uint8); raba[sd < -40] = 0
hz = cv2.imread(str(PO / 'otok/obzorje.png')); hz = (hz[:, :, 2].astype(np.float32) * 256 + hz[:, :, 1]) / 5 - 80; O_ = json.load(open(PO / 'otok.json')); hx, hy, hs = O_['c'][:3]
gx_, gz_ = np.meshgrid(hx + (np.arange(hz.shape[1]) + .5) * hs, hy + (np.arange(hz.shape[0]) + .5) * hs)   # celina in sosednji otoki; ta otok izrežemo
own = cv2.dilate(cv2.resize(ras(P), (w, hh), interpolation=cv2.INTER_AREA), np.ones((41, 41))) > 0; ix = ((gx_ - X0) / S).astype(int); iy = ((gz_ + Y1) / S).astype(int); ok = (ix >= 0) & (iy >= 0) & (ix < w) & (iy < hh); hz[ok & own[np.clip(iy, 0, hh - 1), np.clip(ix, 0, w - 1)]] = -30
hz[hz < 70] = -30; lb, n = label(hz > 0); c = np.bincount(lb.ravel()); hz[np.isin(lb, np.where(c < 90)[0])] = -30; hz = np.where(hz > 0, hz - 62, hz); cv2.imwrite('/tmp/hz.png', np.clip(hz, 0, 255).astype(np.uint8))
def planes(a, k): q = np.round(a * k).astype(np.int64); d = np.diff(q, axis=1, prepend=0) & 65535; return (d & 255).astype(np.uint8).tobytes() + (d >> 8).astype(np.uint8).tobytes()
raw = planes(A + 40, 5) + np.diff(raba.astype(int), axis=1, prepend=0).astype(np.uint8).tobytes() + planes(hz + 40, 1)
# ceste: 0 glavna, 1 krajevna, 2 kolovoz ali pot
def dec(P): a = np.frombuffer(base64.b64decode(P['d']), '<i2').reshape(-1, 3).astype(float); return np.c_[P['o'][0] + np.cumsum(a[:, 0]), P['o'][1] + np.cumsum(a[:, 1])] / 100
ru = json.load(open(PO / 'rute.json')); mr = json.load(open(PO / 'mreza.json')); da = json.load(open(PO / 'data.json')); LI = []
jama = np.array(O_['path'])[:, :2]; T1, T2 = O_['tip'][1][0], O_['tip'][2][0]
LI += [[0, jama[:T1]], [2, jama[T1 - 1:]], [0, np.array([p[:2] for p in ru['do']['path']])], [1, np.array([p[:2] for p in ru['krog']['path']])]]
for k, v in mr['poti'].items(): b = {'most': np.array([p[:2] for p in ru['do']['path']]), 'jama': jama}.get(v['base']); b = b if b is not None else LI[-1][1]; LI.append([0, np.vstack([b[v['n'] - 2:v['n']], dec(v['P'])])])
for s in mr['strani']: LI.append([1 if s['t'] == 5 else 2, dec(s['P'])])
def simp(p): return cv2.approxPolyDP(np.float32(p).reshape(-1, 1, 2), 1.0, False).reshape(-1, 2)
roads = []; npt = 0
for t, p in LI: q = np.round(simp(p)).astype(int); d = np.diff(q, axis=0, prepend=0); roads.append([t] + d.ravel().tolist()); npt += len(q)
houses = [[round(a[0]), round(a[1]), round(a[2], 1), round(a[3], 1), round(a[4], 2), a[5]] for a in O_['h']]
velike = [[round(c[0]), round(c[1]), n, [[round(x), round(z)] for x, z in p]] for c, n, p in mr['velike']]
samo = [[b['k'], [[round(x, 1), round(z, 1)] for x, z in b['p']]] for b in da['b'] if b['k'] in ('yes', 'church', 'tower', 'monastery')]
z = zlib.compress(raw, 9); json.dump({'g': [X0, -Y1, S, w, hh], 'c': O_['c'], 'data': base64.b64encode(z).decode(), 'roads': roads, 'houses': houses, 'samo': samo, 'velike': velike}, open(ROOT / 'map/otok.json', 'w'), separators=(',', ':'))
print('točk cest', npt, 'hiš', len(houses), 'KB', os.path.getsize(ROOT / 'map/otok.json') // 1024, 'stisnjeno', len(z) // 1024)
m = np.dstack([(A > 0) * 110 + np.clip(cv2.Sobel(A, cv2.CV_32F, 1, 1), -60, 60)] * 3).clip(0, 255).astype(np.uint8)
for t, p in LI[::-1]: cv2.polylines(m, [np.int32((np.array(p) - [X0, -Y1]) / S)], False, [(0, 220, 255), (255, 255, 255), (90, 140, 200)][t], 2 if t == 0 else 1)
cv2.imwrite('/tmp/ot2.png', m)
