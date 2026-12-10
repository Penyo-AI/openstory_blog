<script setup lang="ts">
import { computed, ref } from 'vue'
import { BLOG_CATEGORIES, getPostCategories, type BlogCategoryKey } from '../data/blog-categories'
import { blogPosts } from '../data/posts'
import { appUrl } from '../data/site'
import BlogCard from './BlogCard.vue'
import MarketingFooter from './MarketingFooter.vue'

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
      <h1>Blog</h1>
      <p>
        Guides, tutorials, and insights on AI storytelling, microdrama
        creation, and the future of creative content.
      </p>
    </header>

    <nav class="blog-filter-nav" aria-label="Blog categories">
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

    <section v-if="filteredPosts.length" class="blog-related-shell blog-related-shell--home" aria-label="All posts">
      <div class="blog-related-section blog-related-section--home">
        <h2 class="blog-section-title blog-section-title--home">Latest</h2>
        <div class="blog-home-grid">
          <BlogCard v-for="post in filteredPosts" :key="post.slug" :post="post" />
        </div>
      </div>
    </section>

    <section class="blog-list-cta">
      <h2>Ready to Create Your Own Story?</h2>
      <p>
        Join thousands of creators using AI to direct microdramas, build
        worlds, and tell stories.
      </p>
      <a :href="appUrl('/home')">Start Creating</a>
    </section>

    <MarketingFooter />
  </div>
</template>
