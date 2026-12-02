import { activeNewsTopics } from '../../.vitepress/theme/data/news'

// One archive per topic that has at least one issue.
export default {
  paths() {
    return activeNewsTopics().map(topic => ({ params: { tag: topic.tag } }))
  }
}
