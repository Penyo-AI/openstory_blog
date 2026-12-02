<script setup lang="ts">
import type { NewsIssue } from '../data/news'

defineProps<{ issue: NewsIssue }>()
</script>

<template>
  <article class="news-issue-card">
    <a class="news-issue-card__image-link" :href="`/page/news/${issue.slug}`" :aria-label="issue.title">
      <img :src="issue.banner" :alt="issue.bannerAlt">
    </a>

    <div class="news-issue-card__body">
      <p class="news-story__date">{{ issue.week }}</p>
      <h2><a :href="`/page/news/${issue.slug}`">{{ issue.title }}</a></h2>
      <p>{{ issue.summary }}</p>
      <ul>
        <li v-for="signal in issue.signals" :key="signal">{{ signal }}</li>
      </ul>
      <a class="news-issue-card__cta" :href="`/page/news/${issue.slug}`">Read the full issue</a>
    </div>
  </article>
</template>
