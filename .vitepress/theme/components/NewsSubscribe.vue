<script setup lang="ts">
import { NEWS_RSS_URL } from '../data/news'
import { NEWSLETTER } from '../data/site'
</script>

<template>
  <section class="news-subscribe" aria-label="Subscribe to Plot Party News">
    <div class="news-subscribe__copy">
      <p class="news-subscribe__title">Get Plot Party News every week</p>
      <p>One short brief on microdrama, vertical video and AI storytelling, once a week.</p>
    </div>
    <iframe
      v-if="NEWSLETTER.embedUrl"
      class="news-subscribe__embed"
      :src="NEWSLETTER.embedUrl"
      :height="NEWSLETTER.embedHeight"
      title="Subscribe to Plot Party News"
      loading="lazy"
      frameborder="0"
      scrolling="no"
    />
    <form v-else-if="NEWSLETTER.formAction" class="news-subscribe__form" :action="NEWSLETTER.formAction" method="post">
      <label class="visually-hidden" for="news-subscribe-email">Email address</label>
      <input id="news-subscribe-email" :name="NEWSLETTER.emailField" type="email" required autocomplete="email" placeholder="you@studio.com">
      <button type="submit">Subscribe</button>
    </form>
    <a class="news-subscribe__rss" :href="NEWS_RSS_URL">Follow via RSS</a>
  </section>
</template>
