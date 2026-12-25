#!/usr/bin/env node
// SeaPalace build:  node build.mjs           index.html + game.js + sw.js for GitHub Pages
//                   node build.mjs --preview also preview/index.html, one self-contained file
import { build } from 'esbuild';
import { readFileSync as rd, writeFileSync as wr, mkdirSync, copyFileSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename } from 'node:path';
import { sl } from './src/lang/sl.mjs';
import { hr } from './src/lang/hr.mjs';
const FONTS = [['Marcellus', 400, 'marcellus/files/marcellus-latin-400-normal.woff2'], ['Figtree', 500, 'figtree/files/figtree-latin-500-normal.woff2'], ['Figtree', 600, 'figtree/files/figtree-latin-600-normal.woff2'], ['Figtree', 700, 'figtree/files/figtree-latin-700-normal.woff2']];
const face = (f, src) => `@font-face{font-family:${f[0]};font-weight:${f[1]};font-display:swap;src:url(${src}) format("woff2")}`;
/* a language is the same source with its text swapped; a phrase that no longer exists stops the build */
const swap = (name, text, dict) => { for (const [a, b] of dict[name] || []) { if (!text.includes(a)) throw new Error(`lang: not found in ${name}: ${a}`); text = text.split(a).join(b); } return text; };
const bundle = async (dict) => (await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2019', legalComments: 'none', plugins: dict ? [{ name: 'lang', setup(b) { b.onLoad({ filter: /src\/(sim|ui|main|story)\.js$/ }, (a) => ({ contents: swap(basename(a.path), rd(a.path, 'utf8'), dict), loader: 'js' })); } }] : [] })).outputFiles[0].text;
const js = await bundle(), jsSl = await bundle(sl), jsHr = await bundle(hr);
const css = rd('src/style.css', 'utf8').replace(/\n+/g, '\n'), tpl = rd('src/index.html', 'utf8');
const page = (head, style, script) => tpl.replace('<!-- @head -->', () => head).replace('/* @css */', () => style).replace('<!-- @js -->', () => script);
mkdirSync('fonts', { recursive: true });
const names = FONTS.map((f) => { const n = `${f[0].toLowerCase()}-${f[1]}.woff2`; copyFileSync('node_modules/@fontsource/' + f[2], 'fonts/' + n); return n; });
const v = createHash('sha1').update(js + jsSl + jsHr + css + tpl).digest('hex').slice(0, 8);
wr('game.js', js); wr('game.sl.js', jsSl); wr('game.hr.js', jsHr);
wr('index.html', page(`<link rel="manifest" href="manifest.webmanifest">
<meta property="og:type" content="website"><meta property="og:title" content="SeaPalace"><meta property="og:description" content="Six months of sun, six months of storm. A letter, a silent village and a lamp that has not burned for sixty years."><meta property="og:url" content="https://raxdev-apps.github.io/seapalace/"><meta property="og:image" content="https://raxdev-apps.github.io/seapalace/icons/cover.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="preload" href="fonts/marcellus-400.woff2" as="font" type="font/woff2" crossorigin>
<!-- RAXDEV Cloud: one Google sign-in and cloud save for all apps. Must run before the game. -->
<script src="/assets/rx-cloud/rx-znaki.js" data-dom defer></script>
<script src="/assets/rx-cloud/rx-cloud.js"></script>
<script src="/assets/rx-cloud/rx-shop.js?v=1.2"></script>
<script>if (window.RXCloud) RXCloud.init({ app: 'seapalace', compact: true, size: 40, lang: 'en', slot: '[data-rx-slot]', theme: 'dark', every: 60, keys: ['seapalace.save.v1', 'seapalace.save.v1.2', 'seapalace.rx', 'seapalace.knjiga'],
  describe: function (s) { try { var d = JSON.parse(s['seapalace.save.v1'] || s['seapalace.save.v1.2']); return 'Year ' + (Math.floor(d.day / 120) + 1) + ', day ' + (d.day % 120 + 1) + ', €' + Math.round(d.cash).toLocaleString('en-GB'); } catch (e) { return ''; } } });</script>`,
FONTS.map((f, i) => face(f, 'fonts/' + names[i])).join('') + css, `<script>(function () { var l = null; try { l = localStorage.getItem('seapalace.lang'); } catch (e) {} if (!/^(hr|sl|en)$/.test(l)) l = 'sl'; document.documentElement.lang = l; document.getElementById('t-line').textContent = { hr: '${hr["index.html"][0][1].replace("</p>", "")}', sl: '${sl["index.html"][0][1].replace("</p>", "")}', en: '${sl["index.html"][0][0].replace("</p>", "")}' }[l]; var s = document.createElement('script'); s.src = { hr: 'game.hr.js', sl: 'game.sl.js', en: 'game.js' }[l] + '?v=${v}'; document.body.appendChild(s); })();</script>
<script>if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });</script>`));
wr('sw.js', rd('src/sw.js', 'utf8').replace(/@v/g, v));
if (process.argv.includes('--preview')) { mkdirSync('preview', { recursive: true });
  cpSync('map', 'preview/map', { recursive: true }); cpSync('voznja', 'preview/voznja', { recursive: true });
  const esc = (t) => t.replace(/<\/script/g, '<\\/script'), fonts = FONTS.map((f) => face(f, 'data:font/woff2;base64,' + rd('node_modules/@fontsource/' + f[2]).toString('base64'))).join('');
  wr('preview/index.html', page('<meta name="claude:search" content="SeaPalace, a 3D island tycoon game in the browser: a Mediterranean bay with a stone village, boats, seasons and storms. The player takes jobs, plays shifts, fishes, follows a family story and buys small businesses. Private test build in Slovenian, Croatian and English.">', fonts + css, `<script>window.SP_BAY=1;window.SP_LANG='sl';try{var q=localStorage.getItem('seapalace.lang');if(/^(hr|sl|en)$/.test(q))window.SP_LANG=q}catch(e){}document.documentElement.lang=SP_LANG;document.getElementById('t-line').textContent={hr:'${hr["index.html"][0][1].replace("</p>", "")}',sl:'${sl["index.html"][0][1].replace("</p>", "")}',en:'${sl["index.html"][0][0].replace("</p>", "")}'}[SP_LANG]</script><script>if(window.SP_LANG==='hr'){${esc(jsHr)}}</script><script>if(window.SP_LANG==='sl'){${esc(jsSl)}}</script><script>if(window.SP_LANG==='en'){${esc(js)}}</script>`)); }
console.log(`built ${v}: game.js ${(js.length / 1024) | 0} KB`);
