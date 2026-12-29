export const APP_BASE_URL = 'https://plotparty.ai'
export const SIGNUP_URL = `${APP_BASE_URL}/home?auth=register`
export const SUBSCRIBE_URL = `${APP_BASE_URL}/home?subscribe=1`

export function appUrl(path = '') {
  if (path === '/home') return SIGNUP_URL
  return `${APP_BASE_URL}${path}`
}

// Newsletter signup on /page/news: POST JSON { email, source, page_url } to the
// main site's API (openstory_backend app_v2/api/newsletter). Pages are static
// (MPA, no hydration), so public/news-subscribe.js submits the form.
// Subscribers show up in /admin/blog-subscriptions as "Guest".
export const NEWSLETTER_SUBSCRIBE_API = '/api/v2/newsletter/subscribe'

/** The Production Kit of a News issue, or the default one: `${STUDIO_TEMPLATE_API}/<issue slug>`. */
export const STUDIO_TEMPLATE_API = '/api/v2/studio/templates/by-issue'
