import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const squareUrl = 'https://laurievillefarms.square.site/';
const squareWoodenwareUrl = 'https://laurievillefarms.square.site/shop/woodenware/ZA3PM33XWHWGL72MYEZYU3JL';
const squareHoneyUrl = 'https://laurievillefarms.square.site/shop/honey/W7XJ6ANVQQLBF4KMLZMWARF4';

const legacyProductRedirects = {
  '/products/': squareUrl,
  '/products/woodenware/': squareWoodenwareUrl,
  '/products/honey/': squareHoneyUrl,
  '/products/woodenware/reversible-bottom-board/': squareWoodenwareUrl,
  '/products/woodenware/deluxe-miller-hive-feeder/': squareWoodenwareUrl,
  '/products/woodenware/deep-hive-body/': squareWoodenwareUrl,
  '/products/woodenware/winter-candy-board/': squareWoodenwareUrl,
  '/products/woodenware/standard-inner-cover/': squareWoodenwareUrl,
  '/products/woodenware/deep-frames-black/': squareWoodenwareUrl,
  '/products/woodenware/insulated-telescoping-outer-cover/': squareWoodenwareUrl,
  '/products/woodenware/standard-medium-hive-body/': squareWoodenwareUrl,
  '/products/woodenware/screened-bottom-board/': squareWoodenwareUrl,
  '/products/woodenware/medium-frames-white/': squareWoodenwareUrl,
  '/products/honey/1lb-honey/': squareHoneyUrl,
  '/products/honey/2lb-honey/': squareHoneyUrl,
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
