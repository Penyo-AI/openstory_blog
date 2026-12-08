<script setup lang="ts">
import { NEWS_RSS_URL } from '../data/news'
import { NEWSLETTER_SUBSCRIBE_API } from '../data/site'

// Where the form is, stored with the subscriber (news_index / news_issue / news_topic).
withDefaults(defineProps<{ source?: string }>(), { source: 'news' })
</script>

<template>
  <section class="news-subscribe" aria-label="Subscribe to Plot Party News">
    <div class="news-subscribe__copy">
      <p class="news-subscribe__title">Get Plot Party News every week</p>
      <p>One short brief on microdrama, vertical video and AI storytelling, once a week.</p>
    </div>
    <form class="news-subscribe__form" data-news-subscribe :data-source="source" :action="NEWSLETTER_SUBSCRIBE_API" method="post" novalidate>
      <label class="visually-hidden" :for="`news-subscribe-email-${source}`">Email address</label>
      <input :id="`news-subscribe-email-${source}`" name="email" type="email" required autocomplete="email" placeholder="you@studio.com">
      <!-- Honeypot: people never see it, bots fill it in. -->
      <input class="news-subscribe__trap" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit">Subscribe</button>
    </form>
    <p class="news-subscribe__status" role="status" aria-live="polite" hidden />
    <a class="news-subscribe__rss" :href="NEWS_RSS_URL">Follow via RSS</a>
  </section>
</template>
