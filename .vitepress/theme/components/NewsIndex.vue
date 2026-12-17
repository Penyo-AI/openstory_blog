<script setup lang="ts">
import { computed } from 'vue'
import MarketingFooter from './MarketingFooter.vue'
import NewsIssueCard from './NewsIssueCard.vue'
import NewsSubscribe from './NewsSubscribe.vue'
import { activeNewsTopics, newsIssues, NEWS_RSS_URL } from '../data/news'
import { localizeNewsIssue } from '../data/i18n'
import { data as translations } from '../data/i18n.data'
import { usePageLocale } from '../composables/locale'

const topics = activeNewsTopics()
const { locale, t } = usePageLocale()
/** /<locale>/page/news lists only the issues translated into that language. */
const issues = computed(() => locale.value === 'en'
  ? newsIssues
  : newsIssues.flatMap((issue) => {
    const tr = translations.news.find((entry) => entry.slug === issue.slug && entry.locale === locale.value)
    return tr ? [localizeNewsIssue(issue, tr)] : []
  }))
</script>

<template>
  <div class="news-page">
    <header class="news-hero news-hero--index">
      <div class="news-hero__masthead">
        <p class="news-hero__eyebrow">Plot Party News</p>
        <p class="news-hero__date">{{ t.newsTagline }}</p>
        <h1>{{ t.newsIndexTitle }}</h1>
        <p class="news-hero__deck">{{ t.newsIndexDeck }}</p>
      </div>
    </header>

    <NewsSubscribe source="news_index" />

    <main class="news-layout news-layout--index">
      <section class="news-main" :aria-label="locale === 'en' ? 'Latest news issues' : t.latestIssues">
        <div class="news-section-heading">
          <span>{{ t.latestIssues }}</span>
          <span>{{ t.issuesCount(issues.length) }}</span>
        </div>

        <NewsIssueCard v-for="issue in issues" :key="issue.slug" :issue="issue" :locale="locale" />
      </section>

      <aside class="news-sources" :aria-label="locale === 'en' ? 'About Plot Party News' : t.aboutFeed">
        <h2>{{ t.aboutFeed }}</h2>
        <p>
          {{ t.aboutFeedText }} <a :href="NEWS_RSS_URL">RSS feed</a>
        </p>
        <h2 class="news-sources__topics-heading">{{ t.browseByTopic }}</h2>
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
