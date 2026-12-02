export const APP_BASE_URL = 'https://plotparty.ai'
export const SIGNUP_URL = `${APP_BASE_URL}/home?auth=register`
export const SUBSCRIBE_URL = `${APP_BASE_URL}/home?subscribe=1`

export function appUrl(path = '') {
  if (path === '/home') return SIGNUP_URL
  return `${APP_BASE_URL}${path}`
}

// Newsletter signup slot on /page/news. Pages are static (MPA, no hydration),
// so wiring a provider is configuration only. Leave both empty to show RSS only.
// - embedUrl: provider iframe embed (e.g. the Beehiiv subscribe embed URL).
// - formAction: endpoint that accepts a plain HTML POST with `emailField`
//   (Loops form endpoint, or an internal API later).
export const NEWSLETTER = {
  embedUrl: '',
  embedHeight: 52,
  formAction: '',
  emailField: 'email'
}
