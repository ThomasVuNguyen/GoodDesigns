// Usage (from the repo root, with playwright resolvable): node DiaMakeYourselfAtHome/tools/capture.mjs <url> <out-prefix>
// Writes <out-prefix>.html (rendered DOM, scripts removed), plus <out-prefix>.viewall.json and <out-prefix>.menu.json when those controls exist.
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const [url, out] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
// Tag scroll-reveal elements while they are still hidden, and the issue list items present before "View All".
await page.evaluate(() => {
  document.querySelectorAll('main [style], footer [style]').forEach((e) => {
    const s = (e.getAttribute('style') || '').replace(/\s/g, '');
    if (s === 'opacity:0' || s === 'opacity:0;') e.setAttribute('data-reveal', '');
  });
});
await page.mouse.move(640, 450);
const H = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < H + 900; y += 300) { await page.mouse.wheel(0, 300); await page.waitForTimeout(120); }
await page.waitForTimeout(1500);
// Page through the Past Issues carousel so every card's lazy image is loaded.
const more = page.locator('button[aria-label="More issues"]');
if (await more.count()) {
  await more.scrollIntoViewIfNeeded();
  for (let i = 0; i < 12 && !(await more.isDisabled()); i++) { await more.click(); await page.waitForTimeout(900); }
  await page.waitForTimeout(1500);
  await page.locator('button[aria-label="Earlier issues"]').evaluate((b) => b.closest('section').querySelector('ul').scrollTo(0, 0));
  await page.waitForTimeout(800);
}
const clean = () => page.evaluate(() => {
  const d = document.documentElement.cloneNode(true);
  d.querySelectorAll('script, next-route-announcer, link[as=script], link[rel=prefetch], iframe, noscript').forEach((e) => e.remove());
  d.querySelectorAll('button[aria-label="Earlier issues"]').forEach((b) => b.setAttribute('disabled', ''));
  d.querySelectorAll('button[aria-label="More issues"]').forEach((b) => b.removeAttribute('disabled'));
  d.querySelectorAll('video').forEach((v) => {
    const m = (v.getAttribute('poster') || '').match(/image\.mux\.com\/([A-Za-z0-9]+)/);
    v.removeAttribute('src');
    if (m) v.setAttribute('data-mux', m[1]);
  });
  return '<!DOCTYPE html>' + d.outerHTML;
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1500);
await writeFile(out + '.html', await clean());
// "View All Release Notes" expansion (page B)
const viewAll = page.locator('button:has-text("View All Release Notes")');
if (await viewAll.count()) {
  const before = await viewAll.evaluate((b) => b.parentElement.parentElement.outerHTML);
  await viewAll.scrollIntoViewIfNeeded(); await viewAll.click(); await page.waitForTimeout(3000);
  for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 300); await page.waitForTimeout(100); }
  await page.waitForTimeout(1500);
  const after = await page.evaluate(() => { const h = [...document.querySelectorAll('h2,h3,p')].find((e) => e.textContent.trim() === 'Past Issues'); let s = h; while (s && !s.querySelector('a[href*="release-notes"]')) s = s.parentElement; return s.outerHTML; });
  await writeFile(out + '.viewall.json', JSON.stringify({ before, after }));
}
// Mobile menu open state (page A)
const mp = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mp.goto(url, { waitUntil: 'networkidle' });
const menuBtn = mp.locator('button[aria-label="Open menu"]');
if (await menuBtn.count()) {
  const closed = await mp.evaluate(() => document.querySelector('button[aria-label="Open menu"]').closest('header').outerHTML);
  await menuBtn.click(); await mp.waitForTimeout(1500);
  const open = await mp.evaluate(() => document.querySelector('[aria-controls="mobile-navigation-menu"]').closest('header').outerHTML);
  await mp.screenshot({ path: out + '.menu.png' });
  const t = mp.locator('button[title="Watch the trailer video"]');
  await t.click(); await mp.waitForTimeout(2500);
  await mp.screenshot({ path: out + '.trailer.png' });
  const trailer = await mp.evaluate(() => [...document.querySelectorAll('[role=dialog], dialog, video, [class*="fixed"]')].filter((e) => e.getBoundingClientRect().height > 200).map((e) => e.outerHTML.slice(0, 3000)));
  await writeFile(out + '.menu.json', JSON.stringify({ closed, open, trailer }));
}
await browser.close();
console.log('done', out);
