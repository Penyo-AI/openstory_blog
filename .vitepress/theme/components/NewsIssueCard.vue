<script setup lang="ts">
import { computed } from 'vue'
import type { NewsIssue } from '../data/news'
import { newsIssuePath, UI, type PageLocale } from '../data/i18n'

const props = withDefaults(defineProps<{ issue: NewsIssue; locale?: PageLocale }>(), { locale: 'en' })
const href = computed(() => newsIssuePath(props.issue.slug, props.locale))
</script>

<template>
  <article class="news-issue-card">
    <a class="news-issue-card__image-link" :href="href" :aria-label="issue.title">
      <img :src="issue.banner" :alt="issue.bannerAlt">
    </a>

    <div class="news-issue-card__body">
      <p class="news-story__date">{{ issue.week }}</p>
      <h2><a :href="href">{{ issue.title }}</a></h2>
      <p>{{ issue.summary }}</p>
      <ul>
        <li v-for="signal in issue.signals" :key="signal">{{ signal }}</li>
      </ul>
      <a class="news-issue-card__cta" :href="href">{{ UI[locale].readFullIssue }}</a>
    </div>
  </article>
</template>
