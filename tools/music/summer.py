#!/usr/bin/env python3
"""SeaPalace soundtrack, piece 1: "Ljeto u uvali". Original composition for the game (RAXDEV).
Slow 6/8 in D: mandolin in thirds, guitar, bass, accordion. Usage: python3 tools/music/summer.py  ->  map/music/summer.mp3"""
import os, random, subprocess, sys, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../../map/music'); os.makedirs(OUT, exist_ok=True); TMP = '/tmp/sp-synth'
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-o', TMP, f'{H}/synth.c', '-lm'], check=True)
random.seed(4); SC = [0, 2, 4, 5, 7, 9, 11]; D5 = 74
midi = lambda d: D5 + 12 * (d // 7) + SC[d % 7]
# bass, fifth, guitar shape
CH = {'D': (38, 45, (50, 57, 62, 66)), 'Bm': (35, 42, (47, 54, 59, 62)), 'Em': (40, 47, (52, 59, 64, 67)), 'A7': (33, 40, (45, 55, 61, 64)), 'G': (43, 38, (43, 50, 59, 67)), 'Gm': (43, 38, (43, 50, 58, 67)), 'F#m': (42, 37, (54, 57, 61, 66))}
TONES = {'D': (0, 2, 4), 'Bm': (5, 0, 2), 'Em': (1, 3, 5), 'A7': (4, 6, 1, 3), 'G': (3, 5, 0), 'Gm': (3, 0), 'F#m': (2, 4, 6)}
A = (['D', 'Bm', 'Em', 'A7', 'D', 'G', 'A7', 'D'], ['2:3 4:2 3:1', '2:2 1:1 0:3', '1:3 3:2 2:1', '1:4 -3:1 -1:1', '0:2 1:1 2:3', '5:3 4:2 3:1', '4:1 3:1 2:1 1:2 3:1', '2:5 r:1'])
A2 = (A[0], A[1][:6] + ['4:1 3:1 2:1 1:2 -1:1', '0:5 r:1'])
B = (['G', 'D', 'A7', 'D', 'Bm', 'G', 'Em', 'A7'], ['5:3 3:2 5:1', '4:5 4:1', '4:2 3:1 1:2 3:1', '2:6', '0:3 2:2 4:1', '5:3 7:3', '5:2 4:1 3:3', '4:3 1:3'])
C = (['G', 'Gm', 'D', 'Bm', 'Em', 'A7', 'D', 'D'], ['7:4 5:1 3:1', '5b:3 3:3', '4:3 2:2 4:1', '2:2 1:1 0:3', '1:3 3:2 5:1', '4:1 3:1 2:1 1:2 -1:1', '0:6', 'r:6'])
IN = (['D', 'G', 'D', 'A7'], ['r:6'] * 4); END = (['G', 'Gm', 'D', 'D'], ['5:3 7:3', '5b:3 3:3', '2:6', 'r:6'])
ev = []; t = 0.35; ACC, MAN, GTR, BAS = 3, 1, 0, 2
def add(i, m, at, d, v, pan, tr=0): ev.append((i, m, max(0, at + random.gauss(0, .006)), d, v * (1 + random.uniform(-.07, .07)), pan, tr))
def play(sec, lead, thirds=False, pad=0, fills=False, guitar=1., slow=0):
    global t
    n = len(sec[0])
    for b, (c, mel) in enumerate(zip(*sec)):
        e = .352 * (1.10 if b == n - 1 and slow else 1.0) * (1 + slow * .16 * max(0, b - n + 3)); bas, fif, g = CH[c]
        last = slow > 1 and b == n - 1
        add(BAS, bas, t, 2.7 * e, .8, 0); 
        if not last: add(BAS, fif, t + 3 * e, 2.6 * e, .6, 0)
        if last:
            for k, m in enumerate((38, 45, 50, 57, 62, 66, 74)): add(GTR, m, t + k * .055, 5, .62, -.28)
        else:
            for k, (s, v) in enumerate(((0, .72), (2, .42), (3, .5), (1, .55), (3, .45), (2, .4))): add(GTR, g[s], t + k * e, (6 - k) * e if k < 3 else 2.6 * e, v * guitar, -.28)
            if b % 4 == 3: add(GTR, g[3] + (0 if c != 'D' else 3 if False else 0), t + 5.5 * e, e, .3 * guitar, -.28)
        if pad:
            for m in sorted(g[1:]): add(ACC, m if m > 54 else m + 12, t + .02, 5.8 * e, pad * .85, .32)
        p = 0
        for tok in mel.split():
            d, L = tok.split(':'); L = int(L)
            if d == 'r': p += L; continue
            fl = d.endswith('b'); d = int(d.rstrip('b')); m = midi(d) - fl; at = t + p * e; ln = L * e
            v = .74 + (.08 if p == 0 else 0) + .02 * d
            if 'm' in lead:
                add(MAN, m, at, ln * .98, v, .22, int(L >= 2))
                if thirds:
                    h = d - 2
                    if L >= 2 and h % 7 not in TONES[c]: h -= 1
                    if L >= 2 and h % 7 not in TONES[c]: h -= 1
                    hm = midi(h) - (1 if c == 'Gm' and h % 7 == 5 else 0); add(MAN, hm, at + .008, ln * .98, v * .62, .42, int(L >= 2))
            if 'a' in lead:
                add(ACC, m - 12, at, ln * .97, 1.0, .1)
                if thirds: 
                    h = d - 2
                    if h % 7 not in TONES[c]: h -= 1
                    add(ACC, midi(h) - 12 - (1 if c == 'Gm' and h % 7 == 5 else 0), at, ln * .97, .55, .1)
            p += L
        if fills and b % 2:   # mandolin answers in the gaps
            q = [x for x in TONES[c]]; base = [midi(x) for x in q] + [midi(q[0]) + 12]
            for k, m in enumerate(sorted(base)[:3]): add(MAN, m, t + (3 + k) * e, e * 1.6, .4, .45)
        t += 6 * e
play(IN, ''); play(A, 'm'); play(A2, 'm', True, .22); play(B, 'a', False, 0, True); play(C, 'ma', True, 0, False, 1.05, .6); play(A2, 'm', True, .3); play(END, 'ma', True, 0, False, .9, 1.6)
SEC = t + 3.2
raw = subprocess.run([TMP, str(SEC)], input='\n'.join(' '.join(f'{x:.5g}' if isinstance(x, float) else str(x) for x in e) for e in ev).encode(), stdout=subprocess.PIPE, check=True).stdout
x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy(); assert np.isfinite(x).all()
if '--stems' in sys.argv: np.save('/tmp/mus/ev.npy', np.array(ev))
x *= .5 / np.sqrt((x ** 2).mean() * 12); x = np.tanh(x * 1.15) / 1.15; n = 44100 * 2; x[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
print(f'{len(ev)} notes, {SEC:.1f} s, peak {abs(x).max():.2f}, rms {np.sqrt((x**2).mean()):.3f}')
af = 'highpass=f=45,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1.2:g=-1.5,loudnorm=I=-17:TP=-1.5:LRA=9'
for f, a in ((f'{OUT}/summer.mp3', ['-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '112k', '-metadata', 'title=Ljeto u uvali', '-metadata', 'artist=RAXDEV', '-metadata', 'album=SeaPalace']),):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', '44100', '-ac', '2', '-i', '-', '-af', af, *a, f], input=x.astype(np.float32).tobytes(), check=True); print(f, os.path.getsize(f) // 1024, 'KB')
