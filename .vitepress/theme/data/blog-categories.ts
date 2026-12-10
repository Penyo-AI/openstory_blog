/**
 * /blog 筛选栏的 6 个固定分类（SEO 12/10 Doc 02）。按钮只是前端状态切换，不生成 ?tag= 或 /blog/tag/* 链接；
 * 文章的原始 tags 不改，在这里映射归类（大小写不敏感），一篇可以进多个类，都没命中的归入 workflows。
 */
export const BLOG_CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'workflows', label: 'Tutorials & Workflows' },
  { key: 'comparisons', label: 'Comparisons' },
  { key: 'models', label: 'Models & MCP' },
  { key: 'industry', label: 'Industry & Data' },
  { key: 'microdrama', label: 'Microdrama & Localization' },
] as const

export type BlogCategoryKey = (typeof BLOG_CATEGORIES)[number]['key']

const TAG_TO_CATEGORY: Record<string, BlogCategoryKey> = {
  // Tutorials & Workflows
  'workflows': 'workflows',
  'workflow': 'workflows',
  'tutorial': 'workflows',
  'tutorials & workflows': 'workflows',
  'consistency': 'workflows',
  '3d snowglobe': 'workflows',
  'storyboarding': 'workflows',
  'prompts': 'workflows',
  'filmmaking': 'workflows',
  'creators': 'workflows',
  // Comparisons
  'comparison': 'comparisons',
  'comparisons': 'comparisons',
  'comparisons & industry': 'comparisons',
  'reviews': 'comparisons',
  'ai video canvas': 'comparisons',
  // Models & MCP
  'models': 'models',
  'model guides': 'models',
  'ai video': 'models',
  'ai image': 'models',
  'mcp': 'models',
  // Industry & Data
  'industry & economics': 'industry',
  'industry': 'industry',
  'economics': 'industry',
  'market data': 'industry',
  'production costs': 'industry',
  'monetization': 'industry',
  'distribution': 'industry',
  'brands': 'industry',
  'producers': 'industry',
  'landscape': 'industry',
  'strategy': 'industry',
  // Microdrama & Localization
  'microdrama': 'microdrama',
  'ai drama': 'microdrama',
  'anime': 'microdrama',
  'ai anime': 'microdrama',
  'localization': 'microdrama',
  'industry & localization': 'microdrama',
}

export function getPostCategories(post: { category?: string; tags?: string[] }): BlogCategoryKey[] {
  const matched = new Set<BlogCategoryKey>()
  for (const item of [post.category, ...(post.tags ?? [])]) {
    const key = item && TAG_TO_CATEGORY[item.trim().toLowerCase()]
    if (key) matched.add(key)
  }
  if (matched.size === 0) matched.add('workflows')
  return Array.from(matched)
}
