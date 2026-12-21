#!/usr/bin/env python3
"""SeaPalace soundtrack, Dalmatian pieces. Original compositions (RAXDEV), no accordion.
serenada: mandolins, nylon guitar, klapa in four parts.  balada: piano, strings, nylon guitar, mandolins.
Usage: python3 tools/music/dalmatia.py OUTDIR"""
import os, random, subprocess, sys, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); TMP = '/tmp/sp-synth'
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', TMP, f'{H}/synth.c', '-lm'], check=True)
GTR, MAN, BAS, _, OO, AH, STR, PNO = range(8); SC = [0, 2, 4, 5, 7, 9, 11]
CH = {'C': (36, (48, 52, 55, 60, 64), (0, 4, 7)), 'F': (41, (41, 53, 57, 60, 65), (5, 9, 0)), 'G7': (43, (43, 50, 55, 59, 65), (7, 11, 2, 5)), 'Am': (45, (45, 52, 57, 60, 64), (9, 0, 4)), 'Dm': (38, (50, 53, 57, 62, 65), (2, 5, 9)), 'E7': (40, (40, 52, 56, 62, 64), (4, 8, 11, 2))}
class Song:
    def __init__(s, q, key, seed): s.q = q; s.key = key; s.t = .3; s.ev = []; s.r = random.Random(seed)
    def add(s, i, m, at, d, v, pan, tr=0, hum=.007): s.ev.append((i, m + s.key, max(0, at + s.r.gauss(0, hum)), d, v * s.r.uniform(.93, 1.07), pan, tr))
    def bars(s, chords, mel, fn, rit=0):
        n = len(chords)
        for b, (c, m) in enumerate(zip(chords, mel)):
            e = s.q / 2 * (1 + rit * max(0, b - n + 3) / 2); notes = []; p = 0
            for tok in m.split():
                d, L = tok.split(':'); L = int(L)
                if d != 'r': notes.append((int(d), p, L))
                p += L
            assert p == 8, (c, m)
            cs = c.split('/'); fn(s, b, [(CH[x], k * 8 // len(cs), 8 // len(cs)) for k, x in enumerate(cs)], notes, e, rit and b == n - 1); s.t += 8 * e
    def render(s, name, title):
        sec = s.t + 3.5; raw = subprocess.run([TMP, str(sec)], input='\n'.join(' '.join(f'{x:.5g}' if isinstance(x, float) else str(x) for x in e) for e in s.ev).encode(), stdout=subprocess.PIPE, check=True).stdout
        x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy(); assert np.isfinite(x).all(); np.save(f'/tmp/mus/{name}.npy', np.array(s.ev))
        x *= .13 / np.sqrt((x ** 2).mean()); x = np.tanh(x * 1.1) / 1.1; k = 44100 * 2; x[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.5
        f = f'{OUT}/{name}.mp3'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', '44100', '-ac', '2', '-i', '-', '-af', 'highpass=f=45,equalizer=f=300:t=q:w=1:g=-1.5,loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '128k', '-metadata', f'title={title}', '-metadata', 'artist=RAXDEV', '-metadata', 'album=SeaPalace', f], input=x.tobytes(), check=True); print(f, len(s.ev), 'notes', round(sec, 1), 's', os.path.getsize(f) // 1024, 'KB')
mid = lambda d, base: base + 12 * (d // 7) + SC[d % 7]
def under(m, tones, lo=3):   # nearest chord tone at least a third below
    for x in range(m - lo, m - 13, -1):
        if x % 12 in tones: return x
def at_chord(cs, p): return [c for c in cs if c[1] <= p][-1][0]
def serenade_guitar(s, cs, e, last, v=1.):
    for (bas, sh, _), p0, L in cs:
        if last: [s.add(GTR, m, s.t + k * .06, 5., .6, -.3) for k, m in enumerate(sh)]; s.add(BAS, bas, s.t, 4., .7, 0.); return
        for k in range(0, L, 4):     # bass, then soft rolled chord: the serenade "um-cha"
            m = bas if (p0 + k) % 8 == 0 or L < 8 else (bas + 7 if bas < 40 else bas - 5); s.add(BAS, m, s.t + (p0 + k) * e, 3.4 * e, .6, 0.); s.add(GTR, m + 12, s.t + (p0 + k) * e, 3 * e, .55 * v, -.3)
            for o, vv in ((2, .42), (3, .26)): [s.add(GTR, x, s.t + (p0 + k + o) * e + j * .014, 1.5 * e if o == 2 else 1. * e, vv * v, -.3, 0, .003) for j, x in enumerate(sh[2:])]
def mandolins(s, cs, notes, e, v=1., low=True):
    for d, p, L in notes:
        m = mid(d, 72); at = s.t + p * e; s.add(MAN, m, at, L * e * .98, .74 * v, .25, int(L >= 2)); s.add(MAN, under(m, at_chord(cs, p)[2]) if L >= 2 else mid(d - 2, 72), at + .01, L * e * .98, .5 * v, .5, int(L >= 2))
        if low and L >= 4: s.add(MAN, under(m, at_chord(cs, p)[2]) - 12, at + .02, L * e * .98, .4 * v, -.05, 1)
def klapa(s, cs, notes, e, kind, v=1.):
    for d, p, L in notes:
        c = at_chord(cs, p); m = mid(d, 60); at = s.t + p * e; T = c[2]; t2 = under(m, T) if L >= 2 else mid(d - 2, 60); dur = L * e * .97
        s.add(kind, m, at, dur, .95 * v, -.12, 0, .012); s.add(kind, t2, at, dur, .75 * v, .16, 0, .014)
        if L >= 2: s.add(kind, under(t2, T), at, dur, .7 * v, .4, 0, .014)
    for (bas, _, _), p0, L in cs: s.add(kind, bas + (12 if bas < 41 else 0), s.t + p0 * e, L * e * .96, .9 * v, -.4, 0, .012)
V = ('C F G7 C C Am Dm/G7 C'.split(), ['2:3 3:1 4:4', '5:3 4:1 3:4', '3:3 4:1 3:2 1:2', '2:6 r:2', '2:3 3:1 4:4', '5:3 6:1 7:4', '5:2 3:2 1:2 -1:2', '0:6 r:2'])
R = ('F C G7 C F C Dm/G7 C'.split(), ['5:6 5:1 6:1', '7:3 6:1 4:4', '4:3 3:1 1:4', '2:8', '3:3 4:1 5:4', '4:3 5:1 4:2 2:2', '3:3 2:1 1:2 -1:2', '0:8'])
s = Song(.90, 0, 3); none = ['r:8'] * 2
s.bars(['C', 'G7'], none, lambda s, b, cs, n, e, l: serenade_guitar(s, cs, e, l))
s.bars(*V, lambda s, b, cs, n, e, l: (serenade_guitar(s, cs, e, l), mandolins(s, cs, n, e)))
def v2(s, b, cs, n, e, l):
    klapa(s, cs, n, e, OO); serenade_guitar(s, cs, e, l, .8)
    if b in (3, 7): [s.add(MAN, m, s.t + (4 + k) * e, e * 1.5, .6, .35) for k, m in enumerate((76, 79, 84, 79))]
s.bars(*V, v2)
s.bars(*R, lambda s, b, cs, n, e, l: (klapa(s, cs, n, e, AH), serenade_guitar(s, cs, e, l, .8), mandolins(s, cs, n, e, .85, False) if b > 3 else None))
s.bars(R[0][4:], R[1][4:], lambda s, b, cs, n, e, l: (klapa(s, cs, n, e, OO, .9), serenade_guitar(s, cs, e, l, .7)), .35)
s.render('serenada', 'Serenada s rive')
# --- ballad, a tone and a half up from C
V2 = ('C Am Dm G7 C F Dm/G7 C'.split(), ['r:2 2:1 3:1 4:3 2:1', '5:6 r:2', 'r:2 3:1 4:1 5:3 3:1', '4:6 r:2', 'r:2 4:1 5:1 7:3 5:1', '5:2 4:2 3:4', '3:2 5:1 4:1 4:2 1:2', '2:6 r:2'])
R2 = ('F G7 C Am Dm G7 C/G7 C'.split(), ['7:4 5:2 7:2', '8:3 7:1 6:4', '7:3 5:1 4:4', '5:6 r:2', '3:2 4:2 5:2 7:2', '6:3 5:1 4:4', '4:3 2:1 1:4', '0:8'])
s = Song(.82, 2, 8)
def band(s, cs, e, last, strg=0., full=False):
    for (bas, sh, T), p0, L in cs:
        at = s.t + p0 * e; hi = sorted(60 + (t % 12) if t < 9 else 48 + t for t in T[:3])
        if last: [s.add(PNO, m, at + k * .07, 4.5, .55, -.1) for k, m in enumerate([bas, bas + 12] + hi)]; s.add(BAS, bas, at, 4., .7, 0.)
        else:
            s.add(BAS, bas, at, (L - 1) * e, .7, 0.); s.add(PNO, bas + 12, at, L * e, .5, -.15)
            for k in range(1, L): s.add(PNO, (hi + [hi[1]])[(k - 1) % 4], at + k * e, 2. * e, (.40 if k % 2 == 0 else .3) * (1.15 if full else 1), -.12)
        if strg: [s.add(STR, m, at, L * e * .98 + (3 if last else 0), strg, .1) for m in [bas + 12] + [h + (12 if h < 60 else 0) for h in hi]]
def lead(s, n, e, v=.95): [s.add(GTR, mid(d, 60), s.t + p * e, L * e, v * 1.15, .15) for d, p, L in n]
s.bars(['C', 'F/G7'], none, lambda s, b, cs, n, e, l: band(s, cs, e, l))
s.bars(*V2, lambda s, b, cs, n, e, l: (band(s, cs, e, l, .4 if b > 3 else 0.), lead(s, n, e)))
s.bars(*R2, lambda s, b, cs, n, e, l: (band(s, cs, e, l, .75, True), mandolins(s, cs, [(d, p, L) for d, p, L in n], e, 1.1, False)))
s.bars(R2[0][4:], R2[1][4:], lambda s, b, cs, n, e, l: (band(s, cs, e, l, .6), klapa(s, cs, n, e, OO, .85), lead(s, n, e, .6)), .35)
s.render('balada', 'Balada o moru')
