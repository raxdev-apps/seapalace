#!/usr/bin/env python3
"""Building materials from Poly Haven (CC0, polyhaven.com). Writes map/mat/*.webp.  python3 tools/map/materials.py
Large blotches and overall colour are removed, so one tile serves many houses and the game sets the tint."""
import cv2, numpy as np, os, urllib.request
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../map/mat'); os.makedirs(OUT, exist_ok=True); C = '/tmp/ph'; os.makedirs(C, exist_ok=True)
#        source                  saturation kept, contrast, size
SETS = {'stone': ('rustic_stone_wall_02', .45, 1.0, 1024), 'ruin': ('broken_wall', .55, .85, 1024), 'plaster': ('painted_plaster_wall', .3, 1.5, 512), 'brick': ('red_brick_03', .5, 1.0, 512), 'roof': ('roof_tiles', .75, 1.0, 1024), 'quay': ('medieval_blocks_05', .4, .85, 512)}
def get(k, m):
    f = f'{C}/{k}_{m}.jpg'
    if not os.path.exists(f):
        r = urllib.request.Request(f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{k}/{k}_{m}_1k.jpg', headers={'User-Agent': 'SeaPalace build'}); open(f, 'wb').write(urllib.request.urlopen(r, timeout=60).read())
    return cv2.imread(f).astype(np.float32) / 255
for n, (k, sat, con, size) in SETS.items():
    a = get(k, 'diff'); p = 512; w = cv2.copyMakeBorder(a, p, p, p, p, cv2.BORDER_WRAP); low = cv2.GaussianBlur(w, (0, 0), 150)[p:-p, p:-p]; t = a / np.maximum(low, .02)
    g = t.mean(2, keepdims=True); t = g + (t - g) * sat; t = np.clip(1 + (t - 1) * con, 0, 2) * .80; t = cv2.resize(t, (size, size), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{OUT}/{n}.webp', np.clip(t * 255, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80])
    b = cv2.resize(get(k, 'nor_gl'), (size, size), interpolation=cv2.INTER_AREA); cv2.imwrite(f'{OUT}/{n}_n.webp', (b * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82]); print(n, [os.path.getsize(f'{OUT}/{n}{s}.webp') // 1024 for s in ('', '_n')])
