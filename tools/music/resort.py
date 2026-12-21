#!/usr/bin/env python3
"""SeaPalace soundtrack: "Slow Tide". Original, unhurried resort lounge: electric piano, nylon guitar, bass, soft strings, brushes.
Usage: python3 tools/music/resort.py  ->  map/music/theme.mp3"""
import os, random, subprocess, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../../map/music'); os.makedirs(OUT, exist_ok=True); TMP = '/tmp/sp-synth'
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', TMP, f'{H}/synth.c', '-lm'], check=True)
R = random.Random(12); GTR, BAS, STR, EP, SH = 0, 2, 6, 8, 9; E = .40; KEY = -2; t = .3; ev = []
C = {'Fmaj9': (41, (57, 60, 64, 67)), 'Em7': (40, (55, 59, 62, 67)), 'Dm9': (38, (57, 60, 64, 65)), 'Cmaj9': (36, (55, 59, 62, 64)), 'G13': (43, (53, 57, 59, 64)), 'Am9': (45, (55, 59, 60, 64)), 'Gsus': (43, (53, 57, 60, 62))}
def add(i, m, at, d, v, pan, tr=0, h=.009): ev.append((i, m + (KEY if i != SH else 0), max(0, at + R.gauss(0, h)), d, v * R.uniform(.92, 1.08), pan, tr))
def bar(c, mel='', gtr=1, brush=1, pad=0., end=False):
    global t; b, v = C[c]
    if end:
        for k, m in enumerate((b,) + v + (71,)): add(EP, m + (0 if k else 12), t + k * .11, 6, .5, 0)
        add(BAS, b, t, 5, .5, 0); add(STR, v[1] + 12, t, 5, .3, .1); t += 8 * E; return
    add(BAS, b, t, 2.8 * E, .55, 0); add(BAS, b + 7 if b < 42 else b - 5, t + 3 * E, 1.2 * E, .34, 0); add(BAS, b, t + 4 * E, 3.4 * E, .46, 0)
    for k, m in enumerate(v): add(EP, m, t + k * .016, 5.2 * E, .42, -.1)
    for k, m in enumerate(v[1:]): add(EP, m, t + 5 * E + k * .014, 2.8 * E, .27, -.1)
    if gtr:
        for k, j in ((0, 0), (1, 2), (2, 1), (3, 3), (5, 2), (6, 3), (7, 1)): add(GTR, v[j], t + k * E, 2.2 * E, .27 + .06 * (k == 0), -.42)
    if brush:
        for k in range(8): add(SH, 0, t + k * E + (.03 if k % 2 else 0), .16 if k % 2 else .11, .8 if k in (2, 6) else .38, .35, 0, .004)
    if pad:
        for m in (v[0] + 12, v[1] + 12, v[3]): add(STR, m, t - .1 if t > .4 else t, 8 * E, pad, .1)
    p = 0
    for tok in mel.split():
        m, L = tok.split(':'); L = float(L)
        if m != 'r': add(GTR, int(m), t + p * E, L * E + .35, .8, .22)
        p += L
    assert not mel or abs(p - 8) < 1e-6, mel
    t += 8 * E
A = 'Fmaj9 Em7 Dm9 Cmaj9'.split(); B = 'Fmaj9 G13 Am9 Cmaj9'.split(); D = 'Dm9 Em7 Fmaj9 Gsus'.split()
M1 = ['r:2 72:1 76:3 74:2', '71:5 r:3', 'r:2 69:1 72:3 71:2', '67:6 r:2']; M2 = ['r:2 76:1 79:3 76:2', '74:4 71:2 r:2', '69:2 72:2 76:3 74:1', '72:6 r:2']
M3 = ['81:3 79:1 76:4', '77:3 76:1 74:4', '76:3 74:1 72:2 71:2', '67:6 r:2']; M4 = ['r:1 77:1 76:2 72:4', 'r:1 74:1 71:2 67:4', 'r:1 76:1 74:2 72:2 69:2', '74:7 r:1']
for c in A: bar(c, brush=c != 'Fmaj9')
for c, m in zip(A, M1): bar(c, m)
for c, m in zip(A, M2): bar(c, m, pad=.28)
for c, m in zip(B, M3): bar(c, m, pad=.45)
for c, m in zip(D, M4): bar(c, m, pad=.4)
for c in A: bar(c, gtr=1, brush=0, pad=.35)
for c, m in zip(A, M1): bar(c, m, pad=.2)
for c, m in zip(B, M3): bar(c, m, pad=.45)
for c, m in zip(A, ['r:2 72:1 76:3 74:2', '71:5 r:3', 'r:2 69:1 72:3 71:2', '67:6 r:2']): bar(c, m, brush=0, pad=.25)
bar('Cmaj9', end=True); sec = t + 4
raw = subprocess.run([TMP, str(sec)], input='\n'.join(' '.join(f'{x:.5g}' if isinstance(x, float) else str(x) for x in e) for e in ev).encode(), stdout=subprocess.PIPE, check=True).stdout
x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy(); assert np.isfinite(x).all(); np.save('/tmp/mus-ev.npy', np.array(ev))
x *= .12 / np.sqrt((x ** 2).mean()); x = np.tanh(x * 1.05) / 1.05; k = 44100 * 3; x[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.5
f = f'{OUT}/theme.mp3'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', '44100', '-ac', '2', '-i', '-', '-af', 'highpass=f=40,equalizer=f=280:t=q:w=1:g=-2,lowpass=f=9500,loudnorm=I=-19:TP=-2:LRA=9', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '112k', '-metadata', 'title=Slow Tide', '-metadata', 'artist=RAXDEV', '-metadata', 'album=SeaPalace', f], input=x.tobytes(), check=True)
print(len(ev), 'notes', round(sec, 1), 's', os.path.getsize(f) // 1024, 'KB')
