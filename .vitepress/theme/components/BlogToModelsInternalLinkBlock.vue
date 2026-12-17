<script setup lang="ts">
import { computed } from 'vue'
import { localizeSiteHref } from '../data/i18n'
import { usePageLocale } from '../composables/locale'

const { locale, t } = usePageLocale()
const MODELS = [
  ['https://plotparty.ai/seedance/2.5', 'Seedance 2.5 — Multi-reference AI video generation'],
  ['https://plotparty.ai/kling/4.0', 'Kling 4.0 — 30-second keyframe-controlled AI video'],
  ['https://plotparty.ai/gemini-omni/flash', 'Gemini Omni Flash — Six-reference multi-subject video'],
  ['https://plotparty.ai/minimax/h3', 'MiniMax H3 (Hailuo 03) — Reference-to-video and dialogue workflows'],
  ['https://plotparty.ai/seedvr/2', 'SeedVR 2 — AI video upscaling and detail restoration'],
  ['https://plotparty.ai/nano-banana/2', 'Nano Banana 2 — Image generation and reference consistency'],
  ['https://plotparty.ai/gpt-image/2.5', 'GPT Image 2.5 — Image editing and character sheets'],
  ['https://plotparty.ai/midjourney', 'Midjourney — Cinematic key art and world building'],
  ['https://plotparty.ai/grok-imagine', 'Grok Imagine — Bold concept art and character moods'],
  ['https://plotparty.ai/models', 'Compare all Plot Party models']
] as const
const links = computed(() => MODELS.map(([href, label]) => ({ href: localizeSiteHref(href, locale.value), label })))
</script>

<template>
  <section class="blog-model-links" :aria-label="locale === 'en' ? 'AI Models on Plot Party' : t.modelsTitle">
    <h2>{{ t.modelsTitle }}</h2>
    <ul>
      <li v-for="link in links" :key="link.href"><a :href="link.href">{{ link.label }}</a></li>
    </ul>
  </section>
</template>
