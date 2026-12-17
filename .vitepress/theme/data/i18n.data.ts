// Translations for the theme components (which cannot read files): the localized
// Blog/News lists, related posts and the News issue text. See .vitepress/i18n-content.ts.
import { loadI18nContent, type I18nContent } from '../../i18n-content'

declare const data: I18nContent
export { data }

export default {
  watch: ['../../../i18n/*/posts/*.md', '../../../i18n/*/news/*.json'],
  load(): I18nContent {
    return loadI18nContent()
  }
}
