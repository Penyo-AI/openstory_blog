const fs = require('fs')
const path = require('path')

// Blog sitemap. Written to public/sitemap.xml and served at /blog/sitemap.xml,
// so it may only list URLs under /blog (a sitemap cannot cover URLs outside its
// own directory). Legacy /page/* routes are deliberately excluded: /page/blog/*
// and /page/seedance-2-5 are 301s, and the /page/news/* issues were reported as
// orphan sitemap pages. /page/sitemap.xml now 301s here (see server.cjs).
const siteUrl = 'https://plotparty.ai'
const basePath = '/blog'
const cwd = process.cwd()
const postsDir = path.join(cwd, 'posts')
const outputPath = path.join(cwd, 'public', 'sitemap.xml')

function getMarkdownDate(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  const match = content.match(/^---\n[\s\S]*?\ndate:\s*['"]?([^'"\n]+)['"]?\n[\s\S]*?\n---/)

  return match ? Date.parse(match[1].trim()) : 0
}

function getPostEntries() {
  if (!fs.existsSync(postsDir)) return []

  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const filePath = path.join(postsDir, file)

      return {
        file,
        filePath,
        publishedAt: getMarkdownDate(filePath)
      }
    })
    .sort((a, b) => b.publishedAt - a.publishedAt || a.file.localeCompare(b.file))
    .map((file) => {
      const slug = file.file.replace(/\.md$/, '')
      const stat = fs.statSync(file.filePath)

      return {
        loc: `${siteUrl}${basePath}/${slug}`,
        lastmod: stat.mtime.toISOString(),
        priority: '0.8'
      }
    })
}

function buildUrlXml(entry) {
  return [
    '  <url>',
    `    <loc>${entry.loc}</loc>`,
    `    <lastmod>${entry.lastmod}</lastmod>`,
    `    <priority>${entry.priority}</priority>`,
    '  </url>'
  ].join('\n')
}

function main() {
  const entries = [
    {
      loc: `${siteUrl}${basePath}`,
      lastmod: new Date().toISOString(),
      priority: '1.0'
    },
    ...getPostEntries()
  ]

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(buildUrlXml),
    '</urlset>',
    ''
  ].join('\n')

  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, xml, 'utf8')

  console.log(`Generated sitemap: ${outputPath}`)
}

main()
