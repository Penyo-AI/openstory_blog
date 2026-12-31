<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import { postsForLocale } from '../data/native-posts'
import { blogIndexPath, DATE_LOCALES } from '../data/i18n'
import { usePageLocale } from '../composables/locale'
import LanguageSwitcher from './LanguageSwitcher.vue'

const { frontmatter } = useData()
const route = useRoute()
const { locale, t } = usePageLocale()

// config.mts sets postSlug (also on translated posts, whose route is /blog/i18n/<locale>/posts/<slug>).
const slug = computed(() => frontmatter.value.postSlug || route.path.replace(/^.*\/blog\//, '').replace(/\.html$/, '').replace(/\/$/, ''))
const post = computed(() => postsForLocale(locale.value).find((item) => item.slug === slug.value))
const isPostPage = computed(() => Boolean(post.value))
const isTranslation = computed(() => locale.value !== 'en')
const readingTime = computed(() => Number(frontmatter.value.readingTime) || post.value?.readingTime || 1)

const formattedDate = computed(() => {
  if (!post.value) return ''
  const date = isTranslation.value ? String(frontmatter.value.date) : post.value.publishedAt
  return new Intl.DateTimeFormat(DATE_LOCALES[locale.value], {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(date))
})

const initials = computed(() => {
  if (!post.value) return ''
  return post.value.author
    .split(' ')
    .map((part) => part[0])
    .join('')
})

const blogHomeHref = computed(() => blogIndexPath(locale.value))
</script>

<template>
  <div v-if="isPostPage && post" class="blog-post-shell blog-post-shell--header">
    <nav class="blog-breadcrumb" aria-label="Breadcrumb">
      <a :href="blogHomeHref">{{ t.blog }}</a>
      <span>/</span>
      <span>{{ frontmatter.title }}</span>
    </nav>

    <header class="blog-post-header">
      <LanguageSwitcher />
      <div v-if="!isTranslation" class="blog-post-tag-list">
        <span v-for="tag in post.tags" :key="tag">{{ tag }}</span>
      </div>

      <h1>{{ frontmatter.title }}</h1>
      <p class="blog-post-description">{{ frontmatter.description }}</p>

      <div class="blog-post-author-row">
        <div class="blog-avatar">{{ initials }}</div>
        <div>
          <p class="blog-post-author-name">{{ post.author }}</p>
          <p class="blog-post-author-meta">{{ formattedDate }} · {{ t.minRead(readingTime) }}</p>
        </div>
      </div>
    </header>

    <img v-if="post.coverImage" class="blog-post-cover-image" :src="post.coverImage" :alt="frontmatter.title">
  </div>
</template>
