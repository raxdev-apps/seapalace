/* Offline synth for the SeaPalace soundtrack: plucked strings (waveguide), musette accordion, hall reverb.
   stdin: "inst midi start dur vel pan trem" per line. stdout: 32-bit float stereo at 44100 Hz. */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define SR 44100.f
static float *L, *R, *S; static long N;
static unsigned sd = 7; static float rnd(void) { sd = sd * 1664525u + 1013904223u; return (float)(sd >> 8) / 8388608.f - 1.f; }
typedef struct { float t60, bright, pos, noise, gain, send; } Str;
/* guitar, mandolin, bass */
static const Str ST[3] = {{3.2f, .34f, .19f, .10f, .50f, .20f}, {1.5f, .16f, .13f, .16f, .52f, .34f}, {2.4f, .60f, .24f, .04f, .50f, .06f}};
static void excite(float *ex, int P, float pos, float noise, float amp, float soft) {
  int k = (int)(P * pos); if (k < 1) k = 1; float lp = 0, m = 0;
  for (int i = 0; i < P; i++) { float v = i < k ? 1.f : -(float)k / (P - k); v += noise * 3.f * rnd(); lp += (v - lp) * soft; ex[i] = lp; m += lp; }
  m /= P; for (int i = 0; i < P; i++) ex[i] = (ex[i] - m) * amp;
}
static void pluck(int in, float midi, float t0, float dur, float vel, float pan, int trem) {
  Str s = ST[in]; int courses = in == 1 ? 2 : 1; float gl = cosf((pan + 1) * .7854f), gr = sinf((pan + 1) * .7854f);
  for (int c = 0; c < courses; c++) {
    float f = 440.f * powf(2.f, (midi - 69.f + (c ? .045f : courses > 1 ? -.03f : 0)) / 12.f), b = s.bright * .5f + (in == 0 ? .04f : 0), want = SR / f - b;
    int P = (int)(want - .3f); float fr = want - P, ap = (1 - fr) / (1 + fr); float *d = calloc(P + 2, 4), *ex = malloc((P + 2) * 4);
    float T = s.t60 * powf(220.f / f, .45f), g = powf(10.f, -3.f / (f * T)), gRel = powf(10.f, -3.f / (f * .16f));
    long n0 = (long)((t0 + c * .006f) * SR), len = (long)((dur + (trem ? .7f : in == 2 ? .5f : 1.1f)) * SR), rel = (long)(dur * SR); int w = 0; float x1 = 0, a1 = 0, ay = 0, next = 0; int nx = 0, ei = P; float dc = 0;
    for (long i = 0; i < len && n0 + i < N; i++) {
      float t = i / SR;
      if (t >= next && (i == 0 || (trem && t < dur - .04f))) { float u = t / dur, sw = trem ? (.42f + .58f * sinf(3.1416f * fminf(1.f, .16f + u * .86f))) : 1.f; if (i == 0) sw = trem ? .8f : 1.f;
        float a = vel * (in == 1 ? (trem ? .66f : 1.3f) : 1.f) * sw * (nx & 1 ? .82f : 1.f) * (1.f + .1f * rnd()); excite(ex, P, s.pos, s.noise, a, (in == 2 ? .16f : in == 0 ? .30f + .3f * vel : .38f + .3f * vel)); ei = 0; nx++; next = t + (.0415f + .0035f * u) * 2.f * (.5f) * (1.f + .06f * rnd()) * 1.75f; if (i) for (int q = 0; q < P; q++) d[q] *= .8f; }
      float x = d[w]; float y = ((1 - b) * x + b * x1) * (i > rel ? gRel : g); x1 = x; float o = ap * y + a1 - ap * ay; a1 = y; ay = o;
      if (ei < P) o += ex[ei++]; d[w] = o; if (++w >= P) w = 0;
      dc += (o - dc) * .002f; float v = (o - dc) * s.gain; if (len - i < 2000) v *= (len - i) / 2000.f;
      L[n0 + i] += v * gl; R[n0 + i] += v * gr; S[n0 + i] += v * s.send;
    }
    free(d); free(ex);
  }
}
static void accordion(float midi, float t0, float dur, float vel, float pan) {
  static const float H[14] = {1, .62f, .55f, .30f, .34f, .20f, .16f, .12f, .09f, .07f, .05f, .035f, .025f, .02f};
  float gl = cosf((pan + 1) * .7854f), gr = sinf((pan + 1) * .7854f); long n0 = (long)(t0 * SR), len = (long)((dur + .18f) * SR);
  for (int r = 0; r < 3; r++) { float f = 440.f * powf(2.f, (midi - 69.f + (r - 1) * .075f) / 12.f), k = (r == 1 ? .5f : .32f); double ph = .31 * r; int nh = 14; while (nh > 1 && nh * f > 7000) nh--;
    for (long i = 0; i < len && n0 + i < N; i++) { float t = i / SR, e = fminf(1.f, t / .075f); e = e * e * (3 - 2 * e); if (t > dur) e *= fmaxf(0, 1 - (t - dur) / .18f);
      float sw = .74f + .26f * sinf(3.1416f * fminf(1.f, t / dur)); float bow = 1 + .035f * sinf(6.283f * 5.1f * t) * fminf(1, t / .5f); ph += f / SR; if (ph > 1) ph -= 1;
      float a = 6.2831853f * ph, s1 = sinf(a), c2 = 2 * cosf(a), p0 = 0, p1 = s1, v = 0; float dim = .55f + .45f * e * sw; float dk = 1;
      for (int h = 0; h < nh; h++) { v += p1 * H[h] * dk; dk *= dim; float p2 = c2 * p1 - p0; p0 = p1; p1 = p2; }
      v *= e * sw * bow * vel * k * .16f; L[n0 + i] += v * gl; R[n0 + i] += v * gr; S[n0 + i] += v * .38f; } }
}
/* partial-bank voices. kind 4: klapa "oo", 5: klapa "ah", 6: strings, 7: piano */
static float formant(int kind, float f) {
  static const float U[4][3] = {{330, 90, 1}, {760, 110, .30f}, {2350, 220, .035f}, {3000, 260, .02f}}, A[4][3] = {{600, 120, 1}, {980, 130, .62f}, {2500, 220, .13f}, {2950, 260, .10f}};
  const float (*F)[3] = kind == 4 ? U : A; float a = .015f; for (int k = 0; k < 4; k++) { float x = (f - F[k][0]) / F[k][1]; a += F[k][2] / (1 + x * x); } return a;
}
static void bank(int kind, float midi, float t0, float dur, float vel, float pan) {
  int voices = kind == 7 ? 2 : kind == 6 ? 5 : 3; float att = kind == 7 ? .002f : kind == 6 ? .28f : .13f, rel = kind == 7 ? .25f : kind == 6 ? .5f : .28f;
  long n0 = (long)(t0 * SR), len = (long)((dur + rel) * SR);
  for (int r = 0; r < voices; r++) {
    float spread = voices > 1 ? 2.f * r / (voices - 1) - 1 : 0, pn = fmaxf(-1, fminf(1, pan + spread * (kind == 6 ? .5f : kind == 7 ? .1f : .16f))), gl = cosf((pn + 1) * .7854f), gr = sinf((pn + 1) * .7854f);
    float cents = kind == 7 ? spread * .8f : kind == 6 ? spread * 8 + 2 * rnd() : spread * 5 + 3 * rnd(), f = 440.f * powf(2.f, (midi - 69.f + cents / 100) / 12.f);
    float vr = 4.9f + .5f * rnd(), vd = kind == 7 ? 0 : kind == 6 ? .0022f : .0042f, vp = 3 * rnd(), late = kind == 7 ? 0 : (.02f + .02f * rnd()), scoop = kind == 4 || kind == 5 ? .02f : 0;
    int nh = (int)((kind == 6 ? 6500 : kind == 7 ? 6000 : 4200) / f); if (nh > 40) nh = 40; if (nh < 1) nh = 1; float amp[41]; double ph[41]; float drift = 0, dt = 0;
    for (int h = 1; h <= nh; h++) { ph[h] = .5 + .5 * rnd(); float fh = h * f; amp[h] = kind == 6 ? powf(h, -1.25f) / (1 + powf(fh / 2600, 2)) : kind == 7 ? powf(h, -1.1f) * fabsf(sinf(3.1416f * h * .125f)) * expf(-fh / (1500 + 1800 * vel)) * 2.4f : formant(kind, fh) * powf(h, -.55f) * 1.25f; }
    float G = vel * (kind == 6 ? .036f : kind == 7 ? .24f : .072f), send = kind == 6 ? .5f : kind == 7 ? .22f : .5f; float br = 0;
    for (long i = 0; i < len && n0 + i < N; i++) { float t = i / SR - late; if (t < 0) continue;
      float e = fminf(1, t / att); e = e * e * (3 - 2 * e); if (t > dur) e *= fmaxf(0, 1 - (t - dur) / (rel - late)); if (kind != 7) e *= .78f + .22f * sinf(3.1416f * fminf(1, t / dur));
      if ((i & 511) == 0) dt = rnd() * .0016f; drift += (dt - drift) * .0006f;
      float ff = f * (1 + vd * fminf(1, fmaxf(0, t - .25f) / .5f) * sinf(6.283f * vr * t + vp) + (kind == 7 ? 0 : drift) - scoop * expf(-t / .05f)), v = 0;
      for (int h = 1; h <= nh; h++) { double inc = h * ff / SR; float a = amp[h]; if (kind == 7) { inc *= 1 + .00022 * h * h * .5; a *= expf(-t * (.55f + .42f * h) * powf(f / 262.f, .6f)); } ph[h] += inc; if (ph[h] > 1) ph[h] -= 1; float x = (float)ph[h] - .5f; float s = x * (8.f - 16.f * fabsf(x)); s = .225f * (s * fabsf(s) - s) + s; v += a * s; }
      if (kind == 4 || kind == 5) { br += (rnd() - br) * .12f; v += br * .05f; } if (kind == 7 && t < .02f) v += rnd() * .05f * (1 - t / .02f);
      v *= e * G; L[n0 + i] += v * gl; R[n0 + i] += v * gr; S[n0 + i] += v * send; } }
}
/* 8: soft electric piano with stereo tremolo, 9: brushed shaker */
static void epiano(float midi, float t0, float dur, float vel, float pan) {
  float f = 440.f * powf(2.f, (midi - 69.f) / 12.f); long n0 = (long)(t0 * SR), len = (long)((dur + .5f) * SR); double a = 0, b = 0, c = 0;
  for (long i = 0; i < len && n0 + i < N; i++) { float t = i / SR, e = fminf(1, t / .006f) * expf(-t * .75f * powf(f / 262, .4f)); if (t > dur) e *= fmaxf(0, 1 - (t - dur) / .5f);
    a += f / SR; b += 2 * f / SR; c += 7.02 * f / SR; float bark = .55f * vel * expf(-t * 3.f); float v = sinf(6.2831853f * (float)(a - floor(a)) + bark * sinf(6.2831853f * (float)(b - floor(b)))) + .05f * vel * expf(-t * 9) * sinf(6.2831853f * (float)(c - floor(c)));
    float w = .16f * sinf(6.2831853f * .9f * (t0 + t)), p = (pan + w + 1) * .7854f; v *= e * vel * .22f; L[n0 + i] += v * cosf(p); R[n0 + i] += v * sinf(p); S[n0 + i] += v * .42f; }
}
static void shaker(float t0, float dur, float vel, float pan) {
  long n0 = (long)(t0 * SR), len = (long)(dur * SR); float h = 0, l = 0; for (long i = 0; i < len && n0 + i < N; i++) { float t = i / SR / dur, x = rnd(); l += (x - l) * .55f; h += (l - h) * .30f; float v = (l - h) * sinf(3.1416f * powf(t, .5f)) * vel * .10f; L[n0 + i] += v * (1 - pan) * .7f; R[n0 + i] += v * (1 + pan) * .7f; S[n0 + i] += v * .25f; }
}
int main(int ac, char **av) {
  float secs = atof(av[1]); N = (long)(secs * SR); L = calloc(N, 4); R = calloc(N, 4); S = calloc(N, 4);
  int in, tr; float m, t, d, v, p; while (scanf("%d %f %f %f %f %f %d", &in, &m, &t, &d, &v, &p, &tr) == 7) { if (in < 3) pluck(in, m, t, d, v, p, tr); else if (in == 3) accordion(m, t, d, v, p); else if (in == 8) epiano(m, t, d, v, p); else if (in == 9) shaker(t, d, v, p); else bank(in, m, t, d, v, p); }
  /* wooden body: gentle low resonances on everything dry, then an 8-line hall */
  static const int DL[8] = {1423, 1637, 1871, 2053, 2311, 2539, 2803, 3109}; static float buf[8][4096], lp[8]; int w = 0; float hp = 0, hx = 0; float pre[2048] = {0}; int pw = 0;
  float *out = malloc(N * 8);
  for (long i = 0; i < N; i++) { float x = pre[pw]; pre[pw] = S[i]; pw = (pw + 1) % 1100; hp = .985f * (hp + x - hx); hx = x;
    float o[8], sum = 0; for (int k = 0; k < 8; k++) { float z = buf[k][(w - DL[k]) & 4095]; lp[k] += (z - lp[k]) * .42f; o[k] = lp[k] * powf(10.f, -3.f * DL[k] / (SR * 2.1f)); sum += o[k]; } sum *= .25f;
    for (int k = 0; k < 8; k++) buf[k][w] = o[k] - sum + hp * (k & 1 ? -.5f : .5f); w = (w + 1) & 4095;
    out[2 * i] = L[i] + .62f * (o[0] + o[2] - o[4] + o[6]); out[2 * i + 1] = R[i] + .62f * (o[1] - o[3] + o[5] + o[7]); }
  fwrite(out, 4, 2 * N, stdout); return 0;
}
