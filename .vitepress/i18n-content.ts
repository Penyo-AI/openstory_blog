// Reads and validates Blog / News translations (SEO 2026-12-15 spec 01, see I18N.md).
// Node only (fs): used by config.mts, news-seo.ts, the i18n page loaders and the
// i18n.data.ts loader. A broken translation fails the build instead of shipping.
import fs from 'node:fs'
import path from 'node:path'
import { parse as parseYaml } from 'yaml'
import { findNewsIssue } from './theme/data/news'
import {
  I18N_LOCALES, isI18nLocale,
  type BlogTranslation, type I18nLocale, type NewsTranslation, type PageLocale
} from './theme/data/i18n'

const root = process.cwd()
export const I18N_DIR = path.join(root, 'i18n')
const POSTS_DIR = path.join(root, 'posts')

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/

export interface I18nContent {
  blog: BlogTranslation[]
  news: NewsTranslation[]
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

function frontmatterOf(file: string): { data: Record<string, unknown>; body: string } {
  const source = fs.readFileSync(file, 'utf8')
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source)
  if (!match) throw new Error(`${file}: missing frontmatter`)
  const data = parseYaml(match[1])
  if (!data || typeof data !== 'object') throw new Error(`${file}: frontmatter must be a YAML mapping`)
  return { data: data as Record<string, unknown>, body: match[2] }
}

function listFiles(dir: string, ext: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((file) => file.endsWith(ext)).sort()
}

function readBlog(locale: I18nLocale): BlogTranslation[] {
  const dir = path.join(I18N_DIR, locale, 'posts')
  return listFiles(dir, '.md').map((file) => {
    const slug = file.replace(/\.md$/, '')
    const where = path.relative(root, path.join(dir, file))
    if (!SLUG.test(slug)) throw new Error(`${where}: slug must be kebab-case`)
    const { data, body } = frontmatterOf(path.join(dir, file))
    // `native: true`: written for this language, with no English original (I18N.md).
    const native = data.native === true
    const hasEnglish = fs.existsSync(path.join(POSTS_DIR, `${slug}.md`))
    if (!native && !hasEnglish) {
      throw new Error(`${where}: no English post posts/${slug}.md (translations reuse the English slug)`)
    }
    if (native && hasEnglish) throw new Error(`${where}: posts/${slug}.md exists, remove "native: true"`)
    const coverImage = text(data.coverImage)
    const author = text(data.author)
    const tags = Array.isArray(data.tags) ? data.tags.map(text).filter(Boolean) : []
    if (native && (!coverImage || !author || !tags.length)) throw new Error(`${where}: native posts need coverImage, author and tags`)
    if (data.layout !== 'blog-post') throw new Error(`${where}: layout must be "blog-post"`)
    if (data.locale !== undefined && data.locale !== locale) throw new Error(`${where}: locale must be "${locale}" or omitted`)
    const description = text(data.metaDescription) || text(data.description)
    const required = { title: text(data.title), seoTitle: text(data.seoTitle), metaDescription: description, excerpt: text(data.excerpt) }
    for (const [field, value] of Object.entries(required)) {
      if (!value) throw new Error(`${where}: missing ${field}`)
    }
    if (!body.trim()) throw new Error(`${where}: content is empty`)
    const date = text(data.date)
    if (!DATE.test(date)) throw new Error(`${where}: date must be YYYY-MM-DD`)
    const lastUpdated = text(data.lastUpdated)
    if (lastUpdated && !DATE.test(lastUpdated)) throw new Error(`${where}: lastUpdated must be YYYY-MM-DD`)
    const readingTime = Number(data.readingTime) > 0 ? Number(data.readingTime) : undefined
    return {
      slug, locale, title: required.title, seoTitle: required.seoTitle, description,
      excerpt: required.excerpt, date, ...(lastUpdated ? { lastUpdated } : {}), ...(readingTime ? { readingTime } : {}),
      ...(native ? { native: { coverImage, author, tags } } : {})
    }
  })
}

function readNews(locale: I18nLocale): NewsTranslation[] {
  const dir = path.join(I18N_DIR, locale, 'news')
  return listFiles(dir, '.json').map((file) => {
    const slug = file.replace(/\.json$/, '')
    const where = path.relative(root, path.join(dir, file))
    const issue = findNewsIssue(slug)
    if (!issue) throw new Error(`${where}: no English issue "${slug}" in .vitepress/theme/data/news.ts`)
    let data: Record<string, unknown>
    try {
      data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'))
    } catch (error) {
      throw new Error(`${where}: invalid JSON (${(error as Error).message})`)
    }
    for (const field of ['title', 'seoTitle', 'metaDescription', 'excerpt', 'deck'] as const) {
      if (!text(data[field])) throw new Error(`${where}: missing ${field}`)
    }
    const signals = data.signals
    if (!Array.isArray(signals) || !signals.length || signals.some((item) => !text(item))) {
      throw new Error(`${where}: signals must be a non-empty list of strings`)
    }
    const stories = data.stories
    if (!Array.isArray(stories) || stories.length !== issue.stories.length) {
      throw new Error(`${where}: stories must have ${issue.stories.length} entries, in the English order`)
    }
    stories.forEach((story, index) => {
      for (const field of ['title', 'body', 'why'] as const) {
        if (!text(story?.[field])) throw new Error(`${where}: stories[${index}].${field} is missing`)
      }
    })
    const dateModified = text(data.dateModified)
    if (dateModified && !ISO.test(dateModified)) throw new Error(`${where}: dateModified must be ISO 8601 with a timezone`)
    const optional = (field: 'editorialTitle' | 'week' | 'bannerAlt' | 'sources') =>
      text(data[field]) ? { [field]: text(data[field]) } : {}
    return {
      slug, locale,
      title: text(data.title), seoTitle: text(data.seoTitle), metaDescription: text(data.metaDescription),
      excerpt: text(data.excerpt), deck: text(data.deck),
      signals: (signals as string[]).map(text),
      stories: (stories as Array<Record<string, unknown>>).map((story) => ({
        title: text(story.title), body: text(story.body), why: text(story.why),
        ...(text(story.context) ? { context: text(story.context) } : {}),
        ...(text(story.date) ? { date: text(story.date) } : {})
      })),
      ...optional('editorialTitle'), ...optional('week'), ...optional('bannerAlt'), ...optional('sources'),
      ...(dateModified ? { dateModified } : {})
    }
  })
}

export function loadI18nContent(): I18nContent {
  if (fs.existsSync(I18N_DIR)) {
    for (const entry of fs.readdirSync(I18N_DIR, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith('[') && !isI18nLocale(entry.name)) {
        throw new Error(`i18n/${entry.name}: unsupported locale (use ${I18N_LOCALES.join(', ')})`)
      }
    }
  }
  return {
    blog: I18N_LOCALES.flatMap(readBlog),
    news: I18N_LOCALES.flatMap(readNews)
  }
}

let cached: I18nContent | undefined
/** One read per build; translations do not change while VitePress builds. */
export function i18nContent(): I18nContent {
  return (cached ??= loadI18nContent())
}

/** Languages a blog post exists in, English first (native posts have no English page). */
export function blogPostLocales(slug: string, content = i18nContent()): PageLocale[] {
  const locales = I18N_LOCALES.filter((locale) => content.blog.some((t) => t.slug === slug && t.locale === locale))
  return content.blog.some((t) => t.slug === slug && t.native) ? locales : ['en', ...locales]
}

export function newsIssueLocales(slug: string, content = i18nContent()): PageLocale[] {
  return ['en', ...I18N_LOCALES.filter((locale) => content.news.some((t) => t.slug === slug && t.locale === locale))]
}

/** Languages whose /<locale>/blog list has at least one article, English first. */
export function blogIndexLocales(content = i18nContent()): PageLocale[] {
  return ['en', ...I18N_LOCALES.filter((locale) => content.blog.some((t) => t.locale === locale))]
}

export function newsIndexLocales(content = i18nContent()): PageLocale[] {
  return ['en', ...I18N_LOCALES.filter((locale) => content.news.some((t) => t.locale === locale))]
}

export function findBlogTranslation(slug: string, locale: I18nLocale, content = i18nContent()) {
  return content.blog.find((t) => t.slug === slug && t.locale === locale)
}

export function findNewsTranslation(slug: string, locale: I18nLocale, content = i18nContent()) {
  return content.news.find((t) => t.slug === slug && t.locale === locale)
}

/**
 * dist/i18n-manifest.json, served at /blog/i18n-manifest.json. server.cjs uses it to
 * 307 empty language lists; the main site reads it for sitemap-<locale>.xml.
 */
export function i18nManifest(content = i18nContent(), newsDates: (slug: string) => string) {
  const manifest: {
    generatedAt: string
    locales: readonly I18nLocale[]
    blog: Record<string, Partial<Record<I18nLocale, string>>>
    news: Record<string, Partial<Record<I18nLocale, string>>>
  } = { generatedAt: new Date().toISOString(), locales: I18N_LOCALES, blog: {}, news: {} }
  for (const t of content.blog) {
    (manifest.blog[t.slug] ??= {})[t.locale] = t.lastUpdated || t.date
  }
  for (const t of content.news) {
    (manifest.news[t.slug] ??= {})[t.locale] = (t.dateModified || newsDates(t.slug)).slice(0, 10)
  }
  return manifest
}
