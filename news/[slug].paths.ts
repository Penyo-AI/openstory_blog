import { newsIssues, validateNewsIssues } from '../.vitepress/theme/data/news'

// One page per issue in .vitepress/theme/data/news.ts.
export default {
  paths() {
    validateNewsIssues()
    return newsIssues.map(issue => ({ params: { slug: issue.slug } }))
  }
}
