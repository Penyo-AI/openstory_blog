// Multi-language Blog & News (SEO 2026-12-15 spec 01). Browser-safe: no fs.
//
// English stays at /blog/<slug> and /page/news/<slug>. Translations live at
// /<locale>/blog/<slug> and /<locale>/page/news/<slug> with the English slug.
// Translation files: i18n/<locale>/posts/<slug>.md and i18n/<locale>/news/<slug>.json
// (see I18N.md). server.cjs 307s every locale URL without a translation back to
// the English page, so only real translations are ever served under a prefix.
import type { NewsIssue } from './news'

export const I18N_LOCALES = ['ja', 'ko', 'es'] as const
export type I18nLocale = (typeof I18N_LOCALES)[number]
export type PageLocale = 'en' | I18nLocale

export const SITE_URL = 'https://plotparty.ai'

export function isI18nLocale(value: unknown): value is I18nLocale {
  return typeof value === 'string' && (I18N_LOCALES as readonly string[]).includes(value)
}

export const LOCALE_LABELS: Record<PageLocale, string> = { en: 'English', ja: '日本語', ko: '한국어', es: 'Español' }
export const OG_LOCALES: Record<PageLocale, string> = { en: 'en_US', ja: 'ja_JP', ko: 'ko_KR', es: 'es_ES' }
export const DATE_LOCALES: Record<PageLocale, string> = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', es: 'es-ES' }

const prefix = (locale: PageLocale) => (locale === 'en' ? '' : `/${locale}`)
export const blogIndexPath = (locale: PageLocale) => `${prefix(locale)}/blog`
export const blogPostPath = (slug: string, locale: PageLocale) => `${prefix(locale)}/blog/${slug}`
export const newsIndexPath = (locale: PageLocale) => `${prefix(locale)}/page/news`
export const newsIssuePath = (slug: string, locale: PageLocale) => `${prefix(locale)}/page/news/${slug}`

/**
 * Main-site pages published in every prefixed language. Mirror of LOCALIZED_PATHS in
 * openstory_frontend_v2 src/lib/seo/i18n/routes.ts: add a path here when the main site
 * ships its translations. Anything else keeps its English URL.
 */
const MAIN_SITE_LOCALIZED_PATHS = new Set([
  '/tools/ai-microdrama-generator',
  '/tools/ai-anime-microdrama-generator',
  '/tools/move-manga-panel',
  '/tools/ai-subtitles-and-dubbing',
  '/tools/ai-short-drama-generator',
  '/tools/novel-to-video-ai',
  '/tools/consistent-character-video',
  '/tools/ai-storyboard-generator',
  '/tools/image-to-video',
  '/seedance/2.5-4k',
  '/kling/4.0',
  '/',
  '/microdrama'
])

/** https://plotparty.ai/tools/x → https://plotparty.ai/ja/tools/x when that page is translated. */
export function localizeSiteHref(href: string, locale: PageLocale): string {
  if (locale === 'en') return href
  const match = /^(https:\/\/plotparty\.ai)?(\/[^?#]*)?([?#].*)?$/.exec(href)
  if (!match) return href
  const [, origin = '', path = '/', rest = ''] = match
  if (!origin && !path.startsWith('/')) return href
  const clean = path.replace(/\/+$/, '') || '/'
  if (!MAIN_SITE_LOCALIZED_PATHS.has(clean)) return href
  return `${origin}${clean === '/' ? `/${locale}` : `/${locale}${clean}`}${rest}`
}

/** A translated News issue: the English issue with every reader-facing text replaced. */
export interface NewsTranslation {
  slug: string
  locale: I18nLocale
  title: string
  seoTitle: string
  metaDescription: string
  excerpt: string
  deck: string
  signals: string[]
  /** Same order as the English stories; sources and links stay English. */
  stories: Array<{ title: string; body: string; context?: string; why: string; date?: string }>
  editorialTitle?: string
  week?: string
  bannerAlt?: string
  sources?: string
  /** ISO 8601 with timezone; the English issue's date when absent. */
  dateModified?: string
}

export interface BlogTranslation {
  slug: string
  locale: I18nLocale
  title: string
  seoTitle: string
  description: string
  excerpt: string
  date: string
  lastUpdated?: string
  readingTime?: number
  /** Set on posts written for one language, without an English original. */
  native?: { coverImage: string; author: string; tags: string[] }
}

export function localizeNewsIssue(issue: NewsIssue, t: NewsTranslation): NewsIssue {
  return {
    ...issue,
    title: t.title,
    editorialTitle: t.editorialTitle || t.title,
    description: t.metaDescription,
    summary: t.excerpt,
    deck: t.deck,
    signals: t.signals,
    quickReads: [],
    week: t.week || issue.week,
    bannerAlt: t.bannerAlt || issue.bannerAlt,
    sources: t.sources || issue.sources,
    dateModified: t.dateModified || issue.dateModified,
    // Only translated text: an English `context` never leaks into a translation without one.
    stories: issue.stories.map((story, index) => {
      const tr = t.stories[index]
      return { ...story, title: tr.title, body: tr.body, why: tr.why, context: tr.context, date: tr.date || story.date }
    }),
    relatedLinks: undefined,
    productionKit: undefined
  }
}

export interface UiStrings {
  skipToArticle: string
  onThisPage: string
  studioTitle: string
  studioText: string
  openStudio: string
  exploreCanvas: string
  blog: string
  minRead: (minutes: number) => string
  continueReading: string
  exploreMore: string
  relatedArticles: string
  ctaTitle: string
  ctaText: string
  getStarted: string
  subscribe: string
  blogIndexText: string
  latest: string
  listCtaTitle: string
  listCtaText: string
  startCreating: string
  pricing: string
  contactSales: string
  languages: string
  coreLinksTitle: string
  coreLinks: Array<{ href: string; label: string; text: string }>
  bannerEyebrow: string
  bannerTitle: string
  bannerText: string
  bannerStudio: string
  bannerCanvas: string
  bannerExplore: string
  workflowCtaText: string
  workflowCtaButton: string
  modelsTitle: string
  newsTagline: string
  newsIndexTitle: string
  newsIndexDeck: string
  latestIssues: string
  issuesCount: (count: number) => string
  aboutFeed: string
  aboutFeedText: string
  browseByTopic: string
  dispatch: string
  scrollTitle: string
  signalsCount: (count: number) => string
  bigDrop: string
  allNews: string
  whyItMatters: string
  source: string
  relatedGuides: string
  previousIssue: string
  nextIssue: string
  sources: string
  topics: string
  readFullIssue: string
}

// SEO 12/21 A2: the main site's five exact-anchor core commercial links (CoreStudioLinks), same order.
const CORE_LINK_PATHS = [
  'https://plotparty.ai/tools/ai-microdrama-generator',
  'https://plotparty.ai/microdrama',
  'https://plotparty.ai/tools/ai-video-canvas',
  'https://plotparty.ai/tools/ai-storyboard-generator',
  'https://plotparty.ai/license'
]
const coreLinks = (items: Array<[string, string]>) =>
  items.map(([label, text], index) => ({ href: CORE_LINK_PATHS[index], label, text }))

export const UI: Record<PageLocale, UiStrings> = {
  en: {
    skipToArticle: 'Skip to article',
    onThisPage: 'On this page',
    studioTitle: 'Turn your next idea into a story',
    studioText: 'Plan characters, storyboard scenes and build your next episode with an AI agent.',
    openStudio: 'Open Studio →',
    exploreCanvas: 'Explore the canvas →',
    blog: 'Blog',
    minRead: (minutes) => `${minutes} min read`,
    continueReading: 'Continue Reading',
    exploreMore: 'Explore More',
    relatedArticles: 'Related Articles',
    ctaTitle: 'Start Creating with Plot Party',
    ctaText: 'Turn your ideas into AI-generated microdramas. No filmmaking experience required.',
    getStarted: 'Get Started Free',
    subscribe: 'Subscribe for Updates',
    blogIndexText: 'Guides, tutorials, and insights on AI storytelling, microdrama creation, and the future of creative content.',
    latest: 'Latest',
    listCtaTitle: 'Ready to Create Your Own Story?',
    listCtaText: 'Join thousands of creators using AI to direct microdramas, build worlds, and tell stories.',
    startCreating: 'Start Creating',
    pricing: 'Pricing',
    contactSales: 'Contact Sales',
    languages: 'Read in',
    coreLinksTitle: 'Core Plot Party Studio Workflows',
    coreLinks: coreLinks([
      ['Plot Party AI Microdrama Studio', 'Produce 20–60 episode 9:16 series from 480p drafts to 4K masters with a locked cast'],
      ['What Is a Microdrama (2026 Guide)', 'Formats, episode structure, platforms and economics of vertical short dramas'],
      ['Plot Party AI Video Canvas', 'Route 13 frontier video models on one visual node canvas'],
      ['9-Grid AI Storyboard Generator', 'Turn scripts into consistent 9-grid storyboards before rendering video'],
      ['License Completed Vertical Microdramas', 'Browse finished 9:16 series ready for platforms, channels and brands']
    ]),
    bannerEyebrow: 'Plot Party Studio & Canvas',
    bannerTitle: 'Create Multi-Shot AI Videos & 9:16 Series in Plot Party',
    bannerText: 'Go from script to 60-episode microdramas in Drama Studio, or wire 13 frontier image & video models (Seedance 2.5 4K, Kling 4.0, Veo 3.1, Midjourney) on an infinite AI Canvas.',
    bannerStudio: 'Open Drama Studio',
    bannerCanvas: 'Open Free Canvas',
    bannerExplore: 'Explore AI Video Canvas ->',
    workflowCtaText: 'Turn this workflow into a 9:16 short drama across 13 models',
    workflowCtaButton: 'Start Free',
    modelsTitle: 'Run Top AI Video & Image Models in Plot Party Studio',
    newsTagline: 'Weekly microdrama market brief',
    newsIndexTitle: 'AI Short Drama News, Microdrama Trends, and Creator Platform Signals',
    newsIndexDeck: 'A weekly digest tracking vertical drama, AI storytelling, interactive characters, creator platforms, and the business shifts shaping short-form entertainment.',
    latestIssues: 'Latest Issues',
    issuesCount: (count) => `${count} issues`,
    aboutFeed: 'About This Feed',
    aboutFeedText: 'Weekly reporting and analysis for AI video, microdrama, vertical series, and creator-platform strategy.',
    browseByTopic: 'Browse by Topic',
    dispatch: 'Plot Party Dispatch',
    scrollTitle: 'The 30-Second Scroll',
    signalsCount: (count) => `${count} signals`,
    bigDrop: 'The Big Drop',
    allNews: 'All Plot Party News',
    whyItMatters: 'Why it matters:',
    source: 'Source',
    relatedGuides: 'Related Guides & Tools',
    previousIssue: '← Previous issue',
    nextIssue: 'Next issue →',
    sources: 'Sources',
    topics: 'Topics',
    readFullIssue: 'Read the full issue'
  },
  ja: {
    skipToArticle: '本文へスキップ',
    onThisPage: '目次',
    studioTitle: '次のアイデアをストーリーに',
    studioText: 'AIエージェントと一緒に、キャラクター設計・絵コンテ・次のエピソード制作まで進められます。',
    openStudio: 'Studioを開く →',
    exploreCanvas: 'Canvasを見る →',
    blog: 'ブログ',
    minRead: (minutes) => `${minutes}分で読めます`,
    continueReading: '続けて読む',
    exploreMore: '関連ページ',
    relatedArticles: '関連記事',
    ctaTitle: 'Plot Partyで制作を始めましょう',
    ctaText: 'アイデアをAIショートドラマに。映像制作の経験は不要です。',
    getStarted: '無料で始める',
    subscribe: '最新情報を受け取る',
    blogIndexText: 'AIストーリーテリング、ショートドラマ制作、クリエイティブの未来に関するガイドと解説。',
    latest: '最新記事',
    listCtaTitle: 'あなたのストーリーを作りませんか？',
    listCtaText: 'AIでショートドラマを監督し、世界観をつくり、物語を届けるクリエイターが集まっています。',
    startCreating: '制作を始める',
    pricing: '料金',
    contactSales: '営業に問い合わせ',
    languages: '他の言語で読む',
    coreLinksTitle: 'Plot Party Studio の主要ワークフロー',
    coreLinks: coreLinks([
      ['Plot Party AIショートドラマスタジオ', '480pドラフトから4Kマスターまで、キャストを固定して20〜60話の9:16シリーズを制作'],
      ['ショートドラマとは？（2026年ガイド）', '縦型ショートドラマのフォーマット、話数構成、配信先、制作費の基本'],
      ['Plot Party AI動画キャンバス', '13種類の最先端動画モデルを1つのノードキャンバスで使い分け'],
      ['9コマAI絵コンテ生成', '動画をレンダリングする前に、台本から一貫性のある9コマ絵コンテを作成'],
      ['完成済み縦型ショートドラマのライセンス', 'プラットフォーム・チャンネル・ブランド向けの完成済み9:16シリーズを探す']
    ]),
    bannerEyebrow: 'Plot Party Studio & Canvas',
    bannerTitle: 'Plot PartyでマルチショットAI動画と9:16シリーズを制作',
    bannerText: 'Drama Studioで台本から60話のショートドラマへ。または無限のAI Canvas上で13種類の画像・動画モデル（Seedance 2.5 4K、Kling 4.0、Veo 3.1、Midjourney）をつなげられます。',
    bannerStudio: 'Drama Studioを開く',
    bannerCanvas: '無料でCanvasを開く',
    bannerExplore: 'AI Video Canvasを見る ->',
    workflowCtaText: 'このワークフローを、13種類のモデルで9:16ショートドラマに',
    workflowCtaButton: '無料で始める',
    modelsTitle: 'Plot Party Studioで使える主要なAI動画・画像モデル',
    newsTagline: '週刊ショートドラマ市場ブリーフ',
    newsIndexTitle: 'AIショートドラマ・ニュース、マイクロドラマの動向とプラットフォームの最新シグナル',
    newsIndexDeck: '縦型ドラマ、AIストーリーテリング、クリエイタープラットフォーム、ショート動画エンタメを動かすビジネスの変化を毎週まとめてお届けします。',
    latestIssues: '最新号',
    issuesCount: (count) => `${count}号`,
    aboutFeed: 'このニュースについて',
    aboutFeedText: 'AI動画、ショートドラマ、縦型シリーズ、クリエイタープラットフォーム戦略に関する週刊レポートと分析。',
    browseByTopic: 'トピック別（英語）',
    dispatch: 'Plot Party Dispatch',
    scrollTitle: '30秒でわかる今週の動き',
    signalsCount: (count) => `${count}件`,
    bigDrop: '今週の主要ニュース',
    allNews: 'Plot Party News 一覧',
    whyItMatters: 'ポイント：',
    source: '出典',
    relatedGuides: '関連ガイドとツール',
    previousIssue: '← 前の号',
    nextIssue: '次の号 →',
    sources: '出典',
    topics: 'トピック（英語）',
    readFullIssue: '全文を読む'
  },
  ko: {
    skipToArticle: '본문으로 건너뛰기',
    onThisPage: '목차',
    studioTitle: '다음 아이디어를 이야기로',
    studioText: 'AI 에이전트와 함께 캐릭터 기획, 스토리보드, 다음 에피소드 제작까지 진행하세요.',
    openStudio: 'Studio 열기 →',
    exploreCanvas: 'Canvas 둘러보기 →',
    blog: '블로그',
    minRead: (minutes) => `${minutes}분 분량`,
    continueReading: '이어서 읽기',
    exploreMore: '더 알아보기',
    relatedArticles: '관련 글',
    ctaTitle: 'Plot Party로 제작을 시작하세요',
    ctaText: '아이디어를 AI 숏드라마로 만들어 보세요. 영상 제작 경험이 없어도 됩니다.',
    getStarted: '무료로 시작하기',
    subscribe: '소식 받아보기',
    blogIndexText: 'AI 스토리텔링, 숏드라마 제작, 크리에이티브 콘텐츠의 미래에 관한 가이드와 인사이트.',
    latest: '최신 글',
    listCtaTitle: '나만의 이야기를 만들어 볼까요?',
    listCtaText: 'AI로 숏드라마를 연출하고 세계관을 만들며 이야기를 전하는 크리에이터들과 함께하세요.',
    startCreating: '제작 시작하기',
    pricing: '요금제',
    contactSales: '영업팀 문의',
    languages: '다른 언어로 읽기',
    coreLinksTitle: 'Plot Party Studio 핵심 워크플로',
    coreLinks: coreLinks([
      ['Plot Party AI 숏드라마 스튜디오', '캐스팅을 고정한 채 480p 초안부터 4K 마스터까지 20~60화 9:16 시리즈 제작'],
      ['숏드라마란? (2026 가이드)', '세로형 숏드라마의 포맷, 회차 구성, 플랫폼, 제작비 기초'],
      ['Plot Party AI 비디오 캔버스', '13개 최신 영상 모델을 하나의 노드 캔버스에서 활용'],
      ['9컷 AI 스토리보드 생성기', '영상 렌더링 전에 대본을 일관된 9컷 스토리보드로 변환'],
      ['완성된 세로형 숏드라마 라이선스', '플랫폼·채널·브랜드용 완성 9:16 시리즈 둘러보기']
    ]),
    bannerEyebrow: 'Plot Party Studio & Canvas',
    bannerTitle: 'Plot Party에서 멀티샷 AI 영상과 9:16 시리즈 제작',
    bannerText: 'Drama Studio에서 대본을 60화 숏드라마로 만들거나, 무한 AI Canvas에서 13개 이미지·영상 모델(Seedance 2.5 4K, Kling 4.0, Veo 3.1, Midjourney)을 연결하세요.',
    bannerStudio: 'Drama Studio 열기',
    bannerCanvas: '무료 Canvas 열기',
    bannerExplore: 'AI Video Canvas 둘러보기 ->',
    workflowCtaText: '이 워크플로를 13개 모델로 9:16 숏드라마로 만들어 보세요',
    workflowCtaButton: '무료로 시작하기',
    modelsTitle: 'Plot Party Studio에서 쓸 수 있는 주요 AI 영상·이미지 모델',
    newsTagline: '주간 숏드라마 시장 브리프',
    newsIndexTitle: 'AI 숏드라마 뉴스, 마이크로드라마 트렌드와 크리에이터 플랫폼 동향',
    newsIndexDeck: '세로형 드라마, AI 스토리텔링, 크리에이터 플랫폼, 숏폼 엔터테인먼트를 움직이는 비즈니스 변화를 매주 정리합니다.',
    latestIssues: '최신 호',
    issuesCount: (count) => `${count}개 호`,
    aboutFeed: '이 뉴스 소개',
    aboutFeedText: 'AI 영상, 숏드라마, 세로형 시리즈, 크리에이터 플랫폼 전략에 관한 주간 리포트와 분석.',
    browseByTopic: '주제별 보기(영어)',
    dispatch: 'Plot Party Dispatch',
    scrollTitle: '30초 요약',
    signalsCount: (count) => `${count}개 시그널`,
    bigDrop: '이번 주 주요 뉴스',
    allNews: 'Plot Party News 전체',
    whyItMatters: '왜 중요한가:',
    source: '출처',
    relatedGuides: '관련 가이드 및 도구',
    previousIssue: '← 이전 호',
    nextIssue: '다음 호 →',
    sources: '출처',
    topics: '주제(영어)',
    readFullIssue: '전체 읽기'
  },
  es: {
    skipToArticle: 'Ir al artículo',
    onThisPage: 'En esta página',
    studioTitle: 'Convierte tu próxima idea en una historia',
    studioText: 'Planifica personajes, crea storyboards y produce tu próximo episodio con un agente de IA.',
    openStudio: 'Abrir Studio →',
    exploreCanvas: 'Explorar el Canvas →',
    blog: 'Blog',
    minRead: (minutes) => `${minutes} min de lectura`,
    continueReading: 'Sigue leyendo',
    exploreMore: 'Explora más',
    relatedArticles: 'Artículos relacionados',
    ctaTitle: 'Empieza a crear con Plot Party',
    ctaText: 'Convierte tus ideas en microdramas generados con IA. No necesitas experiencia en cine.',
    getStarted: 'Empieza gratis',
    subscribe: 'Suscríbete a las novedades',
    blogIndexText: 'Guías, tutoriales y análisis sobre narrativa con IA, creación de microdramas y el futuro del contenido creativo.',
    latest: 'Lo más reciente',
    listCtaTitle: '¿Listo para crear tu propia historia?',
    listCtaText: 'Únete a los creadores que usan IA para dirigir microdramas, construir mundos y contar historias.',
    startCreating: 'Empieza a crear',
    pricing: 'Precios',
    contactSales: 'Contactar con ventas',
    languages: 'Leer en',
    coreLinksTitle: 'Flujos de trabajo clave de Plot Party Studio',
    coreLinks: coreLinks([
      ['Plot Party AI Microdrama Studio', 'Produce series 9:16 de 20 a 60 episodios, de borradores 480p a másteres 4K, con el reparto fijado'],
      ['¿Qué es un microdrama? (Guía 2026)', 'Formatos, estructura de episodios, plataformas y economía de los dramas verticales'],
      ['Plot Party AI Video Canvas', 'Combina 13 modelos de video de vanguardia en un solo lienzo de nodos'],
      ['Generador de storyboards IA de 9 viñetas', 'Convierte guiones en storyboards coherentes de 9 viñetas antes de renderizar video'],
      ['Licencia microdramas verticales terminados', 'Explora series 9:16 terminadas para plataformas, canales y marcas']
    ]),
    bannerEyebrow: 'Plot Party Studio & Canvas',
    bannerTitle: 'Crea videos con IA de varias tomas y series 9:16 en Plot Party',
    bannerText: 'Pasa del guion a microdramas de 60 episodios en Drama Studio, o conecta 13 modelos de imagen y video (Seedance 2.5 4K, Kling 4.0, Veo 3.1, Midjourney) en un AI Canvas infinito.',
    bannerStudio: 'Abrir Drama Studio',
    bannerCanvas: 'Abrir Canvas gratis',
    bannerExplore: 'Explorar AI Video Canvas ->',
    workflowCtaText: 'Convierte este flujo de trabajo en un drama corto 9:16 con 13 modelos',
    workflowCtaButton: 'Empieza gratis',
    modelsTitle: 'Los principales modelos de video e imagen con IA en Plot Party Studio',
    newsTagline: 'Resumen semanal del mercado de microdramas',
    newsIndexTitle: 'Noticias de microdramas con IA, tendencias y señales de las plataformas de creadores',
    newsIndexDeck: 'Un resumen semanal sobre drama vertical, narrativa con IA, plataformas de creadores y los cambios de negocio que transforman el entretenimiento de formato corto.',
    latestIssues: 'Últimos números',
    issuesCount: (count) => `${count} números`,
    aboutFeed: 'Sobre estas noticias',
    aboutFeedText: 'Informes y análisis semanales sobre video con IA, microdramas, series verticales y estrategia de plataformas de creadores.',
    browseByTopic: 'Temas (en inglés)',
    dispatch: 'Plot Party Dispatch',
    scrollTitle: 'La semana en 30 segundos',
    signalsCount: (count) => `${count} señales`,
    bigDrop: 'Lo más importante',
    allNews: 'Todas las noticias de Plot Party',
    whyItMatters: 'Por qué importa:',
    source: 'Fuente',
    relatedGuides: 'Guías y herramientas relacionadas',
    previousIssue: '← Número anterior',
    nextIssue: 'Número siguiente →',
    sources: 'Fuentes',
    topics: 'Temas (en inglés)',
    readFullIssue: 'Leer el número completo'
  }
}
