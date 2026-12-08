<script setup lang="ts">
import type { NewsProductionKit } from '../data/news'

defineProps<{ kit: NewsProductionKit; href: string }>()
</script>

<template>
  <section class="news-production-kit" aria-labelledby="news-production-kit-title">
    <p class="news-production-kit__badge">{{ kit.badge }}</p>
    <h2 id="news-production-kit-title">{{ kit.title }}</h2>
    <p class="news-production-kit__description">{{ kit.description }}</p>
    <ul v-if="kit.bullets.length">
      <li v-for="item in kit.bullets" :key="item">{{ item }}</li>
    </ul>
    <a class="news-production-kit__cta" :href="href">{{ kit.ctaText }}</a>
  </section>
</template>
