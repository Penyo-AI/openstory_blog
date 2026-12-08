<script setup lang="ts">
import MarketingFooter from './MarketingFooter.vue'
import NewsIssueCard from './NewsIssueCard.vue'
import NewsSubscribe from './NewsSubscribe.vue'
import { activeNewsTopics, newsIssues, NEWS_RSS_URL } from '../data/news'

const topics = activeNewsTopics()
</script>

<template>
  <div class="news-page">
    <header class="news-hero news-hero--index">
      <div class="news-hero__masthead">
        <p class="news-hero__eyebrow">Plot Party News</p>
        <p class="news-hero__date">Weekly microdrama market brief</p>
        <h1>AI Short Drama News, Microdrama Trends, and Creator Platform Signals</h1>
        <p class="news-hero__deck">
          A weekly digest tracking vertical drama, AI storytelling, interactive characters,
          creator platforms, and the business shifts shaping short-form entertainment.
        </p>
      </div>
    </header>

    <NewsSubscribe source="news_index" />

    <main class="news-layout news-layout--index">
      <section class="news-main" aria-label="Latest news issues">
        <div class="news-section-heading">
          <span>Latest Issues</span>
          <span>{{ newsIssues.length }} issues</span>
        </div>

        <NewsIssueCard v-for="issue in newsIssues" :key="issue.slug" :issue="issue" />
      </section>

      <aside class="news-sources" aria-label="About Plot Party News">
        <h2>About This Feed</h2>
        <p>
          Weekly reporting and analysis for AI video, microdrama, vertical series,
          and creator-platform strategy. <a :href="NEWS_RSS_URL">RSS feed</a>
        </p>
        <h2 class="news-sources__topics-heading">Browse by Topic</h2>
        <ul class="news-topic-list">
          <li v-for="topic in topics" :key="topic.tag">
            <a :href="`/page/news/topic/${topic.tag}`">{{ topic.name }}</a>
          </li>
        </ul>
      </aside>
    </main>

    <MarketingFooter />
  </div>
</template>
