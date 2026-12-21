/* Procedural sound: sea, wind, rain, thunder, gulls and small UI cues. Music is one baked piece (tools/music). */
let ctx, master, N = {}, on = true, noiseBuf, gull = 6;
const MIX = { sunny: [0.10, 0.012, 0], jugo: [0.2, 0.06, 0.02], bura: [0.22, 0.2, 0], storm: [0.3, 0.2, 0.16] };
export function setSound(v) { on = v; if (master) master.gain.setTargetAtTime(v ? 0.8 : 0, ctx.currentTime, 0.1); }
export function unlock() {
  if (ctx) { if (ctx.state !== 'running' && !document.hidden) ctx.resume(); return; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  master = ctx.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const layer = (type, f, q, lfo, depth) => { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; const m = ctx.createGain(); m.gain.value = 1 - depth; const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = lfo; og.gain.value = depth; o.connect(og); og.connect(m.gain); o.start(); s.connect(b); b.connect(m); m.connect(g); g.connect(master); s.start(Math.random()); return { g, b }; };
  N.sea = layer('lowpass', 520, 0.3, 0.13, 0.45); N.wind = layer('bandpass', 430, 2.2, 0.21, 0.4); N.rain = layer('highpass', 2600, 0.2, 0.07, 0.1);
  song.g = ctx.createGain(); song.g.gain.value = 0; song.g.connect(ctx.destination); document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else ctx.resume(); }); playSong();
}
/* Music: fetched only when wanted, decoded off the main thread, quieter in bad weather, with a rest between plays. */
export const SONGS = { theme: 'Slow Tide', ljeto: 'Ljeto u uvali' };
const song = { id: 'theme', bufs: {}, on: true, vol: 0.62, src: null, g: null, buf: null, busy: false };
export function setMusic(v) { song.on = v; if (!ctx) return; song.g.gain.setTargetAtTime(v ? song.vol : 0, ctx.currentTime, 0.25); if (v) playSong(); else if (song.src) { const s = song.src; song.src = null; s.onended = null; s.stop(ctx.currentTime + 1.2); } }
export function setSong(id) { if (!SONGS[id] || song.id === id) return; song.id = id; if (!ctx) return; if (song.src) { const s = song.src, g = ctx.createGain(); song.src = null; s.onended = null; s.stop(ctx.currentTime + 0.05); void g; } clearTimeout(song.w); song.n = (song.n || 0) + 1; song.busy = false; playSong(0.15); }
async function playSong(wait = 0.6) {
  if (!song.on || song.src || song.busy) return; song.busy = true; const id = song.id, n = song.n || 0;
  try {
    if (!song.bufs[id]) { const r = await fetch(`map/music/${id}.mp3`); if (!r.ok) throw 0; const b = await r.arrayBuffer(), O = window.OfflineAudioContext || window.webkitOfflineAudioContext, dec = new O(2, 1, 32000); song.bufs = { [id]: await new Promise((ok, no) => { const p = dec.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); }) }; }
    if (n !== (song.n || 0)) return;
    if (song.on) { const s = song.src = ctx.createBufferSource(); s.buffer = song.bufs[id]; s.connect(song.g); s.onended = () => { song.src = null; playSong(14 + Math.random() * 14); }; song.g.gain.setTargetAtTime(song.vol, ctx.currentTime, 0.3); s.start(ctx.currentTime + wait); }
  } catch (e) { /* offline or unsupported: the sea is enough */ }
  if (n === (song.n || 0)) song.busy = false;
}
export function ambience(wx, dt, hour) {
  if (!ctx || document.hidden) return; const m = MIX[wx], t = ctx.currentTime, mv = { sunny: 0.62, jugo: 0.46, bura: 0.36, storm: 0.2 }[wx]; if (mv !== song.vol) { song.vol = mv; if (song.on) song.g.gain.setTargetAtTime(mv, t, 2.5); } if (!on) return;
  if ((ambience.a = (ambience.a || 0) + dt) > 0.5) { ambience.a = 0; N.sea.g.gain.setTargetAtTime(m[0], t, 1.2); N.wind.g.gain.setTargetAtTime(m[1], t, 1.2); N.wind.b.frequency.setTargetAtTime(330 + m[1] * 1500 + Math.random() * 160, t, 1); N.rain.g.gain.setTargetAtTime(m[2], t, 1.2); }
  if (wx === 'sunny' && hour < 20 && (gull -= dt) < 0) { gull = 9 + Math.random() * 16; for (let i = 0; i < 3; i++) tone(1250 - i * 60, 0.22, 0.014, 'triangle', i * 0.27, 820); }
}
function tone(f, len, vol, type = 'sine', at = 0, to) { if (!ctx || !on) return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(master); o.start(t); o.stop(t + len + 0.03); }
function thud(len, vol, f) { if (!ctx || !on) return; const t = ctx.currentTime, s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; b.type = 'lowpass'; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(60, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(b); b.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + len); }
export const sfx = {
  plop: () => { tone(330, 0.16, 0.05, 'sine', 0, 720); thud(0.22, 0.12, 1400); }, meow: () => { tone(620, 0.34, 0.05, 'triangle', 0, 880); tone(880, 0.3, 0.045, 'triangle', 0.2, 520); }, dolphin: () => { for (let i = 0; i < 4; i++) tone(1900 + i * 260, 0.09, 0.025, 'sine', i * 0.1, 2900); },
  tap: () => tone(620, 0.07, 0.05, 'triangle'), no: () => tone(210, 0.16, 0.07, 'triangle', 0, 150),
  coin: () => { tone(990, 0.1, 0.05); tone(1480, 0.2, 0.05, 'sine', 0.07); }, income: () => tone(1180, 0.09, 0.016),
  build: () => { [392, 523, 659, 784].forEach((f, i) => tone(f, 0.3, 0.05, 'triangle', i * 0.08)); }, hammer: () => { thud(0.08, 0.35, 1800); setTimeout(() => thud(0.08, 0.3, 1600), 170); },
  goal: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.45, 0.055, 'sine', i * 0.11)); }, horn: () => { tone(155, 1.1, 0.09, 'sawtooth'); tone(196, 1.1, 0.06, 'sawtooth'); },
  warn: () => { tone(440, 0.22, 0.07, 'triangle'); tone(349, 0.32, 0.07, 'triangle', 0.24); }, thunder: () => setTimeout(() => thud(2.6, 0.7, 420), 350 + Math.random() * 900)
};

export const musicState = () => ({ ctx: ctx && ctx.state, playing: !!song.src, id: song.id, len: song.bufs[song.id] && song.bufs[song.id].duration, gain: song.g && song.g.gain.value });
