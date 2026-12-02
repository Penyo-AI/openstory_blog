import { createContentLoader } from 'vitepress'

declare const data: Record<string, string>
export { data }

export default createContentLoader('posts/*.md', {
  transform(posts) {
    return Object.fromEntries(posts.map(({ url, frontmatter }) => [
      url.split('/').at(-1),
      frontmatter.coverImage || '',
    ]))
  },
})
