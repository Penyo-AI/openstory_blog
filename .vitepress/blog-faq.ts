// FAQPage source (SEO 12/31 §3.4): collects the questions a reader can really see on a post,
// so the JSON-LD built in config.mts always matches the page.
export interface FaqItem {
  question: string
  answer: string
}

/** The parts of a markdown-it token used here. */
interface MdToken {
  type: string
  tag: string
  content: string
  children: MdToken[] | null
}

// "## FAQ" / "## Frequently Asked Questions" and the ja / ko / es headings, with an optional "(FAQ)".
// Keep in sync with FAQ_HEADING in scripts/verify-blog-seo.cjs.
const FAQ_HEADING = /^(?:faqs?|frequently asked questions|よくある質問|자주 묻는 질문|preguntas frecuentes)\s*(?:[（(]faqs?[)）])?$/i

// Closing sections such as "### Final Takeaway" or "### Ready to Test …?" also sit under some FAQ headings.
const isQuestion = (text: string) => /[?？]$/.test(text) && !/^ready to /i.test(text)

const clean = (text: string) => text.replace(/\u200b/g, '').replace(/\s+/g, ' ').trim()

// VitePress text tokens keep entities as written ("-&gt;"). One pass, so "&amp;gt;" becomes "&gt;", not ">".
const NAMED_ENTITIES: Record<string, string> = { gt: '>', lt: '<', quot: '"', nbsp: ' ', amp: '&' }
const decodeEntities = (text: string) =>
  text.replace(/&(?:#x([\da-f]{1,6})|#(\d{1,7})|(gt|lt|quot|nbsp|amp));/gi, (entity, hex, dec, name) => {
    if (name) return NAMED_ENTITIES[name.toLowerCase()]
    const code = hex ? parseInt(hex, 16) : Number(dec)
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity
  })

function inlineText(token?: MdToken): string {
  return clean((token?.children || []).map((child) => {
    if (child.type === 'softbreak' || child.type === 'hardbreak') return ' '
    if (child.type === 'html_inline' || child.type === 'image') return ''
    // Inline code shows entities literally on the page.
    return child.type === 'code_inline' ? child.content : decodeEntities(child.content)
  }).join(''))
}

/** `### question` + answer pairs under a FAQ `##` heading. */
function bodyFaq(tokens: MdToken[]): FaqItem[] {
  const items: FaqItem[] = []
  let inFaq = false
  let question = ''
  let answer: string[] = []
  const flush = () => {
    const text = clean(answer.join(' '))
    if (question && text) items.push({ question, answer: text })
    question = ''
    answer = []
  }
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]
    if (token.type === 'heading_open' && /^h[1-3]$/.test(token.tag)) {
      flush()
      index++ // the heading's own inline token
      const text = inlineText(tokens[index])
      if (token.tag !== 'h3') inFaq = FAQ_HEADING.test(text)
      else if (inFaq && isQuestion(text)) question = text
    } else if (question && token.type === 'inline') {
      answer.push(inlineText(token))
    } else if (question && (token.type === 'fence' || token.type === 'code_block')) {
      answer.push(token.content)
    }
  }
  flush()
  return items
}

/** Frontmatter `faq` counts only where the post renders it with <BlogFaq />. */
export function visibleFaq(tokens: MdToken[], frontmatterFaq: unknown): FaqItem[] {
  // VitePress parses a component on its own line as a top-level html_inline token, not html_block.
  const rendersFrontmatter = tokens.some((token) =>
    (token.type === 'html_block' || token.type === 'html_inline') && /<BlogFaq\b/.test(token.content))
  return [
    ...(rendersFrontmatter && Array.isArray(frontmatterFaq) ? frontmatterFaq as FaqItem[] : []),
    ...bodyFaq(tokens)
  ]
}
