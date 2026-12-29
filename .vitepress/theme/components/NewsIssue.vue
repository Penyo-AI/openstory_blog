<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import MarketingFooter from './MarketingFooter.vue'
import NewsProductionKit from './NewsProductionKit.vue'
import NewsSubscribe from './NewsSubscribe.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { adjacentNewsIssues, defaultNewsRelatedLinks, findNewsIssue, newsIssues, newsTopics, scrollItems } from '../data/news'
import { localizeNewsIssue, localizeSiteHref, newsIndexPath, newsIssuePath } from '../data/i18n'
import { data as translations } from '../data/i18n.data'
import { usePageLocale } from '../composables/locale'

const { params } = useData()
const { locale, t } = usePageLocale()
const translationOf = (slug: string) =>
  translations.news.find((entry) => entry.slug === slug && entry.locale === locale.value)

const issue = computed(() => {
  const found = findNewsIssue(String(params.value?.slug))
  if (!found) throw new Error(`Unknown news issue: ${params.value?.slug}`)
  if (locale.value === 'en') return found
  const tr = translationOf(found.slug)
  if (!tr) throw new Error(`Missing ${locale.value} translation of news issue: ${found.slug}`)
  return localizeNewsIssue(found, tr)
})
/** Translated issues page through the issues of the same language only. */
const adjacent = computed(() => {
  if (locale.value === 'en') return adjacentNewsIssues(issue.value.slug)
  const list = newsIssues.flatMap((item) => {
    const tr = translationOf(item.slug)
    return tr ? [localizeNewsIssue(item, tr)] : []
  })
  const index = list.findIndex((item) => item.slug === issue.value.slug)
  return { older: list[index + 1], newer: index > 0 ? list[index - 1] : undefined }
})
const issueHref = (slug: string) => newsIssuePath(slug, locale.value)
const scroll = computed(() => scrollItems(issue.value))
// Written in news.ts, or loaded in the browser by public/news-production-kit.js (English only).
const kit = computed(() => issue.value.productionKit || undefined)
const loadsKit = computed(() => locale.value === 'en' && issue.value.productionKit === undefined)
// The Production Kit card replaces the generic "Plot Party Studio" (/home) link; the script
// hides that link when it loads a card.
const relatedLinks = computed(() => {
  const english = findNewsIssue(issue.value.slug)
  const links = english?.relatedLinks?.length ? english.relatedLinks : defaultNewsRelatedLinks
  const filtered = kit.value ? links.filter(link => !link.url.endsWith('plotparty.ai/home')) : links
  return filtered.map(link => ({ ...link, url: localizeSiteHref(link.url, locale.value) }))
})
// Pre-SEO issues share one title; the banner already shows it, so the H1 stays
// visually hidden. Issues with a separate SEO title show both.
const hasSeoTitle = computed(() => issue.value.title !== issue.value.editorialTitle)
</script>

<template>
  <div class="news-page">
    <header class="news-hero">
      <div class="news-hero__masthead">
        <LanguageSwitcher />
        <p class="news-hero__eyebrow">{{ hasSeoTitle ? issue.editorialTitle : t.dispatch }}</p>
        <p class="news-hero__date">{{ issue.week }}</p>
        <h1 :class="hasSeoTitle || issue.showHeadline ? 'news-hero__headline' : 'news-hero__title'">{{ issue.title }}</h1>
        <figure class="news-hero__banner">
          <img :src="issue.banner" :alt="issue.bannerAlt">
        </figure>
        <p class="news-hero__deck">{{ issue.deck }}</p>
      </div>

      <section class="news-scroll" :aria-label="locale === 'en' ? 'The 30-second scroll' : t.scrollTitle">
        <div class="news-scroll__header">
          <span>{{ t.scrollTitle }}</span>
          <span>{{ t.signalsCount(scroll.length) }}</span>
        </div>
        <ol>
          <li v-for="item in scroll" :key="item">{{ item }}</li>
        </ol>
      </section>
    </header>

    <main class="news-layout">
      <section class="news-main" :aria-label="locale === 'en' ? 'The big drop' : t.bigDrop">
        <div class="news-section-heading">
          <span>{{ t.bigDrop }}</span>
          <a :href="newsIndexPath(locale)">{{ t.allNews }}</a>
        </div>

        <article v-for="(story, index) in issue.stories" :key="story.title" class="news-story">
          <div class="news-story__number">{{ index + 1 }}</div>
          <div class="news-story__content">
            <p class="news-story__date">{{ story.date }}</p>
            <h2>{{ story.title }}</h2>
            <p>{{ story.body }}</p>
            <p v-if="story.context">{{ story.context }}</p>
            <p><strong>{{ t.whyItMatters }}</strong> {{ story.why }}</p>
            <a :href="story.href" target="_blank" rel="noreferrer">
              {{ t.source }} · {{ story.source }} · {{ story.sourceTitle }}
            </a>
            <a v-for="source in story.additionalSources" :key="source.href" :href="source.href" target="_blank" rel="noreferrer">
              {{ t.source }} · {{ source.source }} · {{ source.sourceTitle }}
            </a>
          </div>
        </article>

        <NewsSubscribe source="news_issue" />

        <section class="news-related" aria-labelledby="news-related-heading">
          <h2 id="news-related-heading">{{ t.relatedGuides }}</h2>
          <ul>
            <li v-for="link in relatedLinks" :key="link.url"><a :href="link.url">{{ link.title }}</a></li>
          </ul>
        </section>

        <nav class="news-pager" aria-label="More issues">
          <a v-if="adjacent.older" class="news-pager__link" :href="issueHref(adjacent.older.slug)">
            <span>{{ t.previousIssue }}</span>
            <strong>{{ adjacent.older.title }}</strong>
          </a>
          <span v-else />
          <a v-if="adjacent.newer" class="news-pager__link news-pager__link--next" :href="issueHref(adjacent.newer.slug)">
            <span>{{ t.nextIssue }}</span>
            <strong>{{ adjacent.newer.title }}</strong>
          </a>
        </nav>
      </section>

      <aside class="news-aside">
        <NewsProductionKit v-if="kit || loadsKit" :kit="kit" :issue-slug="issue.slug" />
        <section class="news-sources" :aria-label="t.sources">
          <h2>{{ t.sources }}</h2>
          <p>{{ issue.sources }}</p>
          <template v-if="issue.tags.length">
            <h2 class="news-sources__topics-heading">{{ t.topics }}</h2>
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
