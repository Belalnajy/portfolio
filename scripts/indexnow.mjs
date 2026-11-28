#!/usr/bin/env node
/**
 * IndexNow ping: tells Bing (and through it ChatGPT Search and Copilot),
 * Yandex, Naver and Seznam that pages changed, instead of waiting for their
 * crawlers to come round. Google does not take IndexNow; it reads the sitemap
 * submitted in Search Console.
 *
 * Reads the live sitemap, so run it after a deploy, never before:
 *   npm run indexnow                     # URLs whose lastmod is in the last 7 days
 *   npm run indexnow:all                 # every sitemap URL
 *   npm run indexnow -- --dry-run        # print the exact payload, send nothing
 *   npm run indexnow:all -- --dry-run    # the same, for every URL
 *   node scripts/indexnow.mjs --days 30  # widen the window
 *
 * The deploy workflow (.github/workflows/indexnow.yml) runs the plain
 * 7-day form after every production deploy; `npm run indexnow:all` is the
 * manual "resubmit everything" for a change that touched many pages at once.
 *
 * The key is public by design: the engines verify ownership by fetching
 * https://www.belalnagy.com/<key>.txt and comparing its contents.
 */
const SITE = 'https://www.belalnagy.com';
const KEY = '1b204111ec45dcfc9d6895d64d56a610';

const args = process.argv.slice(2);
const all = args.includes('--all');
const dryRun = args.includes('--dry-run');
const daysArg = args.indexOf('--days');
const days = daysArg >= 0 ? Number(args[daysArg + 1]) : 7;

const keyRes = await fetch(`${SITE}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file ${SITE}/${KEY}.txt is not live yet. Deploy first.`);
  process.exit(1);
}

const sitemapRes = await fetch(`${SITE}/sitemap.xml`);
if (!sitemapRes.ok) {
  console.error(`Could not read ${SITE}/sitemap.xml: ${sitemapRes.status} ${sitemapRes.statusText}`);
  process.exit(1);
}
const xml = await sitemapRes.text();
const cutoff = Date.now() - days * 86_400_000;
const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, block]) => ({
    loc: block.match(/<loc>(.*?)<\/loc>/)?.[1],
    lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
  }))
  .filter(({ loc, lastmod }) => loc && (all || (lastmod && Date.parse(lastmod) >= cutoff)))
  .map(({ loc }) => loc);

if (!urls.length) {
  console.log(`No sitemap URLs changed in the last ${days} days; nothing to send.`);
  process.exit(0);
}

const payload = {
  host: new URL(SITE).host,
  key: KEY,
  keyLocation: `${SITE}/${KEY}.txt`,
  urlList: urls,
};

console.log(`${urls.length} URL(s)${all ? '' : ` changed in the last ${days} days`}:`);
if (dryRun) {
  console.log('Dry run, nothing sent. POST https://api.indexnow.org/indexnow');
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}
for (const url of urls) console.log(`  ${url}`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

// 200 = accepted, 202 = accepted, key validation pending.
console.log(`IndexNow: ${res.status} ${res.statusText}`);
if (res.status >= 300) {
  console.error(await res.text());
  process.exit(1);
}
