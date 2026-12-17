<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import MarketingHeader from './MarketingHeader.vue'
import MarketingFooter from './MarketingFooter.vue'
import BlogPostHeader from './BlogPostHeader.vue'
import BlogPostFooter from './BlogPostFooter.vue'
import BlogToModelsInternalLinkBlock from './BlogToModelsInternalLinkBlock.vue'
import CoreStudioLinks from './CoreStudioLinks.vue'
import StudioCanvasBanner from './StudioCanvasBanner.vue'
import { usePageLocale } from '../composables/locale'
const { page } = useData()
const { t } = usePageLocale()
const headings = computed(() => page.value.headers || [])
</script>

<template>
  <div class="Layout producer-layout">
    <a class="producer-skip" href="#article">{{ t.skipToArticle }}</a>
    <MarketingHeader />
    <main>
      <BlogPostHeader />
      <div class="producer-grid">
        <nav class="producer-toc" :aria-label="t.onThisPage">
          <div class="producer-sticky">
            <strong>{{ t.onThisPage }}</strong>
            <ul><li v-for="heading in headings" :key="heading.link"><a :href="heading.link">{{ heading.title }}</a></li></ul>
          </div>
        </nav>
        <article id="article" class="vp-doc producer-article" tabindex="-1">
          <Content />
          <CoreStudioLinks />
          <StudioCanvasBanner />
          <BlogToModelsInternalLinkBlock />
        </article>
        <aside class="producer-tools" aria-label="Create in Plot Party Studio">
          <div class="producer-sticky studio-widget">
            <p class="studio-widget-label">PLOT PARTY STUDIO</p>
            <h2>{{ t.studioTitle }}</h2>
            <p>{{ t.studioText }}</p>
            <a href="https://plotparty.ai/home">{{ t.openStudio }}</a>
            <a href="https://plotparty.ai/canvas">{{ t.exploreCanvas }}</a>
          </div>
        </aside>
      </div>
      <BlogPostFooter />
    </main>
    <MarketingFooter />
  </div>
</template>
