<script setup lang="ts">
import { computed, ref } from 'vue'
import { BLOG_CATEGORIES, getPostCategories, type BlogCategoryKey } from '../data/blog-categories'
import { blogPosts, type BlogPostItem } from '../data/posts'
import { postsForLocale } from '../data/native-posts'
import { appUrl } from '../data/site'
import { blogPostPath } from '../data/i18n'
import { data as translations } from '../data/i18n.data'
import { usePageLocale } from '../composables/locale'
import BlogCard from './BlogCard.vue'
import MarketingFooter from './MarketingFooter.vue'

const { locale, t } = usePageLocale()
const isTranslation = computed(() => locale.value !== 'en')

/** /<locale>/blog lists only that language's translations, newest English post first. */
const translatedPosts = computed(() => postsForLocale(locale.value).flatMap((post): Array<{ post: BlogPostItem; href: string }> => {
  const tr = translations.blog.find((entry) => entry.slug === post.slug && entry.locale === locale.value)
  return tr ? [{
    post: { ...post, title: tr.title, description: tr.excerpt, publishedAt: tr.date, readingTime: tr.readingTime || post.readingTime },
    href: blogPostPath(post.slug, locale.value)
  }] : []
}))

const activeCategory = ref<BlogCategoryKey>('all')
const filteredPosts = computed(() => {
  return activeCategory.value === 'all'
    ? blogPosts
    : blogPosts.filter((post) => getPostCategories(post).includes(activeCategory.value))
})
</script>

<template>
  <div class="blog-home-page">
    <header class="blog-list-header">
      <h1>{{ t.blog }}</h1>
      <p>{{ t.blogIndexText }}</p>
    </header>

    <nav v-if="!isTranslation" class="blog-filter-nav" aria-label="Blog categories">
      <button
        v-for="category in BLOG_CATEGORIES"
        :key="category.key"
        type="button"
        class="blog-filter-chip"
        :class="{ 'is-active': activeCategory === category.key }"
        :aria-pressed="activeCategory === category.key"
        @click="activeCategory = category.key"
      >
        {{ category.label }}
      </button>
    </nav>

    <section v-if="isTranslation && translatedPosts.length" class="blog-related-shell blog-related-shell--home" :aria-label="t.latest">
      <div class="blog-related-section blog-related-section--home">
        <h2 class="blog-section-title blog-section-title--home">{{ t.latest }}</h2>
        <div class="blog-home-grid">
          <BlogCard v-for="item in translatedPosts" :key="item.post.slug" :post="item.post" :href="item.href" :locale="locale" />
        </div>
      </div>
    </section>

    <section v-else-if="!isTranslation && filteredPosts.length" class="blog-related-shell blog-related-shell--home" aria-label="All posts">
      <div class="blog-related-section blog-related-section--home">
        <h2 class="blog-section-title blog-section-title--home">{{ t.latest }}</h2>
        <div class="blog-home-grid">
          <BlogCard v-for="post in filteredPosts" :key="post.slug" :post="post" />
        </div>
      </div>
    </section>

    <section class="blog-list-cta">
      <h2>{{ t.listCtaTitle }}</h2>
      <p>{{ t.listCtaText }}</p>
      <a :href="appUrl('/home')">{{ t.startCreating }}</a>
    </section>

    <MarketingFooter />
  </div>
</template>
