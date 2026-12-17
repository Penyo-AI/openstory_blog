import { I18N_LOCALES } from '../../.vitepress/theme/data/i18n'
import { newsIndexLocales } from '../../.vitepress/i18n-content'

// /<locale>/page/news exists only once that language has an issue; server.cjs 307s it to /page/news otherwise.
export default {
  paths() {
    const live = newsIndexLocales()
    return I18N_LOCALES.filter((locale) => live.includes(locale)).map((locale) => ({ params: { locale } }))
  }
}
