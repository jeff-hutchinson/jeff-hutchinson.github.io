import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const squareUrl = 'https://laurievillefarms.square.site/';

const legacyProductRedirects = {
  '/products/': squareUrl,
  '/products/woodenware/': squareUrl,
  '/products/honey/': squareUrl,
  '/products/woodenware/reversible-bottom-board/': squareUrl,
  '/products/woodenware/deluxe-miller-hive-feeder/': squareUrl,
  '/products/woodenware/deep-hive-body/': squareUrl,
  '/products/woodenware/winter-candy-board/': squareUrl,
  '/products/woodenware/standard-inner-cover/': squareUrl,
  '/products/woodenware/deep-frames-black/': squareUrl,
  '/products/woodenware/insulated-telescoping-outer-cover/': squareUrl,
  '/products/woodenware/standard-medium-hive-body/': squareUrl,
  '/products/woodenware/screened-bottom-board/': squareUrl,
  '/products/woodenware/medium-frames-white/': squareUrl,
  '/products/honey/1lb-honey/': squareUrl,
  '/products/honey/2lb-honey/': squareUrl,
};

const excludedSitemapPaths = new Set([
  '/admin-inventory/',
  '/coming-soon/',
  ...Object.keys(legacyProductRedirects),
]);

export default defineConfig({
  site: 'https://laurievillefarms.com',
  base: '/',
  redirects: legacyProductRedirects,
  integrations: [
    sitemap({
      filter: (page) => !excludedSitemapPaths.has(new URL(page).pathname),
    })
  ],
});
