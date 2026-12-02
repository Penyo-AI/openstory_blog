# Blog cover publishing

For new `posts/*.md` entries, set the final `title`, leave `coverImage` blank (or omit it), and run:

```sh
npm run publish:prepare
```

This generates one cover per missing article from its title, saves it under `public/images/blog/<slug>.webp`, sets the Markdown frontmatter URL, and builds the site and sitemap. It uses Node 20+, `cwebp` (Homebrew package `webp`), and `OPENAI_API_KEY` in the authoring environment. To prepare only selected drafts, use `npm run covers:generate -- <slug> [<slug> ...]`. Never put the API key in Git or pass it to the production build.

Review the resulting image at card size before publishing. Commit the Markdown and WebP together. Use the normal deployment runbook, and verify the listing thumbnail, article hero and share image. Existing cover URLs are left intact. The standard `npm run build` only validates covers; if an article has no cover or references a missing local asset, it fails rather than generating on the server or publishing a blank card.

`coverImage` in the article's frontmatter is the single source for cards, headers, Open Graph, Twitter cards and Article structured data. The separately maintained `posts.ts` still holds listing details, but no longer contains cover URLs. News covers use a separate workflow.

## December 2026 backfill

The 21 newly illustrated covers use stable `<slug>.webp` names. The existing [Higgsfield cover](public/images/blog/cover-vs-higgsfield.jpg) establishes the warm amber/cream editorial palette; the [Dreamina/LTX cover](public/images/blog/cover-vs-dreamina-ltx.jpg) was passed as a style reference, not a composition to copy. Each new cover uses a topic-specific, text-free composition with crop-safe framing. The previous 25 covers and article body content are protected. This records the implemented direction, not separate stakeholder approval of each asset.
