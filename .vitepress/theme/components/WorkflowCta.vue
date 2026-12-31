<script setup lang="ts">
// One conversion card per post (SEO 12/31 §3.4), injected after the second H2 section by the
// markdown-it rule in config.mts. Dubbing posts (slug contains "dubbing") link the dubbing tool.
import { computed } from 'vue'
import { useData } from 'vitepress'
import { localizeSiteHref } from '../data/i18n'
import { usePageLocale } from '../composables/locale'

const { frontmatter } = useData()
const { locale, t } = usePageLocale()
const href = computed(() => {
  const isDubbing = /(?:^|-)dubbing(?:-|$)/.test(String(frontmatter.value.postSlug || ''))
  const path = isDubbing ? '/tools/ai-subtitles-and-dubbing' : '/tools/ai-short-drama-generator'
  return localizeSiteHref(`https://plotparty.ai${path}`, locale.value)
})
</script>

<template>
  <aside class="workflow-cta" :aria-label="t.workflowCtaButton">
    <p>{{ t.workflowCtaText }}</p>
    <a class="workflow-cta-button" :href="href"><span aria-hidden="true">→ </span>{{ t.workflowCtaButton }}</a>
  </aside>
</template>

<style scoped>
.workflow-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  margin: 32px 0;
  padding: 18px 22px;
  border: 1px solid #e5e7eb;
  border-left: 3px solid #ff6728;
  border-radius: 14px;
}
.workflow-cta p { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.5; }
.workflow-cta .workflow-cta-button {
  flex-shrink: 0;
  padding: 9px 20px;
  border-radius: 999px;
  background: #ff6728;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.workflow-cta .workflow-cta-button:hover { background: #ff4a0d; }
.workflow-cta .workflow-cta-button:focus-visible { outline: 2px solid #ff6728; outline-offset: 3px; }
@media (max-width: 640px) {
  .workflow-cta { flex-direction: column; align-items: flex-start; }
}
</style>
