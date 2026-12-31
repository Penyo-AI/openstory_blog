const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { decodeHTML } = require('entities');
const slugs = fs.readdirSync('posts').filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const models = ['/seedance/2.5', '/minimax/h3', '/seedvr/2', '/midjourney', '/gpt-image/2.5', '/nano-banana/2', '/kling/4.0', '/gemini-omni/flash', '/grok-imagine', '/models'];
const origin = process.argv[2];
const dist = path.resolve('.vitepress/dist');
const rewrittenSlugs = [
  'minimax-h3-vs-seedance-2-5-comparison',
  'nano-banana-2-vs-gpt-image-2-5-vs-midjourney',
  'gpt-image-2-5-flare-vs-sunburst-character-sheet-guide',
  'how-to-upscale-ai-video-to-4k-seedvr-2-guide',
  'kling-4-0-vs-seedance-2-5-vs-veo-3-1-comparison',
  'gpt-image-2-6-vs-nano-banana-pro-gemini-3-pro-image',
  'gemini-omni-flash-vs-veo-3-1-vs-happy-horse-ai-video',
  'how-to-move-manga-panels-animate-webtoons-with-ai',
  'image-to-video-vs-text-to-video-ai-filmmaking-workflow',
  'grok-imagine-vs-midjourney-vs-nano-banana-2-storyboards'
];
const plainText = html => decodeHTML(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// Keep in sync with FAQ_HEADING / isQuestion in .vitepress/blog-faq.ts.
const FAQ_HEADING = /^(?:faqs?|frequently asked questions|よくある質問|자주 묻는 질문|preguntas frecuentes)\s*(?:[（(]faqs?[)）])?$/i;
const isQuestion = text => /[?？]$/.test(text) && !/^ready to /i.test(text);
// Tags become spaces in plainText, so compare without whitespace.
const compact = text => text.replace(/[\s\u200b]+/g, '');
/** Questions and answers a reader sees in the built article: <BlogFaq /> or `###` under a FAQ `##`. */
function visibleFaq(html) {
  const article = (html.match(/<article\b[\s\S]*?<\/article>/)?.[0] || '').replace(/<a class="header-anchor"[\s\S]*?<\/a>/g, '');
  const component = /<section aria-labelledby="faq-question-\d+"><h3 id="faq-question-\d+">([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/section>/g;
  const body = article.replace(component, '').split(/(?=<h2\b)/)
    .filter(part => FAQ_HEADING.test(plainText(part.match(/^<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] || '')))
    .flatMap(part => [...part.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h[1-3]\b|<aside\b|<section\b|<\/article>|$)/g)])
    .filter(([, question, answer]) => isQuestion(plainText(question)) && plainText(answer));
  return [...article.matchAll(component), ...body]
    .map(([, question, answer]) => ({ question: plainText(question), answer: plainText(answer) }));
}
function checkFaqAndCard(page, slug, locale) {
  const html = fs.readFileSync(path.join(dist, page), 'utf8');
  const faqs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1])).flatMap(schema => schema['@graph'] || [schema]).filter(node => node['@type'] === 'FAQPage');
  const visible = visibleFaq(html);
  assert.equal(faqs.length, visible.length ? 1 : 0, `${page}: one FAQPage when questions are visible, none otherwise`);
  assert.deepEqual((faqs[0]?.mainEntity || []).map(item => [compact(item.name), compact(item.acceptedAnswer.text)]),
    visible.map(item => [compact(item.question), compact(item.answer)]), `${page}: FAQPage matches the visible questions`);
  const cards = html.match(/<aside class="workflow-cta"[\s\S]*?<\/aside>/g) || [];
  assert.equal(cards.length, 1, `${page}: one workflow card`);
  const tool = /(?:^|-)dubbing(?:-|$)/.test(slug) ? 'ai-subtitles-and-dubbing' : 'ai-short-drama-generator';
  assert(cards[0].includes(`href="https://plotparty.ai${locale ? `/${locale}` : ''}/tools/${tool}"`), `${page}: workflow card link`);
  assert(!cards[0].includes('nofollow'), `${page}: workflow card link is followed`);
}
async function main() {
  for (const slug of slugs) checkFaqAndCard(`${slug}.html`, slug);
  for (const locale of ['ja', 'ko', 'es']) {
    const dir = path.join('i18n', locale, 'posts');
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
      const slug = file.slice(0, -3);
      checkFaqAndCard(path.join('i18n', locale, 'posts', `${slug}.html`), slug, locale);
    }
  }
  const hub = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  for (const slug of slugs) assert(hub.includes(`href="/blog/${slug}"`), `Hub includes ${slug}`);
  const coverBySlug = new Map([...hub.matchAll(/<a class="blog-card__image-link" href="\/blog\/([^"/]+)"[^>]*><img src="([^"]+)"/g)]
    .map(([, slug, src]) => [slug, new URL(src, 'https://plotparty.ai').href]));
  for (const filename of ['index', ...slugs]) {
    const html = fs.readFileSync(path.join(dist, `${filename}.html`), 'utf8');
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] || '';
    for (const label of ['Product &amp; Tools', 'Models', 'Templates', 'Resources', 'Pricing', 'Contact Sales', 'Start Creating']) assert(header.includes(label), `${filename}: shared navigation ${label}`);
    assert(header.includes('/ip?contact=sales'), `${filename}: existing sales dialog destination`);
    assert.equal((html.match(/src="\/blog\/blog-analytics\.js"/g) || []).length, 1, `${filename}: one MPA analytics runtime`);
    assert.equal((html.match(/src="\/blog\/pp-analytics\.js"/g) || []).length, 1, `${filename}: one first-party analytics tracker`);
    assert.equal((html.match(/id="blog-tracking-consent"/g) || []).length, 1, `${filename}: shared cookie preference controls`);
    assert(!/<script[^>]+src="https:\/\/www\.googletagmanager\.com\//.test(html), `${filename}: no Google script before consent`);
  }
  const builtAnalytics = fs.readFileSync(path.join(dist, 'blog-analytics.js'), 'utf8');
  assert(builtAnalytics.length < fs.readFileSync('public/blog-analytics.js', 'utf8').length * 0.8, 'built analytics runtime is minified');
  assert(!builtAnalytics.includes('/*') && builtAnalytics.includes('G-RM2QS8V0LE'), 'built analytics runtime is minified and current');
  const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert(sitemapUrls.every(url => /^https:\/\/plotparty\.ai\/blog(\/|$)/.test(url)), 'sitemap lists only /blog URLs');
  for (const slug of slugs) assert(sitemapUrls.includes(`https://plotparty.ai/blog/${slug}`), `sitemap includes ${slug}`);
  assert(fs.readFileSync(path.join(dist, 'pp-analytics.js'), 'utf8').includes('/openstory_analytics'), 'first-party tracker built');
  for (const filename of ['news', 'seedance-2-5']) {
    const html = fs.readFileSync(path.join(dist, `${filename}.html`), 'utf8');
    assert(!html.includes('src="/blog/blog-analytics.js"'), `${filename}: blog tracking stays scoped to /blog`);
  }
  for (const slug of slugs) {
    const html = fs.readFileSync(path.join(dist, `${slug}.html`), 'utf8');
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${slug}: one H1`);
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${slug}: one canonical`);
    assert(html.includes(`href="https://plotparty.ai/blog/${slug}"`), `${slug}: canonical URL`);
    assert.equal((html.match(/class="studio-callout"/g) || []).length, 2, `${slug}: two inline CTAs`);
    assert(html.includes('class="producer-toc"'), `${slug}: table of contents`);
    const toc = html.match(/aria-label="On this page"[\s\S]*?<\/nav>/)?.[0];
    assert(toc?.includes('href="#'), `${slug}: populated table of contents`);
    assert(!html.includes('src=""'), `${slug}: no empty image sources`);
    for (const model of models) assert(html.includes(`href="https://plotparty.ai${model}"`), `${slug}: model ${model}`);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const posting = schemas.flatMap(s => s['@graph'] || []).find(n => n['@type'] === 'BlogPosting');
    assert(posting, `${slug}: article structured data`);
    const hero = html.match(/<img class="blog-post-cover-image" src="([^"]+)"/)?.[1];
    assert(hero, `${slug}: article hero cover`);
    const cover = new URL(hero, 'https://plotparty.ai').href;
    assert.equal(coverBySlug.get(slug), cover, `${slug}: listing thumbnail matches article cover`);
    assert.equal(html.match(/<meta property="og:image" content="([^"]+)"/)?.[1], cover, `${slug}: Open Graph image`);
    assert.equal(html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1], cover, `${slug}: Twitter share image`);
    assert.deepEqual(posting.image, [cover], `${slug}: structured cover image`);
    if (rewrittenSlugs.includes(slug)) {
      const graph = schemas.flatMap(schema => schema['@graph'] || [schema]);
      const article = graph.find(node => node['@type'] === 'BlogPosting');
      const faqs = graph.filter(node => node['@type'] === 'FAQPage');
      assert.equal(faqs.length, 1, `${slug}: one FAQPage schema`);
      assert.equal(faqs[0].mainEntity.length, 5, `${slug}: five structured questions`);
      const renderedFaq = [...html.matchAll(/<section aria-labelledby="faq-question-\d+"><h3 id="faq-question-\d+">([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/section>/g)];
      assert.equal(renderedFaq.length, 5, `${slug}: five questions rendered without client JavaScript`);
      assert.deepEqual(renderedFaq.map(([, question, answer]) => ({ question: plainText(question), answer: plainText(answer) })),
        faqs[0].mainEntity.map(item => ({ question: item.name, answer: item.acceptedAnswer.text })), `${slug}: visible FAQ matches structured data`);
      assert.equal(article.author.name, 'Sophia Xing', `${slug}: schema author`);
      const lastUpdated = fs.readFileSync(path.join('posts', `${slug}.md`), 'utf8').match(/^lastUpdated:\s*(\S+)/m)?.[1];
      assert(lastUpdated, `${slug}: lastUpdated in frontmatter`);
      assert.equal(article.dateModified, new Date(lastUpdated).toISOString(), `${slug}: revision date`);
      assert(html.includes('class="blog-avatar">SX</div>'), `${slug}: author initials`);
      assert(html.includes('class="blog-post-author-name">Sophia Xing</p>'), `${slug}: visible author`);
      const body = html.match(/<article\b[\s\S]*?<\/article>/)?.[0] || '';
      assert(plainText(body).split(/\s+/).length >= 1200, `${slug}: substantial production guide`);
      assert(body.includes('<table'), `${slug}: specification or workflow comparison`);
      assert(body.includes('href="https://plotparty.ai/tools/'), `${slug}: contextual tool link`);
      assert(body.includes('href="https://plotparty.ai/templates/'), `${slug}: contextual template link`);
      const metadata = fs.readFileSync('.vitepress/theme/data/posts.ts', 'utf8');
      const listing = JSON.parse(metadata.match(new RegExp(`  \\{\\n    "slug": "${slug}"[\\s\\S]*?\\n  \\}`))[0]);
      assert.equal(listing.title, article.headline, `${slug}: listing title matches article`);
      assert.equal(listing.description, article.description, `${slug}: listing description matches article`);
      assert.equal(listing.author, article.author.name, `${slug}: listing author matches article`);
      assert(html.includes(`· ${listing.readingTime} min read`), `${slug}: reading time matches listing`);
    }
    // Validate every rendered local /blog link and asset against the build output.
    for (const [, url] of html.matchAll(/(?:href|src)="(\/blog\/[^"?#]*)/g)) {
      const relative = decodeURIComponent(url.slice('/blog/'.length));
      const file = relative ? path.join(dist, relative) : path.join(dist, 'index.html');
      assert(fs.existsSync(file) || fs.existsSync(`${file}.html`), `${slug}: local link ${url}`);
    }
    if (origin) {
      const legacy = await fetch(`${origin}/page/blog/posts/${slug}?utm_source=seo-audit`, { redirect: 'manual' });
      assert.equal(legacy.status, 301, `${slug}: legacy 301`);
      assert.equal(legacy.headers.get('location'), `/blog/${slug}?utm_source=seo-audit`, `${slug}: query preserved`);
      assert.equal((await fetch(`${origin}/blog/${slug}`)).status, 200, `${slug}: destination 200`);
    }
  }
  const tutorial = fs.readFileSync(path.join(dist, 'creating-drama-episode-plot-party-tutorial.html'), 'utf8');
  assert(!tutorial.includes('youtube.com/embed'), 'no broken YouTube iframe');
  if (origin) {
    for (const route of ['/page/blog', '/page/blog/', '/blog/']) {
      const response = await fetch(`${origin}${route}`, { redirect: 'manual' });
      assert.equal(response.status, 301); assert.equal(response.headers.get('location'), '/blog');
    }
    for (const route of ['/blog', '/blog/sitemap.xml', '/page/news', '/page/news/names-on-the-marquee']) {
      assert.equal((await fetch(`${origin}${route}`)).status, 200, route);
    }
    for (const [route, location] of [['/page/seedance-2-5', '/seedance/2.5'], ['/page/sitemap.xml', '/blog/sitemap.xml']]) {
      const response = await fetch(`${origin}${route}`, { redirect: 'manual' });
      assert.equal(response.status, 301, route);
      assert.equal(new URL(response.headers.get('location'), origin).pathname, location, route);
    }
  }
  console.log(`SEO audit passed: ${slugs.length} articles${origin ? ', live redirects and section routes' : ''}.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
