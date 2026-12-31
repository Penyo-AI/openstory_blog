import { blogPosts, type BlogPostItem } from './posts'
import type { PageLocale } from './i18n'
import { data as translations } from './i18n.data'

/** English posts plus the posts written only in `locale` (`native: true`, see I18N.md), newest native first. */
export function postsForLocale(locale: PageLocale): BlogPostItem[] {
  const native = translations.blog.flatMap((t): BlogPostItem[] => t.native && t.locale === locale ? [{
    slug: t.slug, title: t.title, description: t.excerpt, publishedAt: t.date,
    author: t.native.author, role: 'Founder, Plot Party', coverImage: t.native.coverImage,
    tags: t.native.tags, readingTime: t.readingTime || 1, featured: false
  }] : []).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  return [...native, ...blogPosts]
}
