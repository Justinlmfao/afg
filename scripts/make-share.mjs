// Make the pictures shown when a page is shared on WhatsApp, Instagram and
// so on: public/share/<language>/<page>.jpg, 1200×630.
//
//   npm run build && npm run share
//
// Run it when a page's main heading changes or there is a new monthly
// question, and commit the files. The layout picks up a page's picture by its
// name; a page without one uses /og-default.jpg, as the home page does.
// It needs Playwright and the Noto CJK fonts, like make-pdfs.mjs.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { preview } from 'astro';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const port = 4398;
const server = await preview({ root: '.', server: { port }, logLevel: 'error' });
const browser = await chromium.launch();

const langs = { en: '', zh: '/zh', hans: '/zh-hans' };
const ink = '#16171b';
const navy = '#1e3a5f';
const green = '#1b573e';
const pages = [
  { path: '/about/', ground: ink, photo: 'team-classroom.jpg', crop: 'south' },
  { path: '/policy/', ground: navy },
  { path: '/policy/think-first/', ground: navy },
  { path: '/policy/retrain-before-redundancy/', ground: navy },
  { path: '/policy/vote/', ground: navy, vote: true },
  { path: '/teaching/', ground: green, photo: 'teaching-chalkboard-maths.jpg' },
  { path: '/teaching/schools/', ground: green },
  { path: '/teaching/sample-lesson/', ground: green },
  { path: '/team/', ground: ink, photo: 'team-classroom.jpg', crop: 'south' },
  ...Object.entries({
    '/justin/': 'team-justin-lo.jpg',
    '/ka-hei/': 'team-ka-hei-ng.jpg',
    '/oscar/': 'team-oscar-zheng.jpg',
    '/david/': 'team-david-dong.jpg',
    '/jackie/': 'team-jackie-xue.jpg',
  }).map(([path, portrait]) => ({ path, ground: ink, portrait })),
  { path: '/get-involved/', ground: ink },
  { path: '/press/', ground: ink },
];

for (const [lang, prefix] of Object.entries(langs)) {
  fs.mkdirSync(`public/share/${lang}`, { recursive: true });
  const cjk = lang === 'hans' ? 'SC' : 'HK';
  for (const item of pages) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(`http://localhost:${port}${prefix}${item.path}`, { waitUntil: 'load' });
    const file = item.photo ?? item.portrait;
    const [w, h] = item.portrait ? [360, 450] : [520, 630];
    const picture =
      file &&
      `data:image/jpeg;base64,${(await sharp(`src/assets/photos/${file}`).rotate().resize(w, h, { fit: 'cover', position: item.crop ?? 'attention' }).jpeg({ quality: 90 }).toBuffer()).toString('base64')}`;
    const id = await page.evaluate(
      ({ item, picture }) => {
        const vote = document.querySelector('.vote:not(.is-closed)');
        const logo = document.querySelector('.site-head svg').outerHTML;
        const heading = item.vote
          ? vote.querySelector('.vote-question').textContent
          : document.querySelector('h1').innerHTML;
        const picks = item.vote
          ? `<p class="picks">${[...vote.querySelectorAll('.vote-pick button')].map((b) => `<b>${b.textContent}</b>`).join('')}</p>`
          : '';
        const role = document.querySelector('.member-role')?.textContent;
        const out = vote?.dataset.q;
        document.body.className = 'card page-band band';
        document.body.innerHTML = `<div class="text"><div><h1>${heading}</h1>${role ? `<p class="role">${role}</p>` : ''}${picks}</div><div class="logo-box">${logo}</div></div>${picture ? `<img src="${picture}" alt=""${item.portrait ? ' class="portrait"' : ''}>` : ''}`;
        const length = document.querySelector('h1').textContent.trim().length;
        const wide = /[\u4e00-\u9fff]/.test(document.querySelector('h1').textContent) ? 2 : 1;
        const size = length * wide > 85 ? 60 : length * wide > 48 ? (wide === 2 ? 62 : 72) : 92;
        document.body.style.setProperty('--h', `${item.portrait ? 84 : picture ? Math.min(size, 62) : size}px`);
        return out;
      },
      { item, picture }
    );
    await page.addStyleTag({
      content: `
        html { --serif: 'Newsreader', 'Noto Serif CJK ${cjk}', serif; --sans: 'Source Sans 3', 'Noto Sans CJK ${cjk}', sans-serif; }
        body.card { display: flex !important; flex-direction: row !important; width: 1200px; height: 630px; min-height: 0; margin: 0; padding: 0; overflow: hidden; background: ${item.ground} !important; color: #f5f2eb !important; }
        .card .text { position: relative; flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 72px 64px 60px 72px; }
        .card h1 { max-width: none !important; margin: 0; font: 500 var(--h)/1.16 var(--serif) !important; letter-spacing: -0.01em; color: #f5f2eb !important; text-wrap: balance; }
        html[lang^='zh'] .card h1 { line-height: 1.36 !important; letter-spacing: 0; }
        .card svg { height: 44px; width: auto; color: #f5f2eb; }
        .card img { width: 520px; height: 630px; object-fit: cover; }
        .card img.portrait { align-self: center; width: 360px; height: 450px; margin-right: 72px; }
        .card .role { margin: 22px 0 0; font: 400 34px/1.3 var(--sans); color: #f5f2eb; }
        .card .picks { display: flex; gap: 18px; margin: 34px 0 0; }
        .card .picks b { min-width: 150px; padding: 14px 30px; border: 2px solid #f5f2eb; border-radius: 4px; font: 600 30px/1.2 var(--sans); text-align: center; color: #f5f2eb; }
      `,
    });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const png = await page.screenshot();
    const name = item.path.split('/').filter(Boolean).join('-');
    const out = `public/share/${lang}/${item.vote ? `vote-${id}` : name}.jpg`;
    await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(out);
    const box = await sharp(png).metadata();
    console.log(out, `${box.width}x${box.height}`, `${Math.round(fs.statSync(out).size / 1024)} KB`);
    await page.close();
  }
}
await browser.close();
await server.stop();
process.exit(0);
