#!/usr/bin/env python3
"""Every sound of the 3D island, computed from scratch (no recordings). python3 tools/zvok/zvok.py -> poskus/zvok/{zvok.mp3,zvok.json}
Loops are periodic by construction and carry a wrapped margin, so the encoder delay cannot make them click."""
import numpy as np, json, os, subprocess, sys
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR = 32000; R = np.random.default_rng(21); H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../../poskus/zvok'); os.makedirs(OUT, exist_ok=True); T = 2 * np.pi
t_ = lambda d: np.arange(int(d * SR)) / SR
def sum_(d, tocke):   # periodičen šum; tocke: [(Hz, dB)]
    n = int(d * SR); f = np.fft.rfftfreq(n, 1 / SR); g = 10 ** (np.interp(np.log2(np.maximum(f, 8)), [np.log2(a) for a, _ in tocke], [b for _, b in tocke]) / 20); X = g * np.exp(1j * R.random(len(f)) * T); X[0] = 0; y = np.fft.irfft(X, n); return y / np.std(y)
def pas(x, a, b, o=2): return sosfilt(butter(o, [a, min(b, SR * .49)], 'band', fs=SR, output='sos'), x)
def nizko(x, a, o=2): return sosfilt(butter(o, a, 'low', fs=SR, output='sos'), x)
def dodaj(y, x, i, k=1., krog=True):
    i = int(i); n = len(y)
    if krog: np.add.at(y, (i + np.arange(len(x))) % n, x * k)
    else: m = min(len(x), n - i); y[i:i + m] += x[:m] * k
def dvig(n, a, r): e = np.ones(n); a = min(int(a * SR), n); r = min(int(r * SR), n); e[:a] *= np.sin(np.linspace(0, np.pi / 2, a)) ** 2; e[n - r:] *= np.cos(np.linspace(0, np.pi / 2, r)) ** 2; return e
def gibanje(d, k, lo=0., hi=1., ost=1.):  # počasna periodična krivulja iz k najnižjih nihajev
    n = int(d * SR); t = np.arange(n) / n; y = sum(np.sin(T * (i * t + R.random())) / i ** .5 for i in range(1, k + 1)); y = (y - y.min()) / np.ptp(y); return lo + (hi - lo) * y ** ost
def mehur(f, d, r=.25): t = t_(d * 5); return np.sin(T * (f * t + f * r * t * t / (2 * d))) * np.exp(-t / d) * np.minimum(1, t * 900)
def prostor(x, d=.6, k=.2, svet=3500): n = int(d * SR); ir = R.standard_normal(n) * np.exp(-np.arange(n) / (n / 5.5)); ir = nizko(ir, svet); ir /= np.sqrt((ir ** 2).sum()); y = np.concatenate([x, np.zeros(n)]); return y + fftconvolve(y, ir)[:len(y)] * k
def ton(f, tf=None): return np.sin(T * np.cumsum(f) / SR)

Z, zanke = {}, {}
# ---- morje na obali: štirje različni valovi, umik po prodnikih
def morje(d=16):
    n = int(d * SR); y = sum_(d, [(20, -30), (60, -6), (160, 0), (500, -12), (2000, -30), (9000, -50)]) * .20; siv = sum_(d, [(60, -12), (250, 0), (900, -3), (3000, -12), (9000, -30)]); pen = sum_(d, [(400, -40), (1500, -8), (4000, 0), (9000, -7), (15000, -20)]); g1, g2 = np.zeros(n), np.zeros(n)
    for c, k in ((1.2, 1.), (5.4, .72), (8.9, .95), (13.0, .62)):
        t = t_(6.2); e = np.where(t < 1.5, (t / 1.5) ** 2.4, np.exp(-(t - 1.5) / .75)); dodaj(g1, e, c * SR, k); e2 = np.where(t < 1.62, np.clip((t - 1.0) / .62, 0, 1) ** 2, np.exp(-(t - 1.62) / 1.25)); dodaj(g2, e2, c * SR, k)
    y += siv * g1 * .55 + pen * g2 * .20
    for _ in range(620):
        i = R.integers(n); dodaj(y, mehur(700 + R.random() ** 2 * 3600, .0025 + R.random() * .005), i, .20 * g2[i] * R.random())
    return y
# ---- voda ob zidu in trupu: drobno pljuskanje
def pljusk(k=1.):
    d = .7; y = np.zeros(int(d * SR)); s = pas(R.standard_normal(len(y)), 500, 4200) * np.exp(-t_(d) / .09) * np.minimum(1, t_(d) * 60); y += s * .30
    for _ in range(int(16 + 14 * k)): dodaj(y, mehur(260 + R.random() ** 1.6 * 1500, .008 + R.random() * .022, .5), abs(R.normal(.06, .10)) * SR, .30 * R.random(), False)
    return y * dvig(len(y), .004, .2)
def voda(d=12):
    y = sum_(d, [(30, -20), (120, 0), (400, -14), (2000, -34), (9000, -56)]) * .10 * gibanje(d, 5, .5, 1)
    for _ in range(26): dodaj(y, pljusk(R.random()), R.integers(len(y)), .25 + .75 * R.random() ** 2)
    return y
# ---- veter v iglicah
veter = lambda d=14: sum_(d, [(40, -26), (200, -10), (600, -1), (1100, 0), (2600, -7), (7000, -24), (15000, -44)]) * gibanje(d, 6, .22, 1, 1.5)
# ---- škržati: posamezniki z nihajočim cvrčanjem in zbor v ozadju
def skrzati(d=8):
    n = int(d * SR); t = np.arange(n) / SR; y = sum_(d, [(2000, -50), (3600, -12), (4700, 0), (6200, -5), (8500, -16), (13000, -40)]) * .10 * gibanje(d, 4, .6, 1)
    for j in range(11):
        c = round((4.1 + R.random() * 1.5) * d) / d; f = 4200 + R.random() * 1500; nos = sum_(d, [(f * .6, -40), (f * .88, -7), (f, 0), (f * 1.2, -6), (f * 1.9, -34)]); ph = (t * c + R.random()) % 1; e = np.clip(ph / .10, 0, 1) * np.clip((.66 - ph) / .14, 0, 1); p = round((95 + R.random() * 60) * d) / d; y += nos * e * (.35 + .65 * np.clip(np.sin(T * p * t), 0, 1)) * (.05 + .22 * R.random() ** 2.5)
    return y
def cricki(d=8):
    n = int(d * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for j in range(7):
        c = round((1.7 + R.random() * 1.3) * d) / d; f = 3900 + R.random() * 900; ph = ((t * c + R.random()) % 1) / c; e = sum(np.clip(1 - np.abs((ph - .02 - k * .036) / .013), 0, 1) for k in range(3 + j % 2)); y += np.sin(T * round(f * d) / d * t) * e * (.10 + .5 * R.random() ** 2)
    return y + sum_(d, [(100, -30), (4000, -10), (5200, -6), (8000, -30)]) * .012
# ---- glasovi v konobi: sedem ljudi, nobene besede ni mogoče razbrati
def govor(d=14):
    n = int(d * SR); y = np.zeros(n); V = [(730, 1090), (530, 1840), (390, 1990), (570, 840), (440, 1020), (300, 870), (660, 1720)]
    for j in range(7):
        zen = j % 2; f0 = (190 + R.random() * 40) if zen else (105 + R.random() * 30); i = R.random() * 1.5; g = .4 + .6 * R.random()
        while i < d:
            for _ in range(R.integers(4, 13)):
                l = .10 + R.random() * .13; m = int(l * SR); f = f0 * (1 + .16 * np.sin(i * 1.7 + j) + R.normal(0, .06)) * np.linspace(1.05, .94, m); p = np.cumsum(f) / SR; b = ((p % 1) < .42) * np.sin(np.pi * (p % 1) / .42) - .3 + R.standard_normal(m) * .05; a, c = V[R.integers(len(V))]; k = 1.15 if zen else 1.; s = pas(b, a * k * .85, a * k * 1.18) + .55 * pas(b, c * k * .9, c * k * 1.12) + .10 * pas(b, 2400, 3100)
                dodaj(y, s * np.sin(np.linspace(0, np.pi, m)) ** .7, i * SR, g); i += l * (.95 + .2 * R.random())
                if R.random() < .4: dodaj(y, pas(R.standard_normal(int(.05 * SR)), 2500, 6500) * np.hanning(int(.05 * SR)), i * SR, .05 * g); i += .04
            i += .3 + R.random() ** 2 * 2.6
    w = prostor(np.concatenate([y, y[:SR]]), .9, .55, 2600)[SR // 2:SR // 2 + n]; return np.roll(nizko(w, 3200), 0)
def krizno(y, m=.5): k = int(m * SR); n = len(y) - k; w = np.linspace(0, 1, k); z = y[:n].copy(); z[:k] = y[:k] * np.sqrt(w) + y[n:] * np.sqrt(1 - w); return z
# ---- motorji in premikanje
def dizel(d=4):
    n = int(d * SR); y = np.zeros(n); c = 22
    for i in range(int(c * d)):
        u = t_(.09); b = np.exp(-u / .010) * np.sin(T * 78 * u) + .55 * np.exp(-u / .013) * np.sin(T * 168 * u + .5) + .22 * np.exp(-u / .008) * np.sin(T * 420 * u) + .10 * np.exp(-u / .005) * R.standard_normal(len(u)); dodaj(y, b, (i + R.normal(0, .025)) / c * SR, (1.1, .8, .95, .75)[i % 4] * (1 + R.normal(0, .06)))
    return y + sum_(d, [(60, -8), (200, -4), (900, -14), (4000, -34)]) * .05
premec = lambda d=8: sum_(d, [(60, -16), (250, -4), (900, 0), (2600, -5), (7000, -16), (15000, -34)]) * gibanje(d, 14, .55, 1)
def kolesa(d=6):
    y = sum_(d, [(60, -14), (220, -2), (520, 0), (1300, -9), (4000, -24), (12000, -46)]) * .5
    for _ in range(420): dodaj(y, pas(R.standard_normal(260), 1200, 5200) * np.exp(-np.arange(260) / 40), R.integers(len(y)), .8 * R.random() ** 3)
    return y
def dez(d=10):
    y = sum_(d, [(200, -22), (900, -9), (3000, -1), (6500, 0), (13000, -9)]) * .30
    for _ in range(1500): f = 1100 + R.random() ** 2 * 5200; dodaj(y, mehur(f, .0012 + R.random() * .003, .1), R.integers(len(y)), 1.5 * R.random() ** 3)
    return y
for n_, y in (('morje', morje()), ('voda', voda()), ('veter', veter()), ('skrzati', skrzati()), ('cricki', cricki()), ('govor', krizno(govor(12.5))), ('dizel', dizel()), ('premec', premec()), ('kolesa', kolesa()), ('dez', dez())): zanke[n_] = y

# ---- galebi: krik z visokim vzponom in padcem, bogat z alikvoti
def krik(d, f0, vrh, konec, hr=.35):
    t = t_(d); u = t / d; f = np.interp(u, [0, .16, .42, 1], [f0, vrh, vrh * .93, konec]) * (1 + .012 * np.sin(T * 27 * t)); p = np.cumsum(f) / SR; y = sum(a * np.sin(T * k * p + k) for k, a in ((1, .5), (2, 1.), (3, .75), (4, .42), (5, .22), (6, .12), (7, .06)) if vrh * k < SR * .47); y *= 1 - hr * (.5 + .5 * np.sin(T * 74 * t)); y += pas(R.standard_normal(len(t)), 1800, 5200) * .22; return y * np.interp(u, [0, .06, .3, .8, 1], [0, 1, .9, .55, 0])
def niz(L, d): y = np.zeros(int(d * SR)); [dodaj(y, x, i * SR, k, False) for i, x, k in L]; return prostor(y, .8, .16, 4200)
Z['galeb0'] = niz([(.0, krik(.42, 760, 1240, 700), 1)], .5); Z['galeb1'] = niz([(i * .31, krik(.26, 820 - i * 12, 1330 - i * 28, 760), .95 - i * .09) for i in range(6)], 2.2)
Z['galeb2'] = niz([(0, krik(.62, 640, 1080, 560, .5), .9), (.78, krik(.50, 660, 1120, 600, .5), .8)], 1.4); Z['galeb3'] = niz([(i * .17, krik(.12, 700, 980, 720, .6), .7) for i in range(4)], .8)
# ---- gozdne ptice in čuk
def zvizg(tocke, d, h2=.08): t = t_(d); f = np.interp(t / d, [a for a, _ in tocke], [b for _, b in tocke]); p = np.cumsum(f) / SR; return (np.sin(T * p) + h2 * np.sin(2 * T * p)) * dvig(len(t), .012, .03)
Z['ptic0'] = niz([(i * .30 + (j * .13), zvizg([(0, 3900 - j * 900), (1, 3800 - j * 900)], .10), .8 - j * .15) for i in range(4) for j in range(2)], 1.4)
Z['ptic1'] = niz([(.0, zvizg([(0, 1900), (.4, 2350), (1, 2100)], .26), .8), (.30, zvizg([(0, 2500), (.5, 2050), (1, 2700)], .30), .8), (.66, zvizg([(0, 1750), (1, 1950)], .22), .7), (.95, zvizg([(0, 3400), (.3, 5200), (.6, 3600), (1, 4800)], .20), .3)], 1.4)
Z['ptic2'] = niz([(i * .085, zvizg([(0, 5200 - i * 170), (1, 3700 - i * 130)], .06), .5 + .04 * i) for i in range(11)] + [(.98, zvizg([(0, 2900), (.4, 4100), (1, 2500)], .16), .9)], 1.4)
Z['ptic3'] = niz([(i * .22, zvizg([(0, 4300 + (i % 2) * 500), (.5, 5100), (1, 4400)], .07), .5) for i in range(5)], 1.3)
Z['cuk'] = niz([(0, zvizg([(0, 1255), (.15, 1330), (1, 1265)], .30, .03), .9)], .5)
# ---- steklo, pribor, zvon, vrvi na jambolih
def telo(L, d): t = t_(d); return sum(a * np.sin(T * f * t + R.random() * 6) * np.exp(-t / z) for f, a, z in L)
for i, f in enumerate((2150, 2620, 3080)): x = telo([(f, 1, .22), (f * 1.006, .6, .19), (f * 2.32, .55, .10), (f * 3.1, .2, .05)], .9) * dvig(int(.9 * SR), .0005, .4); x[:60] += R.standard_normal(60) * .5; Z[f'kozarec{i}'] = niz([(0, x, .6), (.045, x[:SR // 4] * dvig(SR // 4, .001, .1), .25)], .9)
for i in range(3): f = 3300 + i * 720; x = telo([(f, 1, .03), (f * 1.47, .8, .022), (f * 2.09, .6, .016), (1250 + i * 130, .5, .018)], .25); Z[f'pribor{i}'] = niz([(0, x, .6), (.07 + .03 * i, x, .35)], .4)
for i in range(2): f = 1180 + i * 260; x = telo([(f, 1, .16), (f * 2.76, .7, .10), (f * 5.4, .35, .05)], .6); Z[f'jambor{i}'] = niz([(0, x, .5), (.21, x, .32), (.37 + i * .08, x, .2)], 1.0)
f = 392; x = telo([(f * .5, .55, 3.0), (f, .8, 2.0), (f * 1.19, .65, 1.6), (f * 1.5, .35, 1.1), (f * 2, 1, 1.2), (f * 2.51, .35, .6), (f * 3.01, .3, .5), (f * 4.17, .22, .3)], 4.6); x[:200] += pas(R.standard_normal(400), 800, 4000)[200:] * .4; Z['zvon'] = nizko(x * dvig(len(x), .002, 1.6), 3400)
for i in range(4): Z[f'pljusk{i}'] = pljusk(.4 + i * .3)
# ---- koraki: peta, podplat, drobci; peto da globok udarec, podlaga značaj
def korak(pod):
    d = .30; n = int(d * SR); t = t_(d); y = np.zeros(n); p = .055 + R.random() * .02; v = 1 + R.normal(0, .1)
    def udar(i, f, z, k): u = t_(z * 6); dodaj(y, np.sin(T * f * u * (1 - u * 1.2)) * np.exp(-u / z), i * SR, k, False)
    if pod == 'kamen': udar(0, 165 * v, .012, .8); udar(p, 210 * v, .008, .35); dodaj(y, pas(R.standard_normal(1400), 1300, 5200) * np.exp(-np.arange(1400) / 170), 0, .55, False); dodaj(y, pas(R.standard_normal(2600), 1800, 6000) * np.exp(-np.arange(2600) / 620), p * SR, .16, False)
    elif pod == 'prod':
        udar(0, 120 * v, .014, .45)
        for _ in range(95): m = 90 + R.integers(160); f = 1500 + R.random() * 3600; dodaj(y, pas(R.standard_normal(m * 2), f, f * 1.9)[m:] * np.exp(-np.arange(m) / (m / 4)), min(.24, abs(R.normal(.045, .055))) * SR, .75 * R.random() ** 2, False)
    elif pod == 'iglice':
        udar(0, 92 * v, .020, .6); s = pas(R.standard_normal(n), 900, 5200) * np.exp(-((t - .06) / .055) ** 2); y += s * .28 * (.5 + .5 * np.abs(nizko(R.standard_normal(n), 60)) * 9)
        if R.random() < .5: dodaj(y, pas(R.standard_normal(300), 1400, 4800) * np.exp(-np.arange(300) / 38), (.03 + R.random() * .08) * SR, .8, False)
    else: udar(0, 138 * v, .030, .8); udar(0, 296 * v, .018, .45); udar(p, 170 * v, .02, .35); dodaj(y, pas(R.standard_normal(900), 700, 2600) * np.exp(-np.arange(900) / 120), 0, .3, False)
    return y * dvig(n, .001, .08)
for q in ('kamen', 'prod', 'iglice', 'les'):
    for i in range(5 if q != 'les' else 3): Z[f'{q}{i}'] = korak(q)

# ---- en sam zvočni trak
M = int(.12 * SR); trak = [np.zeros(int(.05 * SR))]; kje = {}; poz = len(trak[0])
def daj(ime, y, zanka):
    global poz
    n = len(y); c = np.percentile(np.abs(y), 99.8) if zanka else np.abs(y).max(); y = np.tanh(y / c * (.62 if zanka else .85) * 1.05); z = np.concatenate([y[-M:], y, y[:M]]) if zanka else np.concatenate([y, np.zeros(int(.03 * SR))]); kje[ime] = [round((poz + (M if zanka else 0)) / SR, 4), round(n / SR, 4)] + ([1] if zanka else []); trak.append(z); trak.append(np.zeros(int(.05 * SR))); poz += len(z) + int(.05 * SR)
for k, y in zanke.items(): daj(k, y, True)
for k, y in Z.items(): daj(k, y, False)
y = np.concatenate(trak); (y * 32000).astype(np.int16).tofile('/tmp/zvok.raw'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/zvok.raw', '-c:a', 'libmp3lame', '-b:a', '56k', f'{OUT}/zvok.mp3'], check=True); json.dump(kje, open(f'{OUT}/zvok.json', 'w'), separators=(',', ':')); print(round(len(y) / SR, 1), 's', os.path.getsize(f'{OUT}/zvok.mp3') // 1024, 'KB', len(kje))
if len(sys.argv) > 1:
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as p; A = list(zanke.items()) + [(k, Z[k]) for k in ('galeb1', 'galeb2', 'ptic0', 'ptic1', 'ptic2', 'cuk', 'kozarec0', 'zvon', 'kamen0', 'prod0', 'iglice0', 'pljusk1', 'jambor0', 'les0')]; F, X = p.subplots(4, 6, figsize=(20, 11))
    for a, (k, z) in zip(X.flat, A): a.specgram(z / np.abs(z).max(), 512, SR, noverlap=384, vmin=-150, vmax=-40); a.set_title(k); a.set_ylim(0, 10000)
    p.tight_layout(); p.savefig(sys.argv[1], dpi=70)
