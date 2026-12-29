<script setup lang="ts">
import { computed } from 'vue'
import { productionKitHref, type NewsProductionKit } from '../data/news'
import { STUDIO_TEMPLATE_API } from '../data/site'

// Without a `kit` the card is an empty, hidden shell: public/news-production-kit.js loads the
// issue's kit and shows it. The site is MPA (no hydration), so that script also handles the button.
const props = defineProps<{ kit?: NewsProductionKit; issueSlug: string }>()
const href = computed(() => props.kit && productionKitHref(props.issueSlug, props.kit))
</script>

<template>
  <section
    class="news-production-kit"
    aria-labelledby="news-production-kit-title"
    data-production-kit
    :data-issue="issueSlug"
    :data-api="kit ? undefined : `${STUDIO_TEMPLATE_API}/${issueSlug}`"
    :hidden="!kit"
  >
    <p class="news-production-kit__badge">{{ kit?.badge }}</p>
    <h2 id="news-production-kit-title">{{ kit?.title }}</h2>
    <p class="news-production-kit__description">{{ kit?.description }}</p>
    <ul>
      <li v-for="item in kit?.bullets" :key="item">{{ item }}</li>
    </ul>
    <!-- A button, not a link: the Studio deep link is an app route (robots-disallowed) and
      must not be crawled as an internal link. -->
    <button type="button" class="news-production-kit__cta" :data-href="href" :data-template="kit?.templateSlug">{{ kit?.ctaText }}</button>
  </section>
</template>
