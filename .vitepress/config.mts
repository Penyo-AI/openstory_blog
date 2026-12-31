import fs from 'node:fs/promises'
import path from 'node:path'
import { transformWithEsbuild } from 'vite'
import { defineConfig } from 'vitepress'
import type { HeadConfig } from 'vitepress'
import { visibleFaq, type FaqItem } from './blog-faq'
import { applyNewsPageData, writeNewsFeeds } from './news-seo'
import { blogIndexLocales, blogPostLocales, i18nContent, i18nManifest } from './i18n-content'
import { findNewsIssue } from './theme/data/news'
import {
  LOCALE_LABELS, OG_LOCALES, UI, blogIndexPath, blogPostPath, isI18nLocale, type PageLocale
} from './theme/data/i18n'

const siteUrl = 'https://plotparty.ai'
const DEFAULT_OG_IMAGE = `${siteUrl}/landing-page/opengraph.jpeg`
// Same @id and sameAs as the main site's Organization node (frontend src/lib/seo/organization.ts).
const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'Plot Party',
  url: siteUrl,
  logo: `${siteUrl}/icon-512.png`,
  sameAs: [
    'https://x.com/plotpartyai',
    'https://github.com/PlotPartyAI',
    'https://github.com/PlotPartyAI/screenplay-skills'
  ]
}

// Google Tag Manager, first thing in <head> on every page (same container and
// Consent Mode default as openstory_frontend_v2 src/lib/gtm.ts): storage stays
// denied until the visitor accepts optional cookies in the shared banner.
const GTM_ID = 'GTM-K3G2Z26Q'
const gtmHead = `<script>window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
(function(){var g='denied';try{var v=JSON.parse(localStorage.getItem('plotparty:tracking-consent:v1')||'null');
if(v&&v.choice==='accepted'&&Date.now()-v.at>=0&&Date.now()-v.at<15552000000)g='granted';}catch(e){}
gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g});})();
gtag('js',new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');</script>`
const gtmBody = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
function canonicalUrl(relativePath: string): string {
  const slug = relativePath.replace(/\.md$/, '')
  if (slug === 'index') return `${siteUrl}/blog`
  // /page/seedance-2-5 now 301s to the main-site model page.
  if (slug === 'seedance-2-5') return `${siteUrl}/seedance/2.5`
  return `${siteUrl}/blog/${slug.replace(/^posts\//, '')}`
}

// Translated Blog pages (spec 01, I18N.md): i18n/<locale>/posts/<slug>.md → /<locale>/blog/<slug>,
// i18n/[locale]/index.md → /<locale>/blog. server.cjs maps those URLs onto these build files.
const I18N_POST = /^i18n\/([a-z]{2})\/posts\/([^/]+)\.md$/
const I18N_BLOG_INDEX = /^i18n\/([a-z]{2})\/index\.md$/

/** hreflang for every language the page exists in, plus x-default (English). Nothing for one language. */
export function alternateLinks(locales: PageLocale[], pathFor: (locale: PageLocale) => string): HeadConfig[] {
  if (locales.length < 2) return []
  return [
    ...locales.map((locale): HeadConfig => ['link', { rel: 'alternate', hrefLang: locale, href: `${siteUrl}${pathFor(locale)}` }]),
    ...(locales.includes('en') ? [['link', { rel: 'alternate', hrefLang: 'x-default', href: `${siteUrl}${pathFor('en')}` }] as HeadConfig] : [])
  ]
}

/** Language switcher entries (frontmatter.i18nAlternates, read by LanguageSwitcher.vue). */
export function switcherLinks(locales: PageLocale[], pathFor: (locale: PageLocale) => string) {
  return locales.length < 2 ? [] : locales.map((locale) => ({ locale, label: LOCALE_LABELS[locale], href: pathFor(locale) }))
}

/** Locale home on the main site (/ja, /ko, /es are translated there). */
const siteHome = (locale: PageLocale) => (locale === 'en' ? siteUrl : `${siteUrl}/${locale}`)

export default defineConfig({
  title: 'Plot Party Blog',
  description: 'Guides, tutorials, and market insights on AI storytelling, microdramas, and creative tools.',
  base: '/blog/',
  rewrites: { 'posts/:slug.md': ':slug.md' },
  mpa: true,
  markdown: {
    headers: { level: [2] },
    // SEO 12/04: Studio & Canvas banner right under each post's intro, before the first H2
    // (BlogPostLayout renders it again under the article).
    config(md) {
      md.core.ruler.push('studio-canvas-banner', (state) => {
        if (state.env.frontmatter?.layout !== 'blog-post') return
        const index = state.tokens.findIndex((token) => token.type === 'heading_open' && token.tag === 'h2')
        if (index < 0) return
        const banner = new state.Token('html_block', '', 0)
        banner.content = '<StudioCanvasBanner />\n'
        state.tokens.splice(index, 0, banner)
      })
      // SEO 12/31 §3.4: one conversion card after the second H2 section (end of the body when there is no third H2).
      md.core.ruler.push('workflow-cta', (state) => {
        if (state.env.frontmatter?.layout !== 'blog-post') return
        const sections = state.tokens.flatMap((token, index) =>
          token.type === 'heading_open' && token.tag === 'h2' && token.level === 0 ? [index] : [])
        const card = new state.Token('html_block', '', 0)
        card.content = '<WorkflowCta />\n'
        state.tokens.splice(sections[2] ?? state.tokens.length, 0, card)
      })
      // SEO 12/31 §3.4: questions visible on the page, read by transformPageData for FAQPage.
      md.core.ruler.push('visible-faq', (state) => {
        const fm = state.env.frontmatter
        if (fm?.layout === 'blog-post') fm.visibleFaq = visibleFaq(state.tokens, fm.faq)
      })
    }
  },
  cleanUrls: true,
  vite: {
    server: { allowedHosts: ['plotparty.ai', 'app.plotparty.ai'] },
    preview: { allowedHosts: ['plotparty.ai', 'app.plotparty.ai'] }
  },
  head: [
    ['link', { rel: 'icon', href: '/blog/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }]
  ],
  transformPageData(pageData) {
    // /page/news has its own titles, canonical URLs and JSON-LD (news-seo.ts).
    if (applyNewsPageData(pageData)) return
    const fm = pageData.frontmatter
    const rel = pageData.relativePath
    const localizedPost = I18N_POST.exec(rel)
    const localizedIndex = I18N_BLOG_INDEX.exec(rel)
    const localeMatch = localizedPost?.[1] || localizedIndex?.[1]
    if (localeMatch && !isI18nLocale(localeMatch)) throw new Error(`${rel}: unsupported locale`)
    const locale: PageLocale = isI18nLocale(localeMatch) ? localeMatch : 'en'
    // English posts are rewritten (posts/<slug>.md → <slug>.md), so relativePath has no posts/ prefix.
    const isEnglishPost = !localizedPost && (rel.startsWith('posts/') || fm.layout === 'blog-post')
    const postSlug = localizedPost?.[2] ?? (isEnglishPost ? rel.replace(/^posts\//, '').replace(/\.md$/, '') : undefined)
    const isIndex = rel === 'index.md' || Boolean(localizedIndex)
    if (locale === 'en') delete fm.locale
    else fm.locale = locale
    if (postSlug) fm.postSlug = postSlug
    if (localizedIndex) {
      fm.title = `${UI[locale].blog} | Plot Party`
      fm.description = UI[locale].blogIndexText
    }
    if (localizedPost && fm.metaDescription) fm.description = fm.metaDescription
    const url = locale === 'en'
      ? canonicalUrl(rel)
      : `${siteUrl}${postSlug ? blogPostPath(postSlug, locale) : blogIndexPath(locale)}`
    const isPost = rel.startsWith('posts/') || fm.layout === 'blog-post'
    const title = String(fm.title || pageData.title)
    // Optional <title> override so the HTML title can differ from the on-page H1
    // (frontmatter.title stays the H1, breadcrumb and JSON-LD headline).
    const seoTitle = fm.seoTitle ? String(fm.seoTitle) : title
    if (fm.seoTitle) pageData.title = seoTitle
    if (localizedIndex) {
      pageData.title = title
      pageData.titleTemplate = false
    }
    // The hub's own <title> is the full SEO title; no " | Plot Party Blog" suffix.
    if (rel === 'index.md' && fm.seoTitle) pageData.titleTemplate = false
    const description = String(fm.description || pageData.description || '')
    pageData.description = description
    // Blog hubs have no cover: fall back to the main site's share card (SEO 12/17 S8).
    const image = fm.coverImage ? new URL(fm.coverImage, siteUrl).href : isIndex ? DEFAULT_OG_IMAGE : undefined
    fm.head ??= []
    // MPA pages do not hydrate the Vue theme. Load the consent-aware browser
    // runtime explicitly on the blog hub and articles, including direct visits.
    if (isPost || isIndex) {
      fm.head.push(['script', { src: '/blog/blog-analytics.js', defer: '' }])
      // First-party openstory_analytics tracker shared with the main site
      // (visitor id, session, first touch). Cookie-free apart from the shared
      // pp_first_touch attribution cookie, so it is not gated on GA consent.
      fm.head.push(['script', { src: '/blog/pp-analytics.js', defer: '' }])
    }
    fm.head = fm.head.filter(([tag, attrs]: [string, Record<string, string>]) =>
      !(tag === 'link' && (attrs.rel === 'canonical' || attrs.rel === 'alternate')) &&
      !(tag === 'meta' && /^(og:|twitter:)/.test(attrs.property || attrs.name || ''))
    )
    fm.head.push(['link', { rel: 'canonical', href: url }])
    // Spec 01 §3.2: reciprocal hreflang across the languages this page really exists in.
    const locales = postSlug ? blogPostLocales(postSlug) : isIndex ? blogIndexLocales() : []
    const pathFor = (code: PageLocale) => (postSlug ? blogPostPath(postSlug, code) : blogIndexPath(code))
    fm.head.push(...alternateLinks(locales, pathFor))
    const switcher = switcherLinks(locales, pathFor)
    if (switcher.length) fm.i18nAlternates = switcher
    else delete fm.i18nAlternates
    const meta = (property: string, content: string) => fm.head.push(['meta', { property, content }])
    meta('og:title', seoTitle)
    meta('og:description', description)
    meta('og:url', url)
    meta('og:type', isPost ? 'article' : 'website')
    meta('og:site_name', 'Plot Party')
    if (locale !== 'en') meta('og:locale', OG_LOCALES[locale])
    if (image) meta('og:image', image)
    fm.head.push(['meta', { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' }])
    fm.head.push(['meta', { name: 'twitter:title', content: seoTitle }])
    fm.head.push(['meta', { name: 'twitter:description', content: description }])
    if (image) fm.head.push(['meta', { name: 'twitter:image', content: image }])
    if (isPost) {
      const faq = fm.faq as Array<{ question: string; answer: string }> | undefined
      if (faq && (!Array.isArray(faq) || faq.some(item =>
        !item || typeof item.question !== 'string' || !item.question.trim() ||
        typeof item.answer !== 'string' || !item.answer.trim()
      ))) {
        throw new Error(`Invalid FAQ content in ${pageData.relativePath}`)
      }
      const pageFaq: FaqItem[] = fm.visibleFaq || []
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          locale !== 'en' ? {
            '@type': 'Article', headline: title, description, url, inLanguage: locale,
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            datePublished: new Date(fm.date).toISOString(),
            ...(fm.lastUpdated ? { dateModified: new Date(fm.lastUpdated).toISOString() } : {}),
            author: { '@type': 'Person', name: fm.author || 'Plot Party' },
            publisher: { '@type': 'Organization', name: 'Plot Party', url: siteUrl },
            ...(image ? { image: [image] } : {}),
            ...(postSlug && fm.native !== true ? { translationOfWork: { '@id': `${siteUrl}/blog/${postSlug}` } } : {})
          } : { '@type': 'BlogPosting', headline: title, description, url,
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            datePublished: new Date(fm.date).toISOString(),
            ...(fm.lastUpdated ? { dateModified: new Date(fm.lastUpdated).toISOString() } : {}),
            author: { '@type': 'Person', name: fm.author || 'Plot Party' },
            publisher: { '@type': 'Organization', name: 'Plot Party', url: siteUrl },
            ...(image ? { image: [image] } : {}) },
          locale !== 'en' ? { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Plot Party', item: siteHome(locale) },
            { '@type': 'ListItem', position: 2, name: UI[locale].blog, item: `${siteUrl}${blogIndexPath(locale)}` },
            { '@type': 'ListItem', position: 3, name: title, item: url }
          ] } : { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Blog', item: `${siteUrl}/blog` },
            { '@type': 'ListItem', position: 2, name: title, item: url }
          ] },
          ...(pageFaq.length ? [{
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: pageFaq.map(item => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer }
            }))
          }] : [])
        ]
      }
      fm.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')])
    }
    if (isIndex) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': url, url, name: seoTitle, description,
        ...(locale !== 'en' ? { inLanguage: locale } : {}),
        isPartOf: { '@type': 'WebSite', name: 'Plot Party', url: siteUrl },
        publisher: ORGANIZATION
      }
      fm.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')])
    }
  },
  // markdown-it-anchor renders heading permalinks with only a zero-width space,
  // which SEO crawlers report as links without anchor text. Give each one
  // visually hidden text taken from its existing aria-label.
  transformHtml(code, _id, { pageData }) {
    // Spec 01 §3.1: <html lang> matches the URL's language in the server-rendered HTML.
    const locale = pageData.frontmatter?.locale
    return code
      .replace(/<html lang="[^"]*"/, `<html lang="${isI18nLocale(locale) ? locale : 'en-US'}"`)
      .replace(/<head>/, `<head>${gtmHead}`)
      .replace(/<body([^>]*)>/, `<body$1>${gtmBody}`)
      .replace(
        /(<a class="header-anchor" href="#[^"]*" aria-label="([^"]*)">)\u200b<\/a>/g,
        '$1<span class="visually-hidden">$2</span></a>'
      )
  },
  // Serve the analytics runtimes minified; the public/ sources stay readable.
  async buildEnd(siteConfig) {
    await writeNewsFeeds(siteConfig.outDir)
    const manifest = i18nManifest(i18nContent(), (slug) => {
      const issue = findNewsIssue(slug)
      return issue?.dateModified || issue?.datePublished || new Date().toISOString()
    })
    await fs.writeFile(path.join(siteConfig.outDir, 'i18n-manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
    for (const name of ['blog-analytics.js', 'pp-analytics.js']) {
      const file = path.join(siteConfig.outDir, name)
      const source = await fs.readFile(file, 'utf8')
      const { code } = await transformWithEsbuild(source, file, { minify: true, legalComments: 'none' })
      await fs.writeFile(file, code)
    }
  },
  themeConfig: {
    logo: '/images/logo/logo-black-1.png', nav: [], socialLinks: [],
    outline: { label: 'On this page' }, search: { provider: 'local' }
  }
})
