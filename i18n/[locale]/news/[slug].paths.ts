import { i18nContent } from '../../../.vitepress/i18n-content'

// One page per translated issue: i18n/<locale>/news/<slug>.json → /<locale>/page/news/<slug>.
export default {
  paths() {
    return i18nContent().news.map(({ locale, slug }) => ({ params: { locale, slug } }))
  }
}
