// Turns a rendered diabrowser.com release-notes capture into a self-contained dist/.
// Usage: node tools/localize.mjs <capture.html> <dist> [--viewall capture.viewall.json] [--cache dir]
//          [--map /release-notes/x=/sites/y/ ...] [--fetch <url>=<dist path> ...] [--script <dist path> ...]
// Downloads the stylesheet, fonts, images, posters and Mux MP4s, rewrites every reference to dist/assets/,
// and records each file's source in dist/assets/manifest.json.
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const [capFile, dist] = args;
const opt = (name) => { const i = args.indexOf(name); return i > 0 ? args[i + 1] : undefined; };
const cacheDir = opt('--cache') || path.join(dist, '..', '.cache');
const multi = (name) => args.filter((a, i) => args[i - 1] === name);
const linkMap = Object.fromEntries(multi('--map').map((a) => a.split('=')));
const ORIGIN = 'https://www.diabrowser.com';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const EXT = { 'image/webp': '.webp', 'image/png': '.png', 'image/jpeg': '.jpg', 'image/avif': '.avif', 'image/svg+xml': '.svg', 'image/gif': '.gif', 'image/x-icon': '.ico', 'image/vnd.microsoft.icon': '.ico', 'video/mp4': '.mp4', 'font/woff2': '.woff2', 'font/ttf': '.ttf', 'font/otf': '.otf', 'application/json': '.json', 'text/css': '.css' };

const manifest = {};
const done = new Map();
const exists = (p) => access(p).then(() => true, () => false);

async function fetchCached(url) {
  const key = crypto.createHash('sha1').update(url).digest('hex');
  const bodyFile = path.join(cacheDir, key), metaFile = bodyFile + '.json';
  if (await exists(metaFile)) return { body: await readFile(bodyFile), type: JSON.parse(await readFile(metaFile, 'utf8')).type };
  const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'image/webp,image/png,image/*;q=0.8,*/*;q=0.5' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const body = Buffer.from(await res.arrayBuffer());
  const type = (res.headers.get('content-type') || '').split(';')[0];
  await mkdir(cacheDir, { recursive: true });
  await writeFile(bodyFile, body); await writeFile(metaFile, JSON.stringify({ url, type }));
  return { body, type };
}

// Saves url under assets/<dir>/ and returns the dist-relative path.
async function localize(rawUrl, dir, nameHint) {
  const url = rawUrl.replace(/&amp;/g, '&').startsWith('/') ? ORIGIN + rawUrl.replace(/&amp;/g, '&') : rawUrl.replace(/&amp;/g, '&');
  if (done.has(url)) return done.get(url);
  const p = (async () => {
    const { body, type } = await fetchCached(url);
    const u = new URL(url);
    let base = nameHint || decodeURIComponent(path.basename(u.pathname)).replace(/\.[a-z0-9]+$/i, '');
    base = base.replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 48);
    if (u.search && !nameHint) base += '-' + crypto.createHash('sha1').update(u.search).digest('hex').slice(0, 6);
    const ext = EXT[type] || path.extname(u.pathname) || '.bin';
    const rel = `assets/${dir}/${base}${ext}`;
    await mkdir(path.join(dist, 'assets', dir), { recursive: true });
    await writeFile(path.join(dist, rel), body);
    manifest[rel] = url;
    return rel;
  })();
  done.set(url, p);
  return p;
}

const isAsset = (u) => /^(https?:)?\/\//.test(u) ? /cdn\.sanity\.io|image\.mux\.com|diabrowser\.com\/(images|fonts|favicon|apple-touch)/.test(u) : u.startsWith('/');
const dirFor = (u) => (/image\.mux\.com/.test(u) ? 'posters' : /\/fonts\//.test(u) ? 'fonts' : /favicon|apple-touch/.test(u) ? 'icons' : 'images');

async function rewriteHtml(html) {
  // Drop head hints that would point at files we do not ship.
  html = html.replace(/<link [^>]*rel="(preload|canonical|manifest|prefetch|dns-prefetch|preconnect)"[^>]*>/g, '');
  // Stylesheet
  const cssLinks = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g)];
  let n = 0;
  for (const [tag, href] of cssLinks) {
    const { body } = await fetchCached(href.startsWith('/') ? ORIGIN + href.replace(/&amp;/g, '&') : href);
    let css = body.toString('utf8');
    const urls = [...new Set([...css.matchAll(/url\((["']?)([^)"']+)\1\)/g)].map((m) => m[2]).filter((u) => !u.startsWith('data:') && !u.startsWith('#') && !u.startsWith('%23')))];
    for (const u of urls) {
      try { const rel = await localize(u, dirFor(u)); css = css.split(`url(${u})`).join(`url(../${rel.slice('assets/'.length)})`); }
      catch (e) { console.warn('css asset missing', u, e.message); }
    }
    const rel = `assets/css/site${n ? '-' + n : ''}.css`; n++;
    await mkdir(path.join(dist, 'assets/css'), { recursive: true });
    await writeFile(path.join(dist, rel), css);
    manifest[rel] = href;
    html = html.replace(tag, `<link rel="stylesheet" href="${rel}">`);
  }
  // src / srcset / poster / icon hrefs
  const attrRe = /\s(src|srcset|imagesrcset|poster|href)="([^"]*)"/g;
  const jobs = [];
  html.replace(attrRe, (m, attr, val) => { jobs.push([attr, val]); return m; });
  const replacements = new Map();
  for (const [attr, val] of jobs) {
    if (replacements.has(attr + val)) continue;
    if (attr === 'href') continue;
    if (attr === 'srcset' || attr === 'imagesrcset') {
      const parts = await Promise.all(val.split(/,\s+(?=\S)/).map(async (c) => {
        const [u, d] = c.trim().split(/\s+/);
        return isAsset(u) ? `${await localize(u, dirFor(u))}${d ? ' ' + d : ''}` : c.trim();
      }));
      replacements.set(attr + val, parts.join(', '));
    } else if (isAsset(val) && !val.startsWith('data:')) {
      replacements.set(attr + val, await localize(val, dirFor(val)));
    }
  }
  html = html.replace(attrRe, (m, attr, val) => (replacements.has(attr + val) ? ` ${attr}="${replacements.get(attr + val)}"` : m));
  // Icons
  html = await replaceAsync(html, /<link rel="([^"]*icon[^"]*)"([^>]*?)href="([^"]+)"/g, async (m, rel, mid, href) => `<link rel="${rel}"${mid}href="${await localize(href, 'icons')}"`);
  // Mux videos -> local MP4s
  html = await replaceAsync(html, /<video([^>]*?) data-mux="([A-Za-z0-9]+)"([^>]*)>/g, async (m, a, id, b) => {
    const rel = await localize(`https://stream.mux.com/${id}/highest.mp4`, 'video', id.slice(0, 12));
    // Mux's highest rendition can be 4K; the page never shows it above ~1000 CSS px wide.
    const file = path.join(dist, rel);
    const probe = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=height', '-of', 'csv=p=0', file], { encoding: 'utf8' });
    if (+probe.stdout > 1200) {
      spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', 'scale=-2:1200', '-c:v', 'libx264', '-crf', '21', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', file + '.tmp.mp4']);
      spawnSync('mv', [file + '.tmp.mp4', file]);
    }
    return `<video${a}${b} src="${rel}">`;
  });
  // Page links: sibling clones map to their gallery routes, everything else opens the live site.
  html = html.replace(/<a ([^>]*?)href="(\/[^"]*)"/g, (m, pre, href) => `<a ${pre}href="${linkMap[href] || ORIGIN + href}"`);
  return html;
}

async function replaceAsync(str, re, fn) {
  const ms = [...str.matchAll(re)];
  const outs = await Promise.all(ms.map((m) => fn(...m)));
  let i = 0;
  return str.replace(re, () => outs[i++]);
}

let html = await readFile(capFile, 'utf8');
html = await rewriteHtml(html);
const va = opt('--viewall');
if (va) {
  const { before, after } = JSON.parse(await readFile(va, 'utf8'));
  // Keep the captured "View All" result next to the initial list so local script can swap it in.
  const expanded = await rewriteHtml(after);
  if (!html.includes((await rewriteHtml(before)).slice(0, 200))) throw new Error('view-all section not found');
  html = html.replace('</body>', `<template id="all-issues">${expanded}</template></body>`);
}
// Extra files the local interaction layer needs (e.g. a Lottie runtime and animation).
for (const spec of multi('--fetch')) {
  const at = spec.lastIndexOf('=');
  const [url, rel] = [spec.slice(0, at), spec.slice(at + 1)];
  const { body } = await fetchCached(url);
  await mkdir(path.dirname(path.join(dist, rel)), { recursive: true });
  await writeFile(path.join(dist, rel), body);
  manifest[rel] = url;
}
const scripts = [...multi('--script'), 'script.js'].map((s) => `<script src="${s}" defer></script>`).join('');
html = html.replace('</head>', '<link rel="stylesheet" href="local.css"></head>').replace('</body>', `${scripts}</body>`);
await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, 'index.html'), html);
await writeFile(path.join(dist, 'assets/manifest.json'), JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 1));
console.log('wrote', path.join(dist, 'index.html'), Object.keys(manifest).length, 'assets');
