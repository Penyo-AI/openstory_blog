<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import MarketingFooter from './MarketingFooter.vue'
import NewsIssueCard from './NewsIssueCard.vue'
import NewsSubscribe from './NewsSubscribe.vue'
import { activeNewsTopics, newsIssuesForTopic, newsTopics } from '../data/news'

const { params } = useData()
const tag = computed(() => String(params.value?.tag))
const topic = computed(() => {
  const found = newsTopics[tag.value]
  if (!found) throw new Error(`Unknown news topic: ${tag.value}`)
  return found
})
const issues = computed(() => newsIssuesForTopic(tag.value))
const otherTopics = computed(() => activeNewsTopics().filter(item => item.tag !== tag.value))
</script>

<template>
  <div class="news-page">
    <header class="news-hero news-hero--index">
      <div class="news-hero__masthead">
        <p class="news-hero__eyebrow"><a href="/page/news">Plot Party News</a> · Topic</p>
        <p class="news-hero__date">{{ issues.length }} {{ issues.length === 1 ? 'issue' : 'issues' }}</p>
        <h1>{{ topic.name }} News</h1>
        <p class="news-hero__deck">{{ topic.description }}</p>
      </div>
    </header>

    <main class="news-layout news-layout--index">
      <section class="news-main" :aria-label="`${topic.name} issues`">
        <div class="news-section-heading">
          <span>Issues covering {{ topic.name }}</span>
          <a href="/page/news">All Plot Party News</a>
        </div>

        <NewsIssueCard v-for="issue in issues" :key="issue.slug" :issue="issue" />

        <NewsSubscribe source="news_topic" />
      </section>

      <aside class="news-sources" aria-label="More topics">
        <h2>More Topics</h2>
        <ul class="news-topic-list">
          <li v-for="item in otherTopics" :key="item.tag">
            <a :href="`/page/news/topic/${item.tag}`">{{ item.name }}</a>
          </li>
        </ul>
      </aside>
    </main>

    <MarketingFooter />
  </div>
</template>
