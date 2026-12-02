# Blog cover publishing

For new `posts/*.md` entries, set the final `title`, leave `coverImage` blank (or omit it), and run:

```sh
npm run publish:prepare
```

This generates one cover per missing article from its title, saves it under `public/images/blog/<slug>.webp`, sets the Markdown frontmatter URL, and builds the site and sitemap. It uses Node 20+, `cwebp` (Homebrew package `webp`), and `OPENAI_API_KEY` in the authoring environment. To prepare only selected drafts, use `npm run covers:generate -- <slug> [<slug> ...]`. Never put the API key in Git or pass it to the production build.

Review the resulting image at card size before publishing. Use a title-specific photographic scene and vary the color grade, framing and treatment (film still, series key art, documentary, or advertising photograph). Optionally set `coverHeadline` to a short title excerpt (up to 36 characters) for readable thumbnail typography; otherwise the generator omits text. Commit the Markdown and WebP together. Use the normal deployment runbook, and verify the listing thumbnail, article hero and share image. Existing cover URLs are left intact. The standard `npm run build` only validates covers; if an article has no cover or references a missing local asset, it fails rather than generating on the server or publishing a blank card.

`coverImage` in the article's frontmatter is the single source for cards, headers, Open Graph, Twitter cards and Article structured data. The separately maintained `posts.ts` still holds listing details, but no longer contains cover URLs. News covers use a separate workflow.

## December 2026 revision: Cinema V2

The 21 covers introduced in `de8e573` have been redesigned title by title. The first pass used the Dreamina/LTX illustration as a style reference and saturated the grid with similar orange tones. That reference and the uniform illustration treatment are rejected for this batch and for the default generator. The other 25 covers and all article body text are unchanged.

The current `*-cinema-v2.webp` assets pair photographic subjects with article-specific palettes and layouts: a finance-thriller budgeting desk, an industry pitch scene, anime-inspired live action, documentary production photography, and product-advertising stills. Only selected covers show a short English headline. See [art direction](docs/cover-art-direction-cinema-v2.txt) for the brief by slug. The versioned filenames avoid stale thumbnails because image URLs are immutable; the original URLs still resolve for prior shares.
