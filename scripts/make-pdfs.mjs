// Make the PDFs people can download, from the pages themselves.
//
//   npm run build && npm run pdfs
//   npm run pdfs -- sample-lesson worksheet     (only these)
//
// Run it again whenever the words of a proposal, the AI for All story,
// "On the record" or the sample lesson change, and commit the files it writes
// to public/research/ and public/lessons/.
// It needs Playwright with Chromium, and the Noto CJK fonts for Chinese
// (on Ubuntu: apt install fonts-noto-cjk).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { preview } from 'astro';

const { chromium } = createRequire(import.meta.url)('playwright');
const port = 4399;
const server = await preview({ root: '.', server: { port }, logLevel: 'error' });
const browser = await chromium.launch();

const langs = { en: '', zh: '/zh', hans: '/zh-hans' };
const jobs = [
  // `keep` prints only those parts of a page; a proposal prints whole
  { name: 'ai-for-all', path: '/policy/', keep: ['#ai-for-all', '#record'] },
  { name: 'think-first', path: '/policy/think-first/' },
  { name: 'retrain-before-redundancy', path: '/policy/retrain-before-redundancy/' },
  { name: 'sample-lesson', dir: 'lessons', path: '/teaching/sample-lesson/' },
  { name: 'worksheet', dir: 'lessons', path: '/teaching/sample-lesson/', keep: ['#worksheet'] },
].filter((job) => process.argv.length < 3 || process.argv.includes(job.name));
const words = {
  en: { site: 'AI For Good Hong Kong', title: 'AI for All' },
  zh: { site: 'AI For Good 香港', title: 'AI for All' },
  hans: { site: 'AI For Good 香港', title: 'AI for All' },
};

const style = (cjk) => `
  html { --serif: 'Newsreader', 'Noto Serif CJK ${cjk}', serif; --sans: 'Source Sans 3', 'Noto Sans CJK ${cjk}', sans-serif; font-size: 13px; }
  body { background: #fff !important; }
  .pdf-head { display: flex; justify-content: space-between; align-items: end; padding-bottom: 12px; margin-bottom: 22px; border-bottom: 1px solid #16171b; font: 400 11px/1.4 var(--sans); color: #55585f; }
  .pdf-head svg { height: 24px; width: auto; color: #16171b; }
  .wrap { max-width: none !important; width: 100% !important; padding: 0 !important; margin: 0 !important; }
  .sec, .page-top, .page-band { padding: 0 0 22px !important; margin: 0 !important; background: none !important; border: 0 !important; color: #16171b !important; }
  .page-band *, .page-top * { color: inherit !important; }
  .drawn-under { background: none !important; }
  .drawn-under::after { display: none !important; }
  .rail, .after-case, .page-top .wrap { display: block !important; }
  .rail-head { position: static !important; margin: 0 0 12px !important; max-width: none !important; }
  .after-case .sources { margin-top: 22px; }
  .take, .share, .back, .sources .textlink, .hand-note, .margin-note, .paper-meta p, summary::after, summary::before { display: none !important; }
  .paper, .cite, .paper p, .paper li, .prose, .prose p, .lead, .case p, .record-asked, .record-list p { max-width: none !important; }
  .paper table { display: table !important; }
  .paper h3 { margin-top: 1.6em !important; }
  h1 { font-size: 27px !important; line-height: 1.2 !important; max-width: none !important; }
  h2 { font-size: 21px !important; }
  h3, h4, dt, .person-head, .record-asked, .paper p:has(+ table) { break-after: avoid; }
  .record-asked, .record-list li, .paper li, .paper table, tr, .meters, figure { break-inside: avoid; }
  a { color: inherit; }
  .lesson-sheet, .sheet { max-width: none !important; break-inside: avoid; }
  .sec:has(#worksheet) { break-before: page; }
  .pdf-head + .sec { break-before: auto !important; }
  .pdf-head + .sec .lesson-sheet { break-before: auto !important; }
  .rail-head:has(#worksheet) { display: none; }
  p:has(+ ul), p:has(+ ol) { break-after: avoid; }
  /* Room to write by hand */
  .lesson-sheet .sheet { padding: 26px 28px 30px !important; font-size: 16px; }
  .lesson-sheet .sheet-title { font-size: 24px !important; margin-block: 4px 14px !important; }
  .lesson-sheet td { height: 84px; }
  .lesson-sheet table { table-layout: fixed; width: 100% !important; }
  .lesson-sheet .blank { width: 185px !important; }
  .lesson-sheet th { padding-block: 10px !important; font-size: 13px !important; }
  .lesson-sheet table { margin-bottom: 34px !important; }
  .lesson-sheet li { padding-block: 26px 20px !important; font-size: 17px !important; line-height: 2.5 !important; }
  .sec:has(#worksheet) .lesson-sheet { break-before: auto !important; }
`;

for (const [lang, prefix] of Object.entries(langs)) {
  for (const job of jobs) {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1200 }, reducedMotion: 'reduce' });
    const url = `${prefix}${job.path}`;
    await page.goto(`http://localhost:${port}${url}`, { waitUntil: 'load' });
    await page.addStyleTag({ content: style(lang === 'hans' ? 'SC' : 'HK') });
    await page.evaluate(
      ({ keep, w, url }) => {
        const main = document.querySelector('main');
        if (keep) {
          const parts = keep.map((s) => document.querySelector(s).closest('section'));
          main.replaceChildren(...parts);
          // "On the record" already lists these, with dates
          document.querySelector('aside.sources')?.remove();
        }
        document.querySelectorAll('details').forEach((d) => (d.open = true));
        document.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
        const head = document.createElement('div');
        head.className = 'pdf-head';
        head.innerHTML = document.querySelector('.site-head svg').outerHTML;
        const note = document.createElement('span');
        note.textContent = `aiforgoodhk.org${url}`;
        head.append(note);
        main.prepend(head);
        document.title = keep?.includes('#worksheet') ? `${document.querySelector('.sheet-name').textContent}: ${w.site}` : keep ? `${w.title}: ${w.site}` : document.title;
        // Links inside the site still work from the PDF
        document.querySelectorAll('main a[href^="/"], main a[href^="#"]').forEach((a) => {
          a.href = new URL(a.getAttribute('href'), `https://aiforgoodhk.org${url}`).href;
        });
      },
      { keep: job.keep, w: words[lang], url }
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    });
    const dir = `public/${job.dir ?? 'research'}`;
    fs.mkdirSync(dir, { recursive: true });
    const file = `${dir}/${job.name}-${lang}.pdf`;
    await page.pdf({
      path: file,
      format: 'A4',
      margin: { top: '16mm', bottom: '18mm', left: '18mm', right: '18mm' },
      printBackground: true,
      tagged: true,
      outline: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="width:100%;font-size:8px;color:#55585f;text-align:center;font-family:sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    });
    console.log(file, `${Math.round(fs.statSync(file).size / 1024)} KB`);
    await page.close();
  }
}
await browser.close();
await server.stop();
process.exit(0);
