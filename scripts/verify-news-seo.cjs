// Acceptance checks for Plot Party News (/page/news) after `npm run build`.
//   node scripts/verify-news-seo.cjs                  # build output only
//   node scripts/verify-news-seo.cjs https://plotparty.ai   # also live routes
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const origin = process.argv[2];
const dist = path.resolve('.vitepress/dist');
const read = file => fs.readFileSync(path.join(dist, file), 'utf8');
const NEWS = 'https://plotparty.ai/page/news';
const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const schemas = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(m => JSON.parse(m[1])).flatMap(s => s['@graph'] || [s]);
const ISO_TZ = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

function pageFile(url) {
  const rel = url.slice(NEWS.length).replace(/^\//, '');
  return rel ? `news/${rel}.html` : 'news.html';
}

function assertNoHeadingsInChrome(file, html) {
  for (const block of html.match(/<(header|nav)\b[\s\S]*?<\/\1>/g) || []) {
    assert(!/<h2\b/.test(block), `${file}: no <h2> inside <header>/<nav>`);
  }
}

async function main() {
  // 1. Standalone sitemap: every /page/news URL, nothing else, and only here.
  const newsSitemap = read('news/sitemap.xml');
  const urls = locs(newsSitemap);
  assert(urls.includes(NEWS), 'news sitemap lists /page/news');
  assert(urls.every(url => url === NEWS || url.startsWith(`${NEWS}/`)), 'news sitemap lists only /page/news URLs');
  assert(newsSitemap.match(/<lastmod>/g).length === urls.length, 'every news URL has lastmod');
  assert(!locs(read('sitemap.xml')).some(url => url.includes('/page/news')), 'blog sitemap excludes /page/news');
  const issueUrls = urls.filter(url => url !== NEWS && !url.includes('/topic/'));
  const topicUrls = urls.filter(url => url.includes('/topic/'));
  assert(issueUrls.length > 0 && topicUrls.length > 0, 'news sitemap lists issues and topics');

  // 2. RSS 2.0 feed with full HTML and banner.
  const rss = read('news/rss.xml');
  assert(rss.startsWith('<?xml') && rss.includes('<rss version="2.0"'), 'RSS 2.0 document');
  const items = rss.match(/<item>[\s\S]*?<\/item>/g) || [];
  assert.equal(items.length, issueUrls.length, 'one RSS item per issue');
  for (const item of items) {
    const link = item.match(/<link>([^<]+)<\/link>/)[1];
    assert(issueUrls.includes(link), `RSS link is a canonical issue URL: ${link}`);
    assert(item.includes(`<guid isPermaLink="true">${link}</guid>`), `${link}: guid`);
    assert(/<pubDate>\w{3}, \d{2} \w{3} \d{4} \d{2}:\d{2}:\d{2} GMT<\/pubDate>/.test(item), `${link}: RFC 822 pubDate`);
    assert(/<description>[^<]+<\/description>/.test(item), `${link}: description`);
    const html = item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/)?.[1] || '';
    assert(html.includes('<img src="https://plotparty.ai/blog/images/news/'), `${link}: banner in content`);
    assert(html.includes('Why it matters:') && html.includes('Source: <a href="http'), `${link}: full issue body`);
    assert(/<enclosure url="https:[^"]+" length="\d+" type="image\/[^"]+" \/>/.test(item), `${link}: enclosure`);
    assert(item.includes('<media:content url="https:'), `${link}: media:content`);
  }

  // 4. Titles, OG, JSON-LD, alternate RSS link; 3. no <h2> in header/nav.
  for (const url of urls) {
    const file = pageFile(url);
    const html = read(file);
    const title = html.match(/<title>([^<]*)<\/title>/)[1];
    assert(!title.includes('Plot Party Blog'), `${file}: no Blog title suffix`);
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${file}: one canonical`);
    assert(html.includes(`<link rel="canonical" href="${url}">`), `${file}: canonical URL`);
    assert(html.includes(`<link rel="alternate" type="application/rss+xml" title="Plot Party News" href="${NEWS}/rss.xml">`), `${file}: RSS alternate link`);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${file}: one H1`);
    assertNoHeadingsInChrome(file, html);
    if (url === NEWS) {
      assert.equal(title, 'Plot Party News | AI Short Drama &amp; Microdrama Weekly Brief', 'index title');
      assert(html.includes('class="news-subscribe"'), 'index: subscribe slot');
    } else {
      assert(title.endsWith(' | Plot Party News'), `${file}: title suffix`);
    }
    if (issueUrls.includes(url)) {
      assert(html.includes('<meta property="og:type" content="article">'), `${file}: og:type article`);
      const article = schemas(html).find(s => s['@type'] === 'NewsArticle');
      assert(article, `${file}: NewsArticle JSON-LD`);
      assert(article.author?.name, `${file}: NewsArticle author`);
      const week = html.match(/<p class="news-hero__date">([^<]*)<\/p>/)?.[1];
      const unqualifiedTitle = title.replace(` — ${week} | Plot Party News`, ' | Plot Party News');
      assert.equal(`${article.headline} | Plot Party News`, unqualifiedTitle.replace(/&amp;/g, '&'), `${file}: headline matches SEO title`);
      assert(ISO_TZ.test(article.datePublished) && ISO_TZ.test(article.dateModified), `${file}: ISO 8601 dates with timezone`);
      // 5. Footer modules.
      assert(html.includes('class="news-subscribe"'), `${file}: subscribe slot`);
      assert(html.includes('class="news-related"') && /class="news-related"[\s\S]*?<li><a href=/.test(html), `${file}: related links`);
      assert(html.includes('class="news-pager"'), `${file}: prev/next navigation`);
    }
    if (topicUrls.includes(url)) {
      assert(schemas(html).some(s => s['@type'] === 'CollectionPage'), `${file}: CollectionPage JSON-LD`);
    }
  }
  const titles = urls.map(url => read(pageFile(url)).match(/<title>([^<]*)<\/title>/)[1]);
  assert.equal(new Set(titles).size, titles.length, 'unique titles across news pages');

  if (origin) {
    for (const url of urls) {
      const route = new URL(url).pathname;
      assert.equal((await fetch(`${origin}${route}`, { redirect: 'manual' })).status, 200, route);
    }
    const feed = await fetch(`${origin}/page/news/rss.xml`);
    assert.equal(feed.status, 200, 'rss.xml 200');
    assert(feed.headers.get('content-type')?.startsWith('application/rss+xml'), 'rss.xml content type');
    assert.equal((await fetch(`${origin}/page/news/sitemap.xml`)).status, 200, 'news sitemap 200');
  }
  console.log(`News SEO audit passed: ${issueUrls.length} issues, ${topicUrls.length} topics${origin ? ', live routes' : ''}.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
