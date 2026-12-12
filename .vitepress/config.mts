import fs from 'node:fs/promises'
import path from 'node:path'
import { transformWithEsbuild } from 'vite'
import { defineConfig } from 'vitepress'
import { applyNewsPageData, writeNewsFeeds } from './news-seo'

const siteUrl = 'https://plotparty.ai'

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
    const url = canonicalUrl(pageData.relativePath)
    const isPost = pageData.relativePath.startsWith('posts/') || fm.layout === 'blog-post'
    const title = String(fm.title || pageData.title)
    // Optional <title> override so the HTML title can differ from the on-page H1
    // (frontmatter.title stays the H1, breadcrumb and JSON-LD headline).
    const seoTitle = fm.seoTitle ? String(fm.seoTitle) : title
    if (fm.seoTitle) pageData.title = seoTitle
    const description = String(fm.description || pageData.description || '')
    const image = fm.coverImage ? new URL(fm.coverImage, siteUrl).href : undefined
    fm.head ??= []
    // MPA pages do not hydrate the Vue theme. Load the consent-aware browser
    // runtime explicitly on the blog hub and articles, including direct visits.
    if (isPost || pageData.relativePath === 'index.md') {
      fm.head.push(['script', { src: '/blog/blog-analytics.js', defer: '' }])
      // First-party openstory_analytics tracker shared with the main site
      // (visitor id, session, first touch). Cookie-free apart from the shared
      // pp_first_touch attribution cookie, so it is not gated on GA consent.
      fm.head.push(['script', { src: '/blog/pp-analytics.js', defer: '' }])
    }
    fm.head = fm.head.filter(([tag, attrs]: [string, Record<string, string>]) =>
      !(tag === 'link' && attrs.rel === 'canonical') &&
      !(tag === 'meta' && /^(og:|twitter:)/.test(attrs.property || attrs.name || ''))
    )
    fm.head.push(['link', { rel: 'canonical', href: url }])
    const meta = (property: string, content: string) => fm.head.push(['meta', { property, content }])
    meta('og:title', seoTitle)
    meta('og:description', description)
    meta('og:url', url)
    meta('og:type', isPost ? 'article' : 'website')
    meta('og:site_name', 'Plot Party')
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
      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BlogPosting', headline: title, description, url,
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            datePublished: new Date(fm.date).toISOString(),
            ...(fm.lastUpdated ? { dateModified: new Date(fm.lastUpdated).toISOString() } : {}),
            author: { '@type': 'Person', name: fm.author || 'Plot Party' },
            publisher: { '@type': 'Organization', name: 'Plot Party', url: siteUrl },
            ...(image ? { image: [image] } : {}) },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Blog', item: `${siteUrl}/blog` },
            { '@type': 'ListItem', position: 2, name: title, item: url }
          ] },
          ...(faq?.length ? [{
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: faq.map(item => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer }
            }))
          }] : [])
        ]
      }
      fm.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')])
    }
    if (pageData.relativePath === 'index.md') {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': url, url, name: seoTitle, description,
        isPartOf: { '@type': 'WebSite', name: 'Plot Party', url: siteUrl },
        publisher: { '@type': 'Organization', name: 'Plot Party', url: siteUrl }
      }
      fm.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')])
    }
  },
  // markdown-it-anchor renders heading permalinks with only a zero-width space,
  // which SEO crawlers report as links without anchor text. Give each one
  // visually hidden text taken from its existing aria-label.
  transformHtml(code) {
    return code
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
