<script setup lang="ts">
import type { NewsProductionKit } from '../data/news'

const props = defineProps<{ kit: NewsProductionKit; href: string; issueSlug: string }>()

// A button, not a link: the Studio deep link is an app route (robots-disallowed) and must
// not be crawled as an internal link. GA4 gets the click as `news_cta_click`.
function openKit() {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
  gtag?.('event', 'news_cta_click', {
    cta: 'production_kit',
    issue_slug: props.issueSlug,
    template: props.kit.templateSlug,
    transport_type: 'beacon'
  })
  window.location.href = props.href
}
</script>

<template>
  <section class="news-production-kit" aria-labelledby="news-production-kit-title">
    <p class="news-production-kit__badge">{{ kit.badge }}</p>
    <h2 id="news-production-kit-title">{{ kit.title }}</h2>
    <p class="news-production-kit__description">{{ kit.description }}</p>
    <ul v-if="kit.bullets.length">
      <li v-for="item in kit.bullets" :key="item">{{ item }}</li>
    </ul>
    <button type="button" class="news-production-kit__cta" @click="openKit">{{ kit.ctaText }}</button>
  </section>
</template>
