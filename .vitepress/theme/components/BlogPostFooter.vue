<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import type { BlogPostItem } from '../data/posts'
import { postsForLocale } from '../data/native-posts'
import { appUrl, SUBSCRIBE_URL } from '../data/site'
import { blogPostPath, localizeSiteHref } from '../data/i18n'
import { data as translations } from '../data/i18n.data'
import { usePageLocale } from '../composables/locale'
import BlogCard from './BlogCard.vue'

const { frontmatter } = useData()
const route = useRoute()
const { locale, t } = usePageLocale()
const slug = computed(() => frontmatter.value.postSlug || route.path.replace(/^.*\/blog\//, '').replace(/\.html$/, '').replace(/\/$/, ''))
const post = computed(() => postsForLocale(locale.value).find((item) => item.slug === slug.value))
const isPostPage = computed(() => Boolean(post.value))

type RelatedPost = { post: BlogPostItem; href: string; locale: typeof locale.value }

/** Translated posts link their siblings in the same language first, then English posts (spec 01 §3.4). */
const relatedPosts = computed<RelatedPost[]>(() => {
  if (!post.value) return []
  const current = post.value
  const score = (item: BlogPostItem) => item.tags.filter((tag) => current.tags.includes(tag)).length
  const ranked = postsForLocale(locale.value)
    .filter((item) => item.slug !== current.slug)
    .map((item) => ({ item, score: score(item) }))
    .sort((a, b) => b.score - a.score)
  const english = (item: BlogPostItem): RelatedPost => ({ post: item, href: withBase(`/${item.slug}`), locale: 'en' })
  if (locale.value === 'en') return ranked.slice(0, 3).map(({ item }) => english(item))
  const translated = ranked.flatMap(({ item }) => {
    const tr = translations.blog.find((entry) => entry.slug === item.slug && entry.locale === locale.value)
    return tr ? [{
      post: { ...item, title: tr.title, description: tr.excerpt, publishedAt: tr.date, readingTime: tr.readingTime || item.readingTime },
      href: blogPostPath(item.slug, locale.value),
      locale: locale.value
    }] : []
  })
  const fill = ranked.filter(({ item }) => !translated.some((entry) => entry.post.slug === item.slug)).map(({ item }) => english(item))
  return [...translated, ...fill].slice(0, 3)
})

const relatedLinks = computed(() => (post.value?.relatedLinks || []).map((link) => ({ ...link, href: localizeSiteHref(link.href, locale.value) })))
</script>

<template>
  <div v-if="isPostPage && post">
    <div class="blog-post-footer-wrap">
      <nav v-if="relatedPosts.length" class="blog-continue-reading" :aria-label="locale === 'en' ? 'Continue reading' : t.continueReading">
        <h3>{{ t.continueReading }}</h3>
        <div class="blog-continue-reading__list">
          <a v-for="item in relatedPosts" :key="item.post.slug" class="blog-continue-reading__item" :href="item.href" :hreflang="item.locale !== locale ? item.locale : undefined">
            <span class="blog-continue-reading__arrow">&rarr;</span>
            <div>
              <p class="blog-continue-reading__title">{{ item.post.title }}</p>
              <p class="blog-continue-reading__desc">{{ item.post.description }}</p>
            </div>
          </a>
        </div>
      </nav>

      <nav v-if="relatedLinks.length" class="blog-explore-more" :aria-label="locale === 'en' ? 'Related pages' : t.exploreMore">
        <h3>{{ t.exploreMore }}</h3>
        <div class="blog-explore-more__links">
          <a v-for="link in relatedLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
        </div>
      </nav>
    </div>

    <section v-if="relatedPosts.length" class="blog-related-shell">
      <div class="blog-related-section">
        <h2 class="blog-section-title">{{ t.relatedArticles }}</h2>
        <div class="blog-related-grid">
          <BlogCard v-for="item in relatedPosts" :key="item.post.slug" :post="item.post" :href="item.href" :locale="item.locale" />
        </div>
      </div>
    </section>

    <section class="blog-post-cta-wrap">
      <div class="blog-post-cta">
        <h2>{{ t.ctaTitle }}</h2>
        <p>{{ t.ctaText }}</p>
        <div class="blog-post-cta__actions">
          <a :href="appUrl('/home')">{{ t.getStarted }}</a>
          <a
            class="blog-post-cta__subscribe"
            :href="SUBSCRIBE_URL"
            target="_blank"
            rel="noreferrer"
          >
            {{ t.subscribe }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
