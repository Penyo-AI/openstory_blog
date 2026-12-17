<script setup lang="ts">
// Translated pages link the main site's translated tool page when there is one, else the English one.
import { computed } from 'vue'
import { localizeSiteHref } from '../data/i18n'
import { usePageLocale } from '../composables/locale'

const { locale, t } = usePageLocale()
const links = computed(() => t.value.coreLinks.map((link) => ({ ...link, href: localizeSiteHref(link.href, locale.value) })))
</script>

<template>
  <section class="core-studio-links" aria-labelledby="core-studio-links-title">
    <h2 id="core-studio-links-title">{{ t.coreLinksTitle }}</h2>
    <ul>
      <li v-for="link in links" :key="link.href"><a :href="link.href">{{ link.label }}</a> — {{ link.text }}</li>
    </ul>
  </section>
</template>
