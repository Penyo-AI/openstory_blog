<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import MarketingFooter from './MarketingFooter.vue'
import NewsProductionKit from './NewsProductionKit.vue'
import NewsSubscribe from './NewsSubscribe.vue'
import { adjacentNewsIssues, defaultNewsRelatedLinks, findNewsIssue, newsTopics, productionKitHref, scrollItems } from '../data/news'

const { params } = useData()

const issue = computed(() => {
  const found = findNewsIssue(String(params.value?.slug))
  if (!found) throw new Error(`Unknown news issue: ${params.value?.slug}`)
  return found
})
const adjacent = computed(() => adjacentNewsIssues(issue.value.slug))
const scroll = computed(() => scrollItems(issue.value))
const kitHref = computed(() => productionKitHref(issue.value))
// The Production Kit card replaces the generic "Plot Party Studio" (/home) link.
const relatedLinks = computed(() => {
  const links = issue.value.relatedLinks?.length ? issue.value.relatedLinks : defaultNewsRelatedLinks
  return kitHref.value ? links.filter(link => !link.url.endsWith('plotparty.ai/home')) : links
})
// Pre-SEO issues share one title; the banner already shows it, so the H1 stays
// visually hidden. Issues with a separate SEO title show both.
const hasSeoTitle = computed(() => issue.value.title !== issue.value.editorialTitle)
</script>

<template>
  <div class="news-page">
    <header class="news-hero">
      <div class="news-hero__masthead">
        <p class="news-hero__eyebrow">{{ hasSeoTitle ? issue.editorialTitle : 'Plot Party Dispatch' }}</p>
        <p class="news-hero__date">{{ issue.week }}</p>
        <h1 :class="hasSeoTitle || issue.showHeadline ? 'news-hero__headline' : 'news-hero__title'">{{ issue.title }}</h1>
        <figure class="news-hero__banner">
          <img :src="issue.banner" :alt="issue.bannerAlt">
        </figure>
        <p class="news-hero__deck">{{ issue.deck }}</p>
      </div>

      <section class="news-scroll" aria-label="The 30-second scroll">
        <div class="news-scroll__header">
          <span>The 30-Second Scroll</span>
          <span>{{ scroll.length }} signals</span>
        </div>
        <ol>
          <li v-for="item in scroll" :key="item">{{ item }}</li>
        </ol>
      </section>
    </header>

    <main class="news-layout">
      <section class="news-main" aria-label="The big drop">
        <div class="news-section-heading">
          <span>The Big Drop</span>
          <a href="/page/news">All Plot Party News</a>
        </div>

        <article v-for="(story, index) in issue.stories" :key="story.title" class="news-story">
          <div class="news-story__number">{{ index + 1 }}</div>
          <div class="news-story__content">
            <p class="news-story__date">{{ story.date }}</p>
            <h2>{{ story.title }}</h2>
            <p>{{ story.body }}</p>
            <p v-if="story.context">{{ story.context }}</p>
            <p><strong>Why it matters:</strong> {{ story.why }}</p>
            <a :href="story.href" target="_blank" rel="noreferrer">
              Source · {{ story.source }} · {{ story.sourceTitle }}
            </a>
            <a v-for="source in story.additionalSources" :key="source.href" :href="source.href" target="_blank" rel="noreferrer">
              Source · {{ source.source }} · {{ source.sourceTitle }}
            </a>
          </div>
        </article>

        <NewsSubscribe source="news_issue" />

        <section class="news-related" aria-labelledby="news-related-heading">
          <h2 id="news-related-heading">Related Guides &amp; Tools</h2>
          <ul>
            <li v-for="link in relatedLinks" :key="link.url"><a :href="link.url">{{ link.title }}</a></li>
          </ul>
        </section>

        <nav class="news-pager" aria-label="More issues">
          <a v-if="adjacent.older" class="news-pager__link" :href="`/page/news/${adjacent.older.slug}`">
            <span>← Previous issue</span>
            <strong>{{ adjacent.older.title }}</strong>
          </a>
          <span v-else />
          <a v-if="adjacent.newer" class="news-pager__link news-pager__link--next" :href="`/page/news/${adjacent.newer.slug}`">
            <span>Next issue →</span>
            <strong>{{ adjacent.newer.title }}</strong>
          </a>
        </nav>
      </section>

      <aside class="news-aside">
        <NewsProductionKit v-if="issue.productionKit && kitHref" :kit="issue.productionKit" :href="kitHref" />
        <section class="news-sources" aria-label="Sources">
          <h2>Sources</h2>
          <p>{{ issue.sources }}</p>
          <template v-if="issue.tags.length">
            <h2 class="news-sources__topics-heading">Topics</h2>
            <ul class="news-topic-list">
              <li v-for="tag in issue.tags" :key="tag">
                <a :href="`/page/news/topic/${tag}`">{{ newsTopics[tag].name }}</a>
              </li>
            </ul>
          </template>
        </section>
      </aside>
    </main>

    <MarketingFooter />
  </div>
</template>
