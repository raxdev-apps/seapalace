#!/usr/bin/env node
// SeaPalace build:  node build.mjs           index.html + game.js + sw.js for GitHub Pages
//                   node build.mjs --preview also preview/index.html, one self-contained file
import { build } from 'esbuild';
import { readFileSync as rd, writeFileSync as wr, mkdirSync, copyFileSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
const FONTS = [['Marcellus', 400, 'marcellus/files/marcellus-latin-400-normal.woff2'], ['Figtree', 500, 'figtree/files/figtree-latin-500-normal.woff2'], ['Figtree', 600, 'figtree/files/figtree-latin-600-normal.woff2'], ['Figtree', 700, 'figtree/files/figtree-latin-700-normal.woff2']];
const face = (f, src) => `@font-face{font-family:${f[0]};font-weight:${f[1]};font-display:swap;src:url(${src}) format("woff2")}`;
const js = (await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, write: false, format: 'iife', target: 'es2019', legalComments: 'none' })).outputFiles[0].text;
const css = rd('src/style.css', 'utf8').replace(/\n+/g, '\n'), tpl = rd('src/index.html', 'utf8');
const page = (head, style, script) => tpl.replace('<!-- @head -->', () => head).replace('/* @css */', () => style).replace('<!-- @js -->', () => script);
mkdirSync('fonts', { recursive: true });
const names = FONTS.map((f) => { const n = `${f[0].toLowerCase()}-${f[1]}.woff2`; copyFileSync('node_modules/@fontsource/' + f[2], 'fonts/' + n); return n; });
const v = createHash('sha1').update(js + css + tpl).digest('hex').slice(0, 8);
wr('game.js', js);
wr('index.html', page(`<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="preload" href="game.js?v=${v}" as="script"><link rel="preload" href="fonts/marcellus-400.woff2" as="font" type="font/woff2" crossorigin>
<!-- RAXDEV Cloud: one Google sign-in and cloud save for all apps. Must run before the game. -->
<script src="/assets/rx-cloud/rx-cloud.js"></script>
<script>if (window.RXCloud) RXCloud.init({ app: 'seapalace', compact: true, size: 40, lang: 'en', slot: '[data-rx-slot]', theme: 'dark', every: 60, keys: ['seapalace.save.v1'],
  describe: function (s) { try { var d = JSON.parse(s['seapalace.save.v1']); return 'Year ' + (Math.floor(d.day / 120) + 1) + ', day ' + (d.day % 120 + 1) + ', €' + Math.round(d.cash).toLocaleString('en-GB'); } catch (e) { return ''; } } });</script>`,
FONTS.map((f, i) => face(f, 'fonts/' + names[i])).join('') + css, `<script src="game.js?v=${v}"></script>
<script>if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });</script>`));
wr('sw.js', rd('src/sw.js', 'utf8').replace(/@v/g, v));
if (process.argv.includes('--preview')) { mkdirSync('preview', { recursive: true });
  cpSync('map', 'preview/map', { recursive: true });
  wr('preview/index.html', page('', FONTS.map((f) => face(f, 'data:font/woff2;base64,' + rd('node_modules/@fontsource/' + f[2]).toString('base64'))).join('') + css, '<script>' + js.replace(/<\/script/g, '<\\/script') + '</script>')); }
console.log(`built ${v}: game.js ${(js.length / 1024) | 0} KB`);
