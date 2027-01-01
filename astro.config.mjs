// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Members' pages are at their first name: /justin, /ka-hei. Their full name
// (/ka-hei-ng) and the first address they had (/team/ka-hei-ng) forward there,
// in each language. Taken from src/content/team/, so new members are included.
const members = readdirSync('src/content/team').flatMap((file) => {
  const text = readFileSync(`src/content/team/${file}`, 'utf8');
  const name = text.match(/^name: "(.+)"/m)?.[1];
  if (!name || /^draft: true/m.test(text)) return [];
  const first = (name.split(' ').slice(0, -1).join(' ') || name).toLowerCase().replaceAll(' ', '-');
  const full = file.replace(/^\d+-|\.md$/g, '');
  return ['', '/zh', '/zh-hans'].flatMap((lang) =>
    [`${lang}/team/${full}`, `${lang}/${full}`]
      .filter((from) => from !== `${lang}/${first}`)
      .map((from) => [from, `${lang}/${first}/`])
  );
});

// The old URLs below only redirect, so they stay out of the sitemap.
const redirects = {
  '/research': '/policy/',
  '/programs': '/teaching/',
  // Traditional Chinese lives at /zh; catch the explicit script code too.
  '/zh-hant': '/zh/',
  ...Object.fromEntries(members),
};

// Static output — no server needed, deploys free to Netlify or Cloudflare
// Pages. MDX is enabled so content files can use components if ever needed.
export default defineConfig({
  // The live domain. Canonical URLs, the language links in every page's
  // <head>, the sitemap and robots.txt are all built from this.
  site: 'https://aiforgoodhk.org',
  integrations: [
    // Drafts of pages, kept in drafts/ and never published. To look at them:
    //   DRAFTS=1 npx astro dev     then open /drafts/home-1 to home-4
    process.env.DRAFTS && {
      name: 'drafts',
      hooks: {
        'astro:config:setup': ({ injectRoute }) =>
          ['1', '2', '3', '4'].forEach((n) =>
            injectRoute({ pattern: `/drafts/home-${n}`, entrypoint: `./drafts/home/home-${n}.astro` })
          ),
      },
    },
    mdx(),
    // sitemap-index.xml, listing every page with its other-language versions
    // so search engines can pair them up.
    // Redirects and the noindex thank-you pages are left out.
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return (
          !Object.keys(redirects).some((from) => path === `${from}/`) &&
          !path.endsWith('/thanks/')
        );
      },
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh-Hant', 'zh-hans': 'zh-Hans' },
      },
    }),
  ],
  // The site was restructured around its two pillars; keep old URLs working.
  // (/about is a real page again, so it is no longer redirected.)
  redirects,
});
