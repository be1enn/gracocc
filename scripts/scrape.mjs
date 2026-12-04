import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const root = 'https://sites.google.com/unitru.edu.pe/gracocc';
const seeds = ['', '/inicio', '/acerca-de/gracocc', '/acerca-de/miembros',
  '/investigación/líneas-de-investigación', '/eventos', '/contacto'];
const output = process.env.CRAWL_DIR || 'migration/crawl';
const queue = new Set(seeds.map(path => new URL(root + path).href));
const records = [];
const browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE || undefined });
await mkdir(output, { recursive: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const url of queue) {
    if (records.length >= 80) break;
    let record;
    for (let attempt = 0; attempt < 2; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 350 * (attempt + 1)));
      try {
        await page.setViewportSize({ width: 1440, height: 1000 });
        const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 18000 });
        if (!response?.ok() || !page.url().startsWith(root)) throw Error('HTTP ' + response?.status() + ' ' + page.url());
        const refs = await page.evaluate(async () => {
          window.scrollTo(0, document.body.scrollHeight);
          await new Promise(resolve => setTimeout(resolve, 350));
          window.scrollTo(0, 0);
          const links = [...document.querySelectorAll('a[href]')].map(a => ({ url: a.href, text: a.textContent.trim() }));
          const images = [...document.querySelectorAll('img, picture source, iframe')].map(el => ({
            type: el.tagName === 'IFRAME' ? 'documento incrustado' : 'imagen',
            urls: [el.currentSrc, el.getAttribute('src'), el.getAttribute('data-src'), ...['srcset', 'data-srcset'].flatMap(key =>
              (el.getAttribute(key) || '').split(/,\s*/).map(item => item.trim().split(/\s+/)[0]))].filter(Boolean),
            alt: el.getAttribute('alt') || '', width: el.naturalWidth || null, height: el.naturalHeight || null
          }));
          const styles = {};
          for (const el of document.querySelectorAll('body, body *')) {
            const style = getComputedStyle(el);
            for (const color of [style.backgroundColor, style.color]) styles[color] = (styles[color] || 0) + 1;
            for (const match of style.backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
              images.push({ type: 'imagen de fondo', urls: [match[1]], alt: '', width: null, height: null });
            }
          }
          return { title: document.title, text: document.body.innerText,
            links, images, styles };
        });
        record = { url, resolved: page.url(), ...refs };
        for (const link of refs.links) {
          const next = new URL(link.url);
          next.hash = ''; next.search = '';
          if (next.href === root || next.href.startsWith(root + '/')) queue.add(next.href.replace(/\/$/, ''));
        }
        if (records.length < 7) {
          const name = url === root ? 'inicio-raiz' : decodeURIComponent(url.slice(root.length + 1)).replace(/[^a-z0-9-]/gi, '-');
          try {
            await page.screenshot({ path: output + '/' + name + '-desktop.png', fullPage: true, timeout: 5000 });
            await page.setViewportSize({ width: 390, height: 844 });
            await page.screenshot({ path: output + '/' + name + '-mobile.png', fullPage: true, timeout: 5000 });
          } catch (error) { record.screenshotError = error.message; }
        }
        break;
      } catch (error) {
        record = { url, error: error.message };
      }
    }
    records.push(record);
    console.log(record.error || record.title, url);
    await writeFile(output + '/pages.json', JSON.stringify(records, null, 2));
  }
} finally {
  await browser.close();
}