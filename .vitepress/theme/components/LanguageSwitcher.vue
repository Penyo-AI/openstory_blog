<script setup lang="ts">
// Plain <a href> links to the languages this article really exists in (spec 01 §3.4).
import { usePageLocale } from '../composables/locale'

const { locale, t, alternates } = usePageLocale()
</script>

<template>
  <nav v-if="alternates.length > 1" class="language-switcher" :aria-label="t.languages">
    <span class="language-switcher__label">{{ t.languages }}</span>
    <template v-for="item in alternates" :key="item.locale">
      <span v-if="item.locale === locale" class="language-switcher__current" aria-current="page">{{ item.label }}</span>
      <a v-else :href="item.href" :hreflang="item.locale" :lang="item.locale">{{ item.label }}</a>
    </template>
  </nav>
</template>

<style scoped>
.language-switcher { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 0 0 18px; font-size: 13px; }
.language-switcher__label { color: #71717a; }
.language-switcher a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.language-switcher__current { font-weight: 600; }
</style>
