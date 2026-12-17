import { computed } from 'vue'
import { useData } from 'vitepress'
import { isI18nLocale, UI, type PageLocale } from '../data/i18n'

export interface PageAlternate {
  locale: PageLocale
  label: string
  href: string
}

/**
 * Language of the current page. config.mts sets `frontmatter.locale` on translated
 * Blog/News pages and `frontmatter.i18nAlternates` on every page that has translations.
 */
export function usePageLocale() {
  const { frontmatter } = useData()
  const locale = computed<PageLocale>(() => (isI18nLocale(frontmatter.value.locale) ? frontmatter.value.locale : 'en'))
  const t = computed(() => UI[locale.value])
  const alternates = computed<PageAlternate[]>(() => frontmatter.value.i18nAlternates || [])
  return { locale, t, alternates }
}
