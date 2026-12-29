// SEO for Plot Party News (/page/news). Kept apart from the blog: its own
// <title> suffix, canonical URLs, JSON-LD, sitemap (/page/news/sitemap.xml) and
// RSS feed (/page/news/rss.xml). Everything is derived from theme/data/news.ts.
import fs from 'node:fs/promises'
import path from 'node:path'
import type { HeadConfig, PageData } from 'vitepress'
import {
  NEWS_AUTHOR, NEWS_DESCRIPTION, NEWS_RSS_URL, NEWS_TITLE, NEWS_URL,
  activeNewsTopics, defaultNewsRelatedLinks, findNewsIssue, newsIssueUrl, newsIssues,
  newsIssuesForTopic, newsTopics, newsTopicUrl, scrollItems, validateNewsIssues, type NewsIssue
} from './theme/data/news'
import { findNewsTranslation, newsIndexLocales, newsIssueLocales } from './i18n-content'
import {
  LOCALE_LABELS, OG_LOCALES, UI, isI18nLocale, localizeNewsIssue, newsIndexPath, newsIssuePath, type PageLocale
} from './theme/data/i18n'

const siteUrl = 'https://plotparty.ai'
const publisher = { '@type': 'Organization', name: 'Plot Party', url: siteUrl }
const author = { '@type': 'Organization', name: NEWS_AUTHOR, url: NEWS_URL }

const absolute = (url: string) => new URL(url, siteUrl).href
const jsonLd = (value: unknown): HeadConfig =>
  ['script', { type: 'application/ld+json' }, JSON.stringify(value).replace(/</g, '\\u003c')]
const modifiedAt = (issue: NewsIssue) => issue.dateModified || issue.datePublished
const latestOf = (dates: string[]) => dates.reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a))

function itemList(issues: NewsIssue[]) {
  return {
    '@type': 'ItemList',
    itemListElement: issues.map((issue, index) => ({
      '@type': 'ListItem', position: index + 1, url: newsIssueUrl(issue.slug), name: issue.title
    }))
  }
}

/** Translated News (spec 01): i18n/[locale]/news.md and i18n/[locale]/news/[slug].md. */
const I18N_NEWS = /^i18n\/([a-z]{2})\/news(?:\.md|\/([^/]+)\.md)$/

function hreflangLinks(locales: PageLocale[], pathFor: (locale: PageLocale) => string): HeadConfig[] {
  if (locales.length < 2) return []
  return [
    ...locales.map((locale): HeadConfig => ['link', { rel: 'alternate', hrefLang: locale, href: `${siteUrl}${pathFor(locale)}` }]),
    ['link', { rel: 'alternate', hrefLang: 'x-default', href: `${siteUrl}${pathFor('en')}` }]
  ]
}

function breadcrumb(items: Array<[string, string]>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item }))
  }
}

/**
 * Fills title, description and head for News pages. Returns false for any
 * other page so the blog's own transform runs instead.
 */
export function applyNewsPageData(pageData: PageData): boolean {
  const rel = pageData.relativePath
  const localized = I18N_NEWS.exec(rel)
  if (!localized && rel !== 'news.md' && !rel.startsWith('news/')) return false
  if (localized && !isI18nLocale(localized[1])) throw new Error(`${rel}: unsupported locale`)
  const locale: PageLocale = localized && isI18nLocale(localized[1]) ? localized[1] : 'en'
  let alternates: PageLocale[] = []
  let pathFor: (code: PageLocale) => string = newsIndexPath

  let title: string
  let description: string
  let url: string
  let image: string | undefined
  let ogType = 'website'
  const head: HeadConfig[] = []

  if (localized && locale !== 'en') {
    validateNewsIssues()
    const ui = UI[locale]
    const slug = localized[2]
    if (!slug) {
      const issues = newsIssues.flatMap(issue => {
        const t = findNewsTranslation(issue.slug, locale)
        return t ? [localizeNewsIssue(issue, t)] : []
      })
      title = `${ui.newsIndexTitle} | Plot Party News`
      description = ui.newsIndexDeck
      url = `${siteUrl}${newsIndexPath(locale)}`
      image = issues[0] && absolute(issues[0].banner)
      pageData.titleTemplate = false
      alternates = newsIndexLocales()
      head.push(jsonLd({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': url, url, name: 'Plot Party News', description, inLanguage: locale, publisher,
        isPartOf: { '@type': 'WebSite', name: 'Plot Party', url: siteUrl },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: issues.map((issue, index) => ({
            '@type': 'ListItem', position: index + 1, url: `${siteUrl}${newsIssuePath(issue.slug, locale)}`, name: issue.title
          }))
        }
      }))
    } else {
      const english = findNewsIssue(slug)
      const t = findNewsTranslation(slug, locale)
      if (!english || !t) throw new Error(`Unknown translated news issue page: ${rel}`)
      const issue = localizeNewsIssue(english, t)
      title = t.seoTitle
      description = t.metaDescription
      url = `${siteUrl}${newsIssuePath(slug, locale)}`
      image = absolute(issue.banner)
      ogType = 'article'
      pageData.titleTemplate = ':title | Plot Party News'
      alternates = newsIssueLocales(slug)
      pathFor = (code) => newsIssuePath(slug, code)
      head.push(['meta', { property: 'article:published_time', content: issue.datePublished }])
      head.push(['meta', { property: 'article:modified_time', content: modifiedAt(issue) }])
      head.push(jsonLd({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'NewsArticle',
            '@id': `${url}#article`,
            headline: issue.title,
            description,
            url,
            inLanguage: locale,
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            datePublished: issue.datePublished,
            dateModified: modifiedAt(issue),
            image: [image],
            author,
            publisher: { ...publisher, logo: { '@type': 'ImageObject', url: `${siteUrl}/blog/images/logo/logo-black-1.png` } },
            isPartOf: { '@type': 'CollectionPage', name: 'Plot Party News', url: `${siteUrl}${newsIndexPath(locale)}` },
            translationOfWork: { '@id': `${newsIssueUrl(slug)}#article` }
          },
          breadcrumb([['Plot Party News', `${siteUrl}${newsIndexPath(locale)}`], [issue.title, url]])
        ]
      }))
    }
  } else if (rel === 'news.md') {
    validateNewsIssues()
    alternates = newsIndexLocales()
    title = NEWS_TITLE
    description = NEWS_DESCRIPTION
    url = NEWS_URL
    image = newsIssues[0] && absolute(newsIssues[0].banner)
    pageData.titleTemplate = false
    head.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': url, url, name: 'Plot Party News', description, publisher,
      isPartOf: { '@type': 'WebSite', name: 'Plot Party', url: siteUrl },
      mainEntity: itemList(newsIssues)
    }))
  } else if (rel.startsWith('news/topic/')) {
    const tag = String(pageData.params?.tag)
    const topic = newsTopics[tag]
    if (!topic) throw new Error(`Unknown news topic page: ${rel}`)
    const issues = newsIssuesForTopic(tag)
    title = `${topic.name} News`
    description = topic.description
    url = newsTopicUrl(tag)
    image = issues[0] && absolute(issues[0].banner)
    pageData.titleTemplate = ':title | Plot Party News'
    head.push(jsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', '@id': url, url, name: `${topic.name} News`, description, publisher,
          isPartOf: { '@type': 'CollectionPage', name: 'Plot Party News', url: NEWS_URL },
          mainEntity: itemList(issues) },
        breadcrumb([['Plot Party News', NEWS_URL], [`${topic.name} News`, url]])
      ]
    }))
  } else {
    const slug = String(pageData.params?.slug)
    const issue = findNewsIssue(slug)
    if (!issue) throw new Error(`Unknown news issue page: ${rel}`)
    alternates = newsIssueLocales(slug)
    pathFor = (code) => newsIssuePath(slug, code)
    title = issue.title
    description = issue.description
    url = newsIssueUrl(slug)
    image = absolute(issue.banner)
    ogType = 'article'
    // Keep repeated headlines distinct in browser tabs without renaming older issues.
    const repeatsOlderHeadline = newsIssues.some(other =>
      other.title === issue.title && Date.parse(other.datePublished) < Date.parse(issue.datePublished))
    pageData.titleTemplate = repeatsOlderHeadline
      ? `:title — ${issue.week} | Plot Party News`
      : ':title | Plot Party News'
    head.push(['meta', { property: 'article:published_time', content: issue.datePublished }])
    head.push(['meta', { property: 'article:modified_time', content: modifiedAt(issue) }])
    head.push(['meta', { property: 'article:author', content: NEWS_AUTHOR }])
    for (const tag of issue.tags) head.push(['meta', { property: 'article:tag', content: newsTopics[tag].name }])
    head.push(jsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'NewsArticle',
          '@id': `${url}#article`,
          headline: issue.title,
          ...(issue.editorialTitle !== issue.title ? { alternativeHeadline: issue.editorialTitle } : {}),
          description,
          url,
          mainEntityOfPage: { '@type': 'WebPage', '@id': url },
          datePublished: issue.datePublished,
          dateModified: modifiedAt(issue),
          image: [image],
          author,
          publisher: { ...publisher, logo: { '@type': 'ImageObject', url: `${siteUrl}/blog/images/logo/logo-black-1.png` } },
          isPartOf: { '@type': 'CollectionPage', name: 'Plot Party News', url: NEWS_URL },
          about: issue.tags.map(tag => newsTopics[tag].name)
        },
        breadcrumb([['Plot Party News', NEWS_URL], [issue.title, url]])
      ]
    }))
    // Read by admin → Blog Subscriptions (openstory_backend admin/services.py
    // _news_meta): email subject and the Production Kit CTA for the newsletter.
    head.push(['script', { type: 'application/json', id: 'pp-newsletter' }, JSON.stringify({
      slug: issue.slug,
      title: issue.title,
      editorialTitle: issue.editorialTitle,
      subject: issue.editorialTitle || issue.title,
      productionKit: issue.productionKit ?? null
    }).replace(/</g, '\\u003c')])
    // Loads the Production Kit card and handles its button; see NewsProductionKit.vue.
    head.push(['script', { src: '/blog/news-production-kit.js', defer: '' }])
  }
  // Email signup on every News page (index, topics, issues); see NewsSubscribe.vue.
  head.push(['script', { src: '/blog/news-subscribe.js', defer: '' }])

  pageData.title = title
  pageData.description = description
  const fm = pageData.frontmatter
  fm.title = title
  fm.description = description
  if (locale === 'en') delete fm.locale
  else fm.locale = locale
  if (alternates.length > 1) {
    fm.i18nAlternates = alternates.map((code) => ({ locale: code, label: LOCALE_LABELS[code], href: pathFor(code) }))
  } else delete fm.i18nAlternates
  const og = (property: string, content: string): HeadConfig => ['meta', { property, content }]
  const twitter = (name: string, content: string): HeadConfig => ['meta', { name, content }]
  fm.head = [
    ['link', { rel: 'canonical', href: url }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Plot Party News', href: NEWS_RSS_URL }],
    og('og:title', title),
    og('og:description', description),
    og('og:url', url),
    og('og:type', ogType),
    og('og:site_name', 'Plot Party'),
    ...(locale !== 'en' ? [og('og:locale', OG_LOCALES[locale])] : []),
    ...(image ? [og('og:image', image)] : []),
    twitter('twitter:card', image ? 'summary_large_image' : 'summary'),
    twitter('twitter:title', title),
    twitter('twitter:description', description),
    ...(image ? [twitter('twitter:image', image)] : []),
    ...hreflangLinks(alternates, pathFor),
    ...head
  ]
  return true
}

const escapeXml = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;')
const escapeHtml = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const cdata = (value: string) => `<![CDATA[${value.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`
const rfc822 = (iso: string) => new Date(iso).toUTCString()

const imageTypes: Record<string, string> = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml'
}

/** Clean, inline-style-free issue HTML for RSS-to-email ingestion. */
function issueHtml(issue: NewsIssue): string {
  const url = newsIssueUrl(issue.slug)
  const related = issue.relatedLinks?.length ? issue.relatedLinks : defaultNewsRelatedLinks
  const link = (href: string, text: string) => `<a href="${escapeHtml(absolute(href))}">${escapeHtml(text)}</a>`
  return [
    `<p><img src="${escapeHtml(absolute(issue.banner))}" alt="${escapeHtml(issue.bannerAlt)}" width="1200" style="max-width:100%;height:auto" /></p>`,
    `<p><em>${escapeHtml(issue.week)}</em></p>`,
    `<p>${escapeHtml(issue.deck)}</p>`,
    '<h2>The 30-Second Scroll</h2>',
    `<ol>${scrollItems(issue).map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`,
    '<h2>The Big Drop</h2>',
    ...issue.stories.map((story, index) => [
      `<h3>${index + 1}. ${escapeHtml(story.title)}</h3>`,
      `<p><em>${escapeHtml(story.date)}</em></p>`,
      `<p>${escapeHtml(story.body)}</p>`,
      story.context ? `<p>${escapeHtml(story.context)}</p>` : '',
      `<p><strong>Why it matters:</strong> ${escapeHtml(story.why)}</p>`,
      ...[story, ...(story.additionalSources || [])].map(source =>
        `<p>Source: ${link(source.href, `${source.source} · ${source.sourceTitle}`)}</p>`)
    ].join('')),
    '<h2>Related Guides &amp; Tools</h2>',
    `<ul>${related.map(item => `<li>${link(item.url, item.title)}</li>`).join('')}</ul>`,
    `<p>${link(url, 'Read this issue on Plot Party News')}</p>`
  ].join('\n')
}

async function bannerEnclosure(issue: NewsIssue, outDir: string) {
  const ext = path.extname(issue.banner).toLowerCase()
  const type = imageTypes[ext]
  if (!type) throw new Error(`news issue "${issue.slug}": unsupported banner type ${ext}`)
  const file = path.join(outDir, issue.banner.replace(/^\/blog\//, ''))
  const { size } = await fs.stat(file).catch(() => {
    throw new Error(`news issue "${issue.slug}": banner not found at ${file}`)
  })
  return { url: absolute(issue.banner), type, size }
}

/** Writes news/rss.xml and news/sitemap.xml into the build output. */
export async function writeNewsFeeds(outDir: string): Promise<void> {
  validateNewsIssues()
  const newsDir = path.join(outDir, 'news')
  await fs.mkdir(newsDir, { recursive: true })
  const latest = latestOf(newsIssues.map(modifiedAt))

  const items = await Promise.all(newsIssues.map(async issue => {
    const url = newsIssueUrl(issue.slug)
    const banner = await bannerEnclosure(issue, outDir)
    return [
      '    <item>',
      `      <title>${escapeXml(issue.emailSubject || issue.editorialTitle || issue.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(issue.datePublished)}</pubDate>`,
      `      <dc:creator>${escapeXml(NEWS_AUTHOR)}</dc:creator>`,
      ...issue.tags.map(tag => `      <category>${escapeXml(newsTopics[tag].name)}</category>`),
      `      <description>${escapeXml(issue.deck)}</description>`,
      `      <content:encoded>${cdata(issueHtml(issue))}</content:encoded>`,
      `      <enclosure url="${escapeXml(banner.url)}" length="${banner.size}" type="${banner.type}" />`,
      `      <media:content url="${escapeXml(banner.url)}" medium="image" type="${banner.type}" fileSize="${banner.size}" />`,
      '    </item>'
    ].join('\n')
  }))

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">',
    '  <channel>',
    '    <title>Plot Party News</title>',
    `    <link>${NEWS_URL}</link>`,
    `    <atom:link href="${NEWS_RSS_URL}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml(NEWS_DESCRIPTION)}</description>`,
    '    <language>en-us</language>',
    `    <lastBuildDate>${rfc822(latest)}</lastBuildDate>`,
    '    <image>',
    `      <url>${siteUrl}/blog/images/logo/logo-black-1.png</url>`,
    '      <title>Plot Party News</title>',
    `      <link>${NEWS_URL}</link>`,
    '    </image>',
    ...items,
    '  </channel>',
    '</rss>',
    ''
  ].join('\n')

  // Only /page/news URLs: they are listed here and nowhere else (not in the
  // blog sitemap or the main site's sitemap-main.xml).
  const urls: Array<[string, string]> = [
    [NEWS_URL, latest],
    ...newsIssues.map((issue): [string, string] => [newsIssueUrl(issue.slug), modifiedAt(issue)]),
    ...activeNewsTopics().map((topic): [string, string] =>
      [newsTopicUrl(topic.tag), latestOf(newsIssuesForTopic(topic.tag).map(modifiedAt))])
  ]
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(([loc, lastmod]) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`),
    '</urlset>',
    ''
  ].join('\n')

  await fs.writeFile(path.join(newsDir, 'rss.xml'), rss)
  await fs.writeFile(path.join(newsDir, 'sitemap.xml'), sitemap)
}
