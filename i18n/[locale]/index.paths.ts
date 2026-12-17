import { I18N_LOCALES } from '../../.vitepress/theme/data/i18n'
import { blogIndexLocales } from '../../.vitepress/i18n-content'

// /<locale>/blog exists only once that language has an article; server.cjs 307s it to /blog otherwise.
export default {
  paths() {
    const live = blogIndexLocales()
    return I18N_LOCALES.filter((locale) => live.includes(locale)).map((locale) => ({ params: { locale } }))
  }
}
