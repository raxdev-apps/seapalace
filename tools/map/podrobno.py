#!/usr/bin/env python3
"""Close-up materials of the 3D village, made from Poly Haven assets (CC0, polyhaven.com).
python3 tools/map/podrobno.py  -> poskus/tex/{les,les_n,omet,omet_n,blago,zelenje}.webp"""
import cv2, numpy as np, os, json, urllib.request
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../../poskus/tex'); C = '/tmp/ph/pd'; os.makedirs(C, exist_ok=True); R = np.random.default_rng(7)
def url(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'SeaPalace build'}), timeout=60).read()
def get(k, *names):
    f = f'{C}/{k}_{names[0]}.png'
    if not os.path.exists(f):
        j = json.loads(url('https://api.polyhaven.com/files/' + k)); n = next(n for n in names if n in j); d = j[n]['1k']; open(f, 'wb').write(url(d['png' if names[0] != 'Diffuse' and 'png' in d else 'jpg']['url']))
    return cv2.imread(f).astype(np.float32) / 255
diff = lambda k: get(k, 'Diffuse'); nor = lambda k: get(k, 'nor_gl')
def ravno(a, sat, con, lum, s=150):
    p = 400; w = cv2.copyMakeBorder(a, p, p, p, p, cv2.BORDER_WRAP); low = cv2.GaussianBlur(w, (0, 0), s)[p:-p, p:-p]; t = a / np.maximum(low, .02); g = t.mean(2, keepdims=True); t = g + (t - g) * sat; return np.clip((1 + (t - 1) * con) * lum, 0, 1)
def sh(n, a, q=82): f = f'{OUT}/{n}.webp'; cv2.imwrite(f, np.clip(a * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); print(n, a.shape, os.path.getsize(f) // 1024, 'KB')
def normala(h, k): gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3) * k; gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3) * k; n = np.dstack([np.ones_like(h), gy, -gx]); n /= np.linalg.norm(n, axis=2, keepdims=True); return n * .5 + .5   # BGR
# ---- omet (tudi površina kamnitih plošč na rivi)
sh('omet', ravno(diff('yellow_plaster'), .2, .62, .82)); sh('omet_n', nor('yellow_plaster'), 80)
# ---- les: polkno | vrata | deske   (256 | 512 | 256) x 1024
A = np.zeros((1024, 1024), np.float32) + .8; Z = np.zeros((1024, 1024), np.float32); yy, xx = np.mgrid[0:1024, 0:1024].astype(np.float32)
bar = cv2.rotate(ravno(diff('green_rough_planks'), 0, .8, .8).mean(2), cv2.ROTATE_90_CLOCKWISE); vz = ravno(diff('weathered_planks'), 0, 1.0, .72).mean(2); barva = lambda w, h, x=0, y=0: np.clip(.8 + (np.roll(bar, (y, x), (0, 1))[:h, :w] - .8) * .22 + (np.roll(vz, (x, y), (0, 1))[:h, :w] - .72) * .35, 0, 1)
def okvir(x, y, w, h, c, z): A[y:y + h, x:x + w] = barva(w, h, x * 3 + y, y) * c; Z[y:y + h, x:x + w] = z
def rob(x, y, w, h, t=5, k=.45):   # senca ob robu poglobljenega polja
    m = np.minimum.reduce([xx - x, yy - y, x + w - xx, y + h - yy]); s = (m >= 0) & (m < t * 2); A[s] *= (1 - k * np.exp(-m[s] / t))
okvir(0, 0, 256, 1024, 1.0, 1.0)
for y0, y1 in ((40, 500), (530, 984)):
    n = 13; hh = (y1 - y0) / n; X0, X1 = 36, 220; f = ((yy - y0) % hh) / hh; m = (yy >= y0) & (yy < y1) & (xx >= X0) & (xx < X1); L = (.34 + .74 * np.clip(f * 1.5, 0, 1)) * np.where(f > .93, .75, 1); G = np.tile(barva(1024, 1024, 77, 31), 1); A[m] = (G * L)[m]; Z[m] = (.1 + .8 * f)[m]; rob(X0, y0, X1 - X0, y1 - y0, 4, .5)
for y in (120, 900):
    for x in (0, 1): A[y - 9:y + 9, 0:64] = .18; Z[y - 9:y + 9, 0:64] = 1.25
A[:, :4] *= .6; A[:, 252:256] *= .6; A[:5, :256] *= .7; A[1016:, :256] *= .6
okvir(256, 0, 512, 1024, .96, 1.0)
for x, y, w, h in ((300, 50, 190, 330), (534, 50, 190, 330), (300, 430, 190, 200), (534, 430, 190, 200), (300, 680, 190, 290), (534, 680, 190, 290)): okvir(x, y, w, h, .80, .55); rob(x, y, w, h, 7, .6); okvir(x + 26, y + 26, w - 52, h - 52, 1.0, .95); rob(x + 24, y + 24, w - 48, h - 48, 3, .35)
A[:, 509:515] = .14; Z[:, 509:515] = 0; A[980:, 256:768] *= np.linspace(1, .55, 44)[:, None]
cv2.circle(A, (490, 655), 9, .10, -1); cv2.circle(Z, (490, 655), 9, 1.6, -1); A[648:662, 446:490] = .12; Z[648:662, 446:490] = 1.7
A[:, 768:] = cv2.resize(vz, (512, 1024))[:, :256]; Z[:, 768:] = cv2.GaussianBlur(A[:, 768:], (0, 0), 1.2)
toplo = np.dstack([A * .97, A * .99, np.clip(A * 1.01, 0, 1)]); sh('les', toplo, 84); sh('les_n', normala(cv2.GaussianBlur(Z + A * .25, (0, 0), .9), 1.6), 84)
# ---- blago: karo | platno z gubami
g = cv2.resize(diff('gingham_check'), (512, 512), interpolation=cv2.INTER_AREA).mean(2); g = np.clip((g - g.min()) / (g.max() - g.min()), 0, 1); y, x = np.mgrid[0:512, 0:512].astype(np.float32) / 512; f = .86 + .07 * np.sin(x * 21 + np.sin(y * 5) * 1.6) + .05 * np.sin(x * 47 + 2 + np.sin(y * 7) * 1.1); sh('blago', np.dstack([np.hstack([.34 + .66 * g, f])] * 3), 80)
# ---- zelenje: štiri vejice 512 x 512
def lističi(k, alfa, mn=900):
    a = diff(k); m = (get(k, *alfa).mean(2) > .5).astype(np.uint8); n, lb, st, _ = cv2.connectedComponentsWithStats(m); o = []
    for i in range(1, n):
        X, Y, W, Hh, s = st[i]
        if s < mn or s > 160000: continue
        q = (lb[Y:Y + Hh, X:X + W] == i); c = a[Y:Y + Hh, X:X + W]; hs = cv2.cvtColor((c * 255).astype(np.uint8), cv2.COLOR_BGR2HSV)[q].mean(0); r = cv2.minAreaRect(np.argwhere(q)[:, ::-1].astype(np.float32)); o.append(dict(c=c, m=q.astype(np.float32), h=hs[0], s=hs[1], fill=s / max(1, r[1][0] * r[1][1]), ar=max(r[1]) / max(1, min(r[1])), n=s, k=[X, Y, W, Hh]))
    return o
P = lističi('periwinkle_plant', ('opacity', 'Alpha')); cvet = [p for p in P if p['h'] > 135]; list_ = [p for p in P if 30 < p['h'] < 60 and p['ar'] < 3.6 and p['fill'] > .55]; S = [p for p in lističi('searsia_lucida', ('Alpha', 'opacity'), 1500) if 25 < p['h'] < 70 and p['ar'] < 3.2 and p['fill'] > .55]; T = [p for p in lističi('shrub_03', ('Alpha', 'opacity'), 4000) if 22 < p['h'] < 60 and p['ar'] < 1.7 and p['fill'] > .5]
print('cvet', len(cvet), 'list', len(list_), len(S), len(T))
def polozi(I, al, p, x, y, vel, kot, sv, bar=None):
    c = p['c']; h, w = p['m'].shape; s = vel / max(h, w); Mx = cv2.getRotationMatrix2D((w / 2, h / 2), kot, s); Mx[:, 2] += [x - w / 2, y - h / 2]; hs = I.shape[0]; m = cv2.warpAffine(p['m'], Mx, (hs, hs), flags=cv2.INTER_AREA); q = cv2.warpAffine(c, Mx, (hs, hs), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    if bar is not None: L = q.mean(2, keepdims=True); q = np.clip(L * 1.7, 0, 1.25) * np.array(bar[::-1], np.float32)
    sn = cv2.GaussianBlur(np.roll(m, (5, 3), (0, 1)), (0, 0), 6); I *= (1 - .42 * sn * (1 - m))[..., None]; m = m[..., None]; I[:] = I * (1 - m) + np.clip(q * sv, 0, 1) * m; al[:] = np.maximum(al, m[..., 0])
def vejica(nl, nc, L, vl, vc, bar, zel=(1, 1), rad=.40, listb=None):
    I = np.zeros((512, 512, 3), np.float32); al = np.zeros((512, 512), np.float32); kje = lambda k: (lambda a, r: (256 + np.cos(a) * r * 512, 256 + np.sin(a) * r * 512, a))(R.random() * 6.283, np.sqrt(R.random()) * k)
    for i in range(nl): x, y, a = kje(rad); polozi(I, al, L[R.integers(len(L))], x, y, vl * (.7 + R.random() * .6), R.random() * 360, (.55 + .6 * i / nl) * (.85 + .3 * R.random()), listb)
    if nc:
        gr = [kje(rad * .86) for _ in range(max(1, nc // 7))]
        for i in range(nc): x, y, _ = gr[i % len(gr)]; q = R.normal(0, 26, 2); polozi(I, al, cvet[R.integers(len(cvet))], x + q[0], y + q[1], vc * (.75 + R.random() * .5), R.random() * 360, .72 + .4 * i / nc, bar)
    a = np.clip(al, 0, 1); d = (a > .5).astype(np.float32); w = d.copy(); J = I * d[..., None]
    for s in (3, 9, 30, 90): b = cv2.GaussianBlur(J, (0, 0), s); k = cv2.GaussianBlur(w, (0, 0), s); fill = b / np.maximum(k, 1e-4)[..., None]; e = (w < .01) & (k > .01); J[e] = fill[e]; w[e] = 1
    return np.dstack([np.where(d[..., None] > 0, I, J), a])
listi = S or list_
bugenvilija = vejica(46, 120, list_, 96, 66, (.86, .10, .46)); zelena = vejica(120, 0, listi, 92, 0, None, listb=(.42, .56, .24)); pelargonija = vejica(74, 84, T or list_, 104, 44, (.92, .13, .10), listb=(.36, .55, .22)); trta = vejica(56, 0, T or list_, 128, 0, None, rad=.36, listb=(.46, .60, .22))
sh('zelenje', np.vstack([np.hstack([bugenvilija, zelena]), np.hstack([pelargonija, trta])]), 82)
