/* Ali naprava zmore ultra: najmočnejši telefoni (Snapdragon 8 Gen 2 in novejši, primerljivi Immortalis, Xclipse in Apple) ter računalniki. */
export function zmoreUltra() {
  const dotik = matchMedia('(pointer:coarse)').matches; let g = '';
  try { const c = document.createElement('canvas').getContext('webgl'), e = c.getExtension('WEBGL_debug_renderer_info'); g = String(c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER)); const l = c.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } catch (e) { return false; }
  return ultraGpu(g, dotik, navigator.deviceMemory, navigator.hardwareConcurrency);
}
export function ultraGpu(g, dotik, mem, jedra) {
  if (/swiftshader|llvmpipe|basic render/i.test(g)) return false; if (!dotik) return !(mem && mem < 8);
  if (mem && mem < 8) return false; let m;
  if ((m = /adreno[^\d]*(\d{3})/i.exec(g))) return +m[1] >= 740;                 // S23, S24 Ultra, S25 Ultra
  if ((m = /(?:immortalis|mali)-g(\d{3})/i.exec(g))) return +m[1] >= 900 || (/immortalis/i.test(g) && +m[1] >= 715);
  if ((m = /xclipse[^\d]*(\d{3})/i.exec(g))) return +m[1] >= 940;
  if (/apple/i.test(g)) return true;                                             // iPhone modela ne pove; prelahko napravo ujame samodejna prilagoditev
  return false;
}
