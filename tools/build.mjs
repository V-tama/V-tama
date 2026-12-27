// Makes the smaller copy of the game that GitHub Pages serves: dist/. The readable source stays in index.html and sw.js.
// Usage: node tools/build.mjs [--names FILE]   (--names writes the list of shortened names, to look up an error)
import {cp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {transform} from 'esbuild';
import {minify} from 'terser';

const OUT = 'dist/';
const COPY = ['.nojekyll', 'LICENSE', 'icon-egg-192.png', 'icon-egg-512.png', 'icon-egg-maskable-192.png', 'icon-egg-maskable-512.png'];

// Names of variables and functions are shortened. Property names are not: saves, .vtam files and the page's own data use them.
async function js(code, nameCache = {}) {
  const r = await minify(code, {
    ecma: 2020,
    compress: {passes: 2},
    mangle: {toplevel: true},
    nameCache,
    format: {comments: false, ascii_only: false, inline_script: true},
  });
  return r.code;
}
const css = async code => (await transform(code, {loader: 'css', minify: true, legalComments: 'none'})).code.trim();

// Swaps the text inside the page's only <tag>. A page that has several would need a different build, so that stops it.
function split(html, tag) {
  const all = [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))];
  if (all.length !== 1 || html.split(`<${tag}`).length !== 2) throw new Error(`index.html must have exactly one plain <${tag}>, found ${all.length}`);
  const at = all[0].index + tag.length + 2;
  return [html.slice(0, at), all[0][1], html.slice(at + all[0][1].length)];
}

const names = {}, page = await readFile('index.html', 'utf8');
const [top, style, rest] = split(page, 'style');
const [middle, script, end] = split(rest, 'script');
const tidy = html => html.replace(/>\n+</g, '><');
const small = tidy(top) + await css(style) + tidy(middle) + await js(script, names) + end.trim();

await rm(OUT, {recursive: true, force: true});
await mkdir(OUT, {recursive: true});
await writeFile(OUT + 'index.html', small);
await writeFile(OUT + 'sw.js', await js(await readFile('sw.js', 'utf8')));
await writeFile(OUT + 'manifest.webmanifest', JSON.stringify(JSON.parse(await readFile('manifest.webmanifest', 'utf8'))));
for (const f of COPY) await cp(f, OUT + f);

const flag = process.argv.indexOf('--names');
if (flag > 0) await writeFile(process.argv[flag + 1], JSON.stringify(names));

for (const f of ['index.html', 'sw.js', 'manifest.webmanifest']) {
  const kb = async p => { const b = await readFile(p); return `${(b.length / 1024).toFixed(1)} KB (${(gzipSync(b).length / 1024).toFixed(1)} KB compressed)`; };
  console.log(`${f}: ${await kb(f)} -> ${await kb(OUT + f)}`);
}
