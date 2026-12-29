// Single source of truth for Plot Party News (/page/news). Every issue page,
// the index, topic archives, the News sitemap and the News RSS feed are built
// from this file (see .vitepress/config.mts and news/[slug].paths.ts).
//
// Publishing an issue = add one entry at the TOP of `newsIssues` (newest first)
// and drop its banner under public/images/news/. Nothing else to edit.
//
// - slug: URL path, /page/news/<slug>. Keyword-rich for new issues
//   (e.g. us-short-drama-revenue-20b-microdrama-market-2026-w48). Never change a
//   published slug unless a 301 is added to server.cjs.
// - title: issue headline, used for <title>, <h1> and the JSON-LD headline.
// - showHeadline: display the H1 even when the banner repeats it.
// - editorialTitle: magazine-style name, used as the RSS/newsletter subject and
//   shown as the kicker above the H1 when it differs from `title`.
//   emailSubject optionally overrides it for the RSS item title only.
// - description: meta description (140–160 chars).
// - tags: keys of `newsTopics`; each gets a /page/news/topic/<tag> archive.
// - relatedLinks: internal /blog/* posts or product pages. Defaults apply when empty.
// - productionKit: the "Production Kit of the Week" card above Sources. Leave it
//   out: the backend writes a kit for each new issue within minutes of the deploy
//   (openstory_backend app_v2/utils/production_kit.py) and the page loads it in the
//   browser; until then, and for old issues, it shows the default kit.
//   Set it to write the card by hand (templateSlug must exist in the backend's
//   studio_templates), or to `false` for no card at all.
//   The newsletter email (admin → Blog Subscriptions) gets the same CTA.

export interface NewsSource {
  source: string
  sourceTitle: string
  href: string
}

export interface NewsStory extends NewsSource {
  date: string
  title: string
  body: string
  context?: string
  why: string
  additionalSources?: NewsSource[]
}

export interface NewsLink {
  title: string
  url: string
}

export interface NewsProductionKit {
  badge: string
  title: string
  description: string
  bullets: string[]
  ctaText: string
  templateSlug: string
}

export interface NewsIssue {
  slug: string
  title: string
  showHeadline?: boolean
  editorialTitle: string
  emailSubject?: string
  description: string
  /** ISO 8601 with timezone. */
  datePublished: string
  dateModified?: string
  week: string
  banner: string
  bannerAlt: string
  /** Intro paragraph under the banner; also the RSS <description>. */
  deck: string
  /** Index card copy. */
  summary: string
  signals: string[]
  quickReads: string[]
  stories: NewsStory[]
  sources: string
  tags: string[]
  relatedLinks?: NewsLink[]
  productionKit?: NewsProductionKit | false
}

export interface NewsTopic {
  name: string
  description: string
}

export const NEWS_URL = 'https://plotparty.ai/page/news'
export const NEWS_RSS_URL = `${NEWS_URL}/rss.xml`
export const NEWS_TITLE = 'Plot Party News | AI Short Drama & Microdrama Weekly Brief'
export const NEWS_DESCRIPTION = 'Weekly AI short drama news, microdrama trends, vertical series analysis, and creator platform signals from Plot Party.'
export const NEWS_AUTHOR = 'Plot Party Editorial'

export const newsTopics: Record<string, NewsTopic> = {
  reelshort: { name: 'ReelShort', description: 'ReelShort news from Plot Party’s weekly microdrama brief: revenue, originals, distribution deals and how the category leader is changing vertical drama.' },
  dramabox: { name: 'DramaBox', description: 'DramaBox news: originals, brand partnerships, audience growth and ad spend from Plot Party’s weekly microdrama market brief.' },
  tiktok: { name: 'TikTok & PineDrama', description: 'TikTok and PineDrama microdrama news: originals, creator series and how ByteDance is moving into serialized vertical storytelling.' },
  youtube: { name: 'YouTube', description: 'YouTube vertical drama news: serials, creator studios, TV distribution and short-form storytelling from Plot Party’s weekly brief.' },
  netflix: { name: 'Netflix', description: 'Netflix news through a microdrama lens: vertical experiments, creator deals and competition for attention with short-form apps.' },
  nbcuniversal: { name: 'NBCUniversal & Peacock', description: 'NBCUniversal and Peacock vertical video news: investments, studios and scripted microdramas tracked by Plot Party News.' },
  fox: { name: 'FOX & Tubi', description: 'FOX Entertainment and Tubi vertical drama news, including the FOX–Holywater alliance and its microdrama release slate.' },
  holywater: { name: 'Holywater & My Drama', description: 'Holywater and My Drama news: funding, studio alliances and vertical series slates from Plot Party’s weekly microdrama brief.' },
  meta: { name: 'Meta, Instagram & Facebook', description: 'Meta microdrama news: Instagram and Facebook distribution, brand-funded series and creator tools for vertical storytelling.' },
  mansa: { name: 'MANSA', description: 'MANSA news: the Black-owned streaming platform’s microdramas, AI pilots and distribution deals for vertical series.' },
  'sag-aftra': { name: 'SAG-AFTRA & Labor', description: 'SAG-AFTRA, WGA and labor news for vertical drama: the Verticals Agreement, union productions and AI guardrails for performers and writers.' },
  'market-data': { name: 'Microdrama Market Data', description: 'Microdrama market data: Sensor Tower, Media Partners Asia and other research on revenue, downloads, ad spend and audience size.' }
}

/** Shown on issues without their own relatedLinks. */
export const defaultNewsRelatedLinks: NewsLink[] = [
  { title: 'Microdrama Industry Report 2026: Market Size, ReelShort & Trends', url: '/blog/microdrama-industry-report-2026-market-size-trends' },
  { title: 'How Microdramas Make Money: Coin IAP, Ads & Creator ROI', url: '/blog/how-microdramas-make-money-ads-vs-in-app-purchases' },
  { title: 'How to Pitch an AI Microdrama to ReelShort, DramaBox, and ShortMax', url: '/blog/how-to-pitch-ai-microdrama-reelshort-dramabox-shortmax' },
  { title: 'How to Create an AI Microdrama: Step-by-Step Producer Guide', url: '/blog/how-to-create-ai-microdrama-complete-guide' },
  { title: 'Plot Party Studio — make your own vertical drama with AI', url: 'https://plotparty.ai/home' }
]

export const newsIssues: NewsIssue[] = [
  {
    "slug": "the-stockroom-microdrama-weekly-2026-w52",
    productionKit: {
      badge: 'Production Kit of the Week',
      title: '60s Branded Vertical Microdrama Storyboard Template',
      description: 'Turn a brand pitch into a playable 9:16 vertical pilot in Plot Party Studio.',
      bullets: [
        '60-second 9:16 beat sheet (3s hook -> reveal -> cliffhanger)',
        '2 consistent Character Casting prompts + 6 storyboard shot prompts',
        'Swap placeholders and generate directly in Drama Studio'
      ],
      ctaText: 'Open Template in Studio ->',
      templateSlug: 'branded-60s-microdrama'
    },
    "title": "The Stockroom",
    "showHeadline": true,
    "editorialTitle": "The Stockroom",
    "description": "Grande closes a $200M short-drama acquisition without cash, Datasea outlines a potential content pool, and Inkitt’s CEO talks IPO ambitions.",
    "datePublished": "2026-12-29T04:25:00+08:00",
    "week": "Week of December 21–27, 2026",
    "banner": "/blog/images/news/the-stockroom-banner-2026-w52.webp",
    "bannerAlt": "The Stockroom — Plot Party Weekly, Dec 21–27, 2026. A person stands beside towering rows of illuminated shelves.",
    "deck": "This week the industry paid in paper and promises: a $200 million studio acquisition closed without cash, Datasea outlined a potential pool of more than 3,000 videos it hasn’t secured rights to, and Inkitt’s founder said the name out loud: Disney.",
    "summary": "A $200M acquisition paid in shares and notes, Datasea’s potential content pool, Inkitt’s IPO ambitions, and an NPR segment on microdramas.",
    "signals": [
      "A $200 million acquisition of an AI short-drama studio closed with no cash changing hands — all shares and convertible notes.",
      "Datasea started applying for YouTube, TikTok, Facebook and X accounts. Its partner identified more than 3,000 videos and microdramas, but Datasea has not secured distribution rights.",
      "Inkitt’s CEO told Semafor the roughly $400M startup fields regular buyout offers and wants to go public.",
      "NPR’s 1A gave microdrama a general-audience hearing on Dec 23.",
      "The week’s value moved as equity and catalog while cash mostly stayed in the drawer."
    ],
    "quickReads": [],
    "stories": [
      {
        "date": "Dec 21, 2026",
        "title": "Grande Group Closes $200M Qidian Media Culture Acquisition With Shares and Convertible Notes",
        "body": "On December 21, Hong Kong–based Grande Group told the SEC it had completed its acquisition of Qidian Media Culture, taking full ownership of the company. Qidian produces, licenses and distributes AI-generated short-drama content for overseas markets, runs a content-creation and trading platform, and commercializes licensed children’s picture-book IP.",
        "why": "The deal values the whole company, including its content library and production pipeline. The sellers received shares and convertible notes rather than cash.",
        "source": "SEC / EDGAR",
        "sourceTitle": "Grande Group Ltd — Form 6-K, Completion of Acquisition of Qidian Media Culture",
        "href": "https://www.sec.gov/Archives/edgar/data/2027722/000121390026131338/0001213900-26-131338-index.htm",
        "context": "The US$200 million consideration was settled entirely in paper: US$100 million in Class A ordinary shares (about 90.9 million shares at a US$1.10 reference price) and US$100 million in two interest-free convertible notes, one to each selling shareholder. No cash and no deposit changed hands."
      },
      {
        "date": "Dec 24, 2026",
        "title": "Datasea Applies for US Social Accounts and Identifies a Potential Pool of 3,000-Plus Videos",
        "body": "Datasea (Nasdaq: DTSS) said its wholly owned US subsidiary, Datasea Acoustics, has started applying for accounts on YouTube, Facebook, TikTok and X to distribute AI video and microdrama content in the United States. Its US partner, Deepwater Asian Investment Consulting, has identified content tied to more than 240 creators and more than 3,000 completed digital videos and microdramas for phased evaluation and possible distribution.",
        "why": "The move treats distribution access and a ready-made content pool as the opening position, and the stack of caveats shows how much of the AI-microdrama land grab still rests on optionality, with the licenses yet to be signed.",
        "source": "PR Newswire",
        "sourceTitle": "Datasea Accelerates U.S. AI Microdrama Commercialization as Potential Content Pool Expands to Over 240 Creators and More Than 3,000 Videos",
        "href": "https://www.prnewswire.com/news-releases/datasea-accelerates-us-ai-microdrama-commercialization-as-potential-content-pool-expands-to-over-240-creators-and-more-than-3-000-videos-302974833.html",
        "context": "Datasea noted the figures have not been independently verified by the company, that identifying the content does not grant ownership or distribution rights, and that it has made no minimum purchase or spending commitments."
      },
      {
        "date": "Dec 23, 2026",
        "title": "Inkitt CEO Tells Semafor the ~$400M Startup Fields Buyout Offers and Wants to Go Public",
        "body": "In a Semafor interview, Inkitt founder and CEO Ali Albazaz said the company — valued at roughly $400 million and now running the action-focused microdrama app Ironblood — is regularly approached by would-be investors and buyers, and that he would like to take it public one day. Albazaz pointed to the format’s leaders as candidates to build the next Disney.",
        "why": "A founder naming Disney and the public markets out loud marks a shift in US microdrama ambition, from proving the format works to building a durable, standalone company around it.",
        "source": "Semafor",
        "sourceTitle": "Microdramas pursue their Disney moment",
        "href": "https://www.semafor.com/article/12/23/2026/microdramas-pursue-their-disney-moment",
        "context": "The piece is a founder profile and reports no new transaction, funding round or filing."
      },
      {
        "date": "Dec 23, 2026",
        "title": "NPR’s 1A Airs a Feature on the Rise of Microdramas",
        "body": "Public-radio program 1A ran a segment on the rise of microdramas and what the format says about the entertainment industry, giving the vertical-video business a general-audience hearing on NPR.",
        "why": "A slot on a mainstream public-radio show puts microdrama in front of an audience well beyond the trade press, a marker of how far the format has carried into the cultural mainstream.",
        "source": "NPR",
        "sourceTitle": "What The Rise Of Microdramas Tells Us About The Entertainment Industry (1A)",
        "href": "https://www.npr.org/2026/12/23/nx-s1-6088022/what-the-rise-of-microdramas-tells-us-about-the-entertainment-industry"
      }
    ],
    "sources": "SEC / EDGAR · PR Newswire · Semafor · NPR",
    "tags": [
      "market-data"
    ]
  },
  {
    "slug": "fencing-the-frontier-microdrama-weekly-2026-w50",
    "title": "Fencing the Frontier",
    "showHeadline": true,
    "editorialTitle": "Fencing the Frontier",
    "description": "Microdrama revenue is projected to reach $20B as ReelShort hits an App Store snag, Los Angeles backs local shoots, and BuzzFeed teams up with GammaTime.",
    "datePublished": "2026-12-15T02:48:00+08:00",
    "week": "Week of December 7–13, 2026",
    "banner": "/blog/images/news/fencing-the-frontier-banner-2026-w50.webp",
    "bannerAlt": "Fencing the Frontier — Plot Party Weekly, Dec 7–13, 2026. A lone figure stands between fences in a field under a break in the clouds.",
    "deck": "The microdrama market is still growing, but this week’s news showed how much depends on who controls access. ReelShort temporarily lost its iOS storefront, Los Angeles backed a pilot to keep vertical shoots local, and BuzzFeed chose GammaTime as the home for a slate of original series.",
    "summary": "A $20 billion global forecast, a temporary App Store setback for ReelShort, and new backing for vertical series from Los Angeles and BuzzFeed.",
    "signals": [
      "Media Partners Asia projects $20 billion in global microdrama revenue for 2026, while its US estimate fell 2% to $1.71 billion.",
      "A talent manager estimates live-action output fell about 80% over the past year. Owl & Co separately found that about two-thirds of Q3 releases from leading apps outside China were AI-generated.",
      "ReelShort was temporarily unavailable on Apple’s App Store, with no public explanation at the time.",
      "Los Angeles approved $750,000 to develop and launch a grant pilot for local vertical productions.",
      "BuzzFeed Studios will launch a dedicated hub for its brands and original series on GammaTime."
    ],
    "quickReads": [],
    "stories": [
      {
        "date": "Dec 9, 2026",
        "title": "Global microdrama revenue is projected to hit $20B as live-action output falls",
        "body": "Media Partners Asia’s The Micro-Drama Economy 2026 projects global microdrama revenue rising 24% to $20 billion in 2026, with dedicated apps outside China generating about $4.87 billion. The US remains the largest market outside China at $1.71 billion, down 2% year over year.",
        "context": "TheWrap reported that talent manager Jordan Holtzer estimates live-action output fell about 80% over the past year. Separately, Owl & Co found that live-action releases from ReelShort, DramaBox and DramaWave fell nearly 70% between July and November, and that roughly 67% of Q3 releases from leading apps outside China were AI-generated. The figures cover different groups and periods.",
        "why": "Revenue can grow even as live-action releases fall. The shift toward AI changes how platforms budget for new titles and how often they can release them.",
        "source": "TheWrap",
        "sourceTitle": "The Microdrama Gold Rush Is Already Over",
        "href": "https://www.thewrap.com/media-platforms/tv/microdrama-bubble-burst-live-action-productions-decline/",
        "additionalSources": [
          {
            "source": "Deadline",
            "sourceTitle": "Media Partners Asia’s 2026 microdrama revenue forecast",
            "href": "https://deadline.com/2026/11/microdrama-revenues-boom-profits-outside-china-weak-report-1237233205/"
          }
        ]
      },
      {
        "date": "Dec 11, 2026",
        "title": "ReelShort temporarily disappears from Apple’s App Store",
        "body": "TheWrap reported on Dec 11 that ReelShort was temporarily unavailable on Apple’s App Store. No public reason was given at the time. ReelShort said it was submitting an update for review. The app remained on Google Play and on devices where it had already been downloaded.",
        "why": "An interruption at a single storefront can cut off a major source of new viewers, even when existing viewers can still watch.",
        "source": "TheWrap",
        "sourceTitle": "ReelShort Removed From Apple App Store, Reason Still Unclear",
        "href": "https://www.thewrap.com/industry-news/tech/reelshort-removed-apple-app-store/"
      },
      {
        "date": "Dec 8, 2026",
        "title": "L.A. City Council approves $750K to launch a microdrama grant pilot",
        "body": "The Los Angeles City Council unanimously approved $750,000 to develop and launch a grant pilot for vertical microdramas filmed locally. Councilmember Bob Blumenfield introduced the motion as a way to keep crews working in Los Angeles; productions at these budgets typically fall below California’s film and TV tax credit threshold. The vote funded the pilot, not individual productions.",
        "why": "When a city treats micro-dramas as an industry worth subsidizing to keep, the format has crossed from novelty into local economic policy.",
        "source": "Los Angeles Times",
        "sourceTitle": "L.A. City Council wants to fund your next microdrama project",
        "href": "https://www.latimes.com/california/story/2026-12-08/la-city-council-wants-to-fund-your-next-microdrama-project",
        "additionalSources": [
          {
            "source": "FOX 11 Los Angeles",
            "sourceTitle": "Could smartphone 'micro-dramas' save Hollywood? LA backs vertical series with $750K grant",
            "href": "https://www.foxla.com/news/micro-drama-vertical-series-hollywood-grant-program"
          }
        ]
      },
      {
        "date": "Dec 8, 2026",
        "title": "BuzzFeed Studios Signs Multi-Project Vertical Deal With GammaTime",
        "body": "BuzzFeed Studios and GammaTime announced a multi-project deal to develop original vertical series. BuzzFeed plans a dedicated hub on GammaTime, with projects drawing on brands including Tasty, BuzzFeed Celeb, Cocoa Butter and PlotTwist. The partners jointly wrote and produced the first title, Woke Up as the Quarterback’s Wife.",
        "why": "A dedicated hub gives BuzzFeed a place to bring multiple brands into vertical series without building a standalone streaming app.",
        "source": "BuzzFeed Studios",
        "sourceTitle": "BuzzFeed Studios Taps Premium Vertical Platform GammaTime For Multi-Project Original Series Partnership",
        "href": "https://www.buzzfeed.com/buzzfeedpress/buzzfeed-studios-partners-with-gammatime-multi-project"
      },
      {
        "date": "Dec 8, 2026",
        "title": "Cody Christian to Lead ReelShort Microdrama 'Only Love Can Hurt Like This'",
        "body": "Deadline reported that Cody Christian (Teen Wolf, All American) stars opposite Julia Goldani Telles in Only Love Can Hurt Like This, ReelShort’s adaptation of the Paige Toon novel. The series was scheduled to debut Dec 20.",
        "why": "Casting an actor known for Teen Wolf and All American shows how vertical producers are drawing on established television talent.",
        "source": "Deadline",
        "sourceTitle": "Cody Christian To Lead ReelShort Microdrama 'Only Love Can Hurt Like This'",
        "href": "https://deadline.com/2026/12/cody-christian-reelshort-only-love-can-hurt-like-this-1237242427/"
      }
    ],
    "sources": "TheWrap · Deadline · Los Angeles Times · FOX 11 Los Angeles · BuzzFeed Studios",
    "tags": [
      "reelshort",
      "market-data"
    ]
  },
  {
    slug: "bbc-vertical-drama-overseas-microdrama-market-2026-w49",
    title: "The Library Earns Its Keep",
    showHeadline: true,
    editorialTitle: "The Library Earns Its Keep",
    description: "BBC Studios plans vertical cuts of EastEnders and Silent Witness, Shortee launches, and DataEye estimates a nearly $10 billion overseas microdrama market.",
    datePublished: "2026-12-08T01:19:00+08:00",
    week: "Week of November 30 – December 6, 2026",
    banner: "/blog/images/news/the-library-earns-its-keep-banner-2026-w49.webp",
    bannerAlt: "The Library Earns Its Keep — Plot Party Weekly, Nov 30–Dec 6, 2026. A silhouetted figure stands in a warehouse aisle lined with shelves, lit from behind by warm sunlight.",
    deck: "DataEye estimates the overseas microdrama market at nearly $10 billion, with AI-made dramas accounting for most of it. Yet some of the week’s biggest moves hinged on what companies already had: TV archives, established drama talent, or a way to bring viewers back.",
    summary: "BBC Studios looks to its TV archives, public broadcasters commission a vertical thriller, and Shortee courts viewers with free episodes and arcade games.",
    signals: [
      "BBC Studios and RoseBerry will recut EastEnders and Silent Witness into vertical series from footage they already shot, using AI to reframe it for mobile.",
      "ZDF, the BBC and BBC Studios put a BAFTA-winning director on a 31-part scripted microdrama thriller, Chef’s Kiss.",
      "Shortee launched in the US as a free, ad-and-games microdrama app that lets filmmakers keep their IP and earn up to 70% of attributable net revenue, according to the company.",
      "China’s NRTA told platforms to throttle formula genres, limit their presence on trending lists, and stop algorithms from favoring them.",
      "DataEye estimates the 2026 overseas microdrama market at nearly $10 billion, with AI-made dramas accounting for about 70% of the total. DramaBox says margins haven’t improved."
    ],
    quickReads: [],
    stories: [
      {
        date: "Dec 4, 2026",
        title: "BBC Studios and RoseBerry will recut EastEnders and Silent Witness into vertical drama",
        body: "BBC Studios’ digital-first label Pocket Screen Studios is partnering with vertical studio RoseBerry Media to turn existing EastEnders and Silent Witness storylines into smartphone-native series. The work reuses footage the shows already shot; RoseBerry’s in-house tool, RedSnapper, helps editors surface relevant scenes and reframe them for a vertical screen. The series debut in 2027 on epis, RoseBerry’s vertical streaming service, with wider distribution to follow. No episode counts or financial terms were disclosed.",
        why: "Broadcasters can turn existing storylines into new vertical series without filming them from scratch.",
        source: "The Hollywood Reporter",
        sourceTitle: "‘EastEnders,’ ‘Silent Witness’ Stories to Get Vertical Drama Treatment From BBC Studios, RoseBerry",
        href: "https://www.hollywoodreporter.com/tv/tv-news/eastenders-silent-witness-stories-vertical-drama-versions-1236768552/"
      },
      {
        date: "Nov 30, 2026",
        title: "ZDF, the BBC and BBC Studios back a prestige microdrama thriller",
        body: "Chef’s Kiss, a thriller of 31 episodes running about two minutes each, pairs public broadcasters with scripted-TV craft: BAFTA-winning director Ruth Pickett, writer Judith King, and producer Witchery Pictures working with BBC Studios. It follows two private chefs at a country-house dinner that turns into a murder mystery. The series lands in 2027 on ZDF’s platform in Germany and BBC iPlayer in the UK, with BBC Studios handling global sales.",
        why: "Public broadcasters are treating vertical as a home for original, commissioned storytelling with name directors — a premium lane that sits apart from the volume apps.",
        source: "Señalnews",
        sourceTitle: "ZDF, BBC, and BBC Studios Joined Forces on a Microdrama Thriller",
        href: "https://senalnews.com/en/content/zdf-bbc-and-bbc-studios-joined-forces-on-a-microdrama-thriller"
      },
      {
        date: "Dec 3, 2026",
        title: "A former DramaBox executive launches Shortee — free, and built around games",
        body: "Nelson Moses Lassiter, previously at Netflix, Tubi and DramaBox, launched Shortee, a free, ad-supported microdrama app for iOS and Android, out of Los Angeles. It opened with about 40 series and more than 30 games; viewers unlock chapters by watching short ads or spending tokens earned in arcade games, with an ad-free subscription also on offer. Independent filmmakers keep ownership of their IP and, the company says, can earn up to 70% of attributable net revenue. Funding was not disclosed.",
        why: "The pitch competes on access and on talent — a no-paywall front door plus creator IP ownership — aimed squarely at the acquisition and retention problem the category keeps running into.",
        source: "C21Media",
        sourceTitle: "Ex-DramaBox exec launches free microdrama and gaming app Shortee",
        href: "https://c21media.net/news/ex-dramabox-exec-launches-free-microdrama-and-gaming-app-shortee"
      },
      {
        date: "Dec 1–3, 2026",
        title: "China’s regulator moves to limit repetitive microdramas",
        body: "The South China Morning Post reported that the National Radio and Television Administration told platforms to scale back the most repetitive genres — CEO romances, time-travel plots, underdog-comeback arcs — cap how many appear on trending lists, and stop recommendation and search systems from giving them preferential treatment, part of a wider move against vulgar content and engagement-maximizing design. One leading platform, Hongguo, said it removed more than 10,000 AI-generated and live-action titles in October alone.",
        why: "The rules could make it harder for repetitive, low-cost series to reach viewers through recommendations.",
        source: "South China Morning Post",
        sourceTitle: "China tells platforms to rein in vulgar and repetitive microdramas, algorithmic addiction",
        href: "https://www.scmp.com/economy/china-economy/article/3376556/china-tells-platforms-rein-vulgar-and-repetitive-microdramas-algorithmic-addiction"
      },
      {
        date: "Dec 5–6, 2026",
        title: "The overseas market nears $10 billion — mostly AI, margins still flat",
        body: "DataEye estimates the overseas microdrama market reached nearly $10 billion in 2026, up from about $4 billion a year earlier, with roughly $7 billion — about 70% — coming from AI-made short dramas. The scale hasn’t made the money easier: DramaBox’s business head, Wu Kelei, says margins haven’t improved, because AI has lowered the barrier to making content and pushed supply up by dozens of times year over year. DataEye pegs user-acquisition ad spend at 60% to 80% of revenue.",
        why: "More titles don’t guarantee better margins. DataEye’s ad-spend estimate underlines why finding and keeping viewers still matters.",
        source: "Yicai (第一财经)",
        sourceTitle: "海外短剧市场规模一年翻倍，但头部赚钱“更难了”？",
        href: "https://www.chinanews.com.cn/cj/2026/12-06/10743599.shtml"
      }
    ],
    sources: "The Hollywood Reporter · Señalnews · C21Media · South China Morning Post · Yicai (第一财经).",
    tags: [
      "dramabox",
      "market-data"
    ],
    productionKit: {
      badge: "Production Kit of the Week",
      title: "Library Recut: 60s Vertical Spin-off Pilot Template",
      description: "Do what BBC Studios is doing with EastEnders: take a storyline you already own and turn it into a 9:16 vertical pilot in Plot Party Studio.",
      bullets: [
        "60-second 9:16 beat sheet (3s hook -> one-look recap -> reveal -> cliffhanger)",
        "2 consistent Character Casting prompts + 6 storyboard shot prompts",
        "Swap in your own series or storyline, then generate directly in Drama Studio"
      ],
      ctaText: "Open Library Recut Template in Studio ->",
      templateSlug: "library-recut-vertical-pilot"
    }
  },
  {
    slug: 'the-receipts-came-in',
    title: 'The Receipts Came In',
    editorialTitle: 'The Receipts Came In',
    description: 'U.S. short-drama app audiences rise as in-app revenue falls, Media Partners Asia sizes a $20B global market, and Hollywood and Toyota test vertical video.',
    datePublished: '2026-12-01T00:00:00+08:00',
    week: 'Week of November 23 - November 29, 2026',
    banner: '/blog/images/news/the-receipts-came-in-banner-2026-w48.webp',
    bannerAlt: 'The Receipts Came In — Plot Party Weekly, November 23–29, 2026. Two people examine long receipts as papers float around them.',
    deck: 'Two research firms opened the books on vertical drama this week. In the U.S., eight short-drama apps drew more viewers and spent more on ads, even as their in-app revenue fell. Hollywood is moving in anyway.',
    summary: 'U.S. short-drama apps are attracting more viewers but earning less in-app. Hollywood is moving in anyway, and Toyota is testing another way to pay for a series.',
    signals: [
      'Sensor Tower finds U.S. monthly users up 93% across eight apps, even as in-app revenue fell year over year in all three quarters.',
      'Media Partners Asia projects a $20 billion global market; outside China, marketing takes 56 cents of every revenue dollar.',
      'CNBC reports that Hollywood is moving into vertical video even as major apps work toward durable profits.',
      'Toyota’s DramaBox wedding series offers a test of what brand-funded originals can add to the business.'
    ],
    quickReads: [
      'Sensor Tower: U.S. monthly active users rose 93% year over year through Q3 across eight apps. Net in-app revenue fell year over year in all three quarters.',
      'Media Partners Asia: The global market is on track for $20 billion in 2026. Outside China, 56 cents of every revenue dollar goes to marketing.',
      'CNBC: Fox, NBCUniversal and other Hollywood players are betting on vertical video despite thin margins.',
      'Toyota’s DramaBox wedding series shows what it looks like when a brand commissions the story instead of buying the pre-roll.'
    ],
    stories: [
      {
        date: 'NOVEMBER 23, 2026',
        title: 'Sensor Tower: U.S. audiences grow as in-app revenue falls',
        body: 'Across eight U.S. short-drama apps, including ReelShort, DramaBox, NetShort and ByteDance’s PineDrama, monthly active users rose 93% year over year through Q3, according to Sensor Tower data reported by Net Influencer. Daily time spent reached 20 minutes in Q3. Paid channels accounted for 68% of downloads, and U.S. ad spend rose 42% from Q1 to Q2, then another 61% from Q2 to Q3. DramaBox and ReelShort accounted for 39% and 30% of the group’s ad spend, respectively.',
        context: 'Net in-app revenue fell 7%, 33% and 28% year over year across the first three quarters. ReelShort’s net in-app revenue fell 48% in Q3, and churn averaged nearly 60% across the group. Those figures don’t capture purchases outside the app stores.',
        why: 'It’s hard to know how much growth would hold if apps pulled back on advertising. Paid channels bring in most new downloads, while high churn makes it hard to build a returning audience.',
        source: 'Net Influencer (Sensor Tower)',
        sourceTitle: 'Short Drama Apps Grow US Users 93% on Ad Spend as In-App Revenue Falls, Sensor Tower Finds',
        href: 'https://www.netinfluencer.com/short-drama-apps-grow-us-users-93-on-ad-spend-as-in-app-revenue-falls-sensor-tower-finds/'
      },
      {
        date: 'NOVEMBER 26, 2026',
        title: 'Media Partners Asia sees a $20 billion market, but thin margins outside China',
        body: 'Media Partners Asia projects global microdrama revenue of $20 billion in 2026, up 24%, and $32 billion by 2031. China accounts for about $15.2 billion, or 76% of the total, and ByteDance’s Hongguo and Douyin account for 56% of revenue in China.',
        context: 'Outside China, marketing takes 56 cents of every revenue dollar, with another 18 cents going to app stores and payment processors. ReelShort, DramaBox–GoodShort, Kunlun and NetShort together account for 65% of revenue outside China. India’s revenue more than tripled to $322 million. ReelShort, meanwhile, went from a $12 million loss in 2025 to about $8 million in profit in Q1 2026.',
        why: 'Market growth alone won’t ease the pressure. For platforms outside China, keeping viewers and getting them to pay directly could matter as much as signing up more of them.',
        source: 'Media Partners Asia',
        sourceTitle: 'The Micro-Drama Economy 2026: Findings and forecasts',
        href: 'https://avia.org/micro-drama-revenue-reaches-us20-0-billion-in-2026-profit-margins-outside-china-remain-thin-media-partners-asia-report-finds/'
      },
      {
        date: 'NOVEMBER 26, 2026',
        title: 'CNBC: Hollywood keeps moving in, margins and all',
        body: 'CNBC’s feature follows Hollywood’s moves into vertical video, from Fox’s equity stake in Holywater and commitment to at least 200 vertical titles to experiments by established streaming services, including NBCUniversal’s Peacock. CNBC cited a $1.5 billion estimate for the 2026 U.S. market; Media Partners Asia’s public November release puts it at $1.71 billion.',
        context: 'CNBC reported that ReelShort posted $785 million in revenue in 2025 but still lost $12 million. The company spent about 55% of revenue on marketing.',
        why: 'The big studios are securing a foothold before the business has proved it can turn audience growth into steady profit. An existing audience gives them a different starting point from apps that have to pay for most downloads.',
        source: 'CNBC',
        sourceTitle: 'Microdrama apps chase profits as Hollywood moves into short-form, vertical video',
        href: 'https://www.cnbc.com/2026/11/26/micro-drama-apps-hollywood-vertical-video.html'
      },
      {
        date: 'NOVEMBER 23, 2026',
        title: 'Toyota buys a storyline in a DramaBox wedding series',
        body: 'As we covered in The Long Table, Toyota commissioned 3 Days Till I Do, a DramaBox original set during an Asian Indian wedding. The series premiered November 19, and this week’s coverage looked at how Toyota and its agency, Intertrend Communications, worked with DramaBox to write the cars into the story rather than buying a conventional ad slot.',
        why: 'A brand can pay for the story without asking viewers to spend more in the app. The deal terms weren’t disclosed, so it’s a test of a different revenue model, not proof that sponsorship can close the gap.',
        source: 'DramaBox via GlobeNewswire',
        sourceTitle: 'Toyota partners with DramaBox to launch 3 Days Till I Do',
        href: 'https://www.globenewswire.com/news-release/2026/11/20/3407712/0/en/toyota-partners-with-dramabox-to-launch-3-days-till-i-do-an-original-microdrama-celebrating-asian-indian-culture.html',
        additionalSources: [
          {
            source: 'Net Influencer',
            sourceTitle: 'Toyota commissions a microdrama from DramaBox',
            href: 'https://www.netinfluencer.com/toyota-commissions-microdrama-from-dramabox-to-reach-asian-indian-audiences/'
          }
        ]
      }
    ],
    sources: 'Net Influencer (Sensor Tower) · Media Partners Asia · CNBC · DramaBox via GlobeNewswire',
    tags: ['reelshort', 'dramabox', 'tiktok', 'nbcuniversal', 'fox', 'holywater', 'market-data'],
    productionKit: {
      badge: 'Production Kit of the Week',
      title: '60s Branded Vertical Microdrama Storyboard Template',
      description: 'Turn a brand sponsorship pitch (like Toyota x DramaBox) into a playable 9:16 vertical pilot in Plot Party Studio.',
      bullets: [
        '60-second 9:16 beat sheet (3s hook -> organic product beat -> cliffhanger)',
        '2 consistent Character Casting prompts + 6 storyboard shot prompts',
        'Ready to edit and generate directly in Drama Studio'
      ],
      ctaText: 'Open 60s Branded Microdrama Template in Studio ->',
      templateSlug: 'branded-60s-microdrama'
    }
  },
  {
    slug: 'the-long-table',
    title: 'The Long Table',
    editorialTitle: 'The Long Table',
    description: 'WGA West organizes DramaWave, Will Packer launches June, TikTok backs a musical, FOX\'s vertical alliance sets a slate, and Toyota commissions a DramaBox original.',
    datePublished: '2026-11-24T00:00:00+08:00',
    week: 'Week of November 16 - November 22, 2026',
    banner: '/blog/images/news/the-long-table-banner-2026-w47.png',
    bannerAlt: 'The Long Table — Plot Party Weekly, November 16–22, 2026. A person pulls up a chair at a long wooden table beneath pendant lights.',
    deck: 'Vertical drama spent two years proving it was a real place to build. This week the serious parties pulled up chairs — a legacy producer, a broadcast alliance, a global platform, a writers’ union, and a car brand all took a seat inside seven days.',
    summary: 'A legacy producer, a broadcast alliance, TikTok, a writers’ union, and Toyota take their seats at vertical drama’s table.',
    signals: [
      'WGA West unionizes DramaWave, bringing pay, credit, and AI guardrails to the bargaining table.',
      'Will Packer launches June with NBCUniversal and HarbourView backing, targeting Black audiences.',
      'TikTok co-produces an 81-episode musical with Grammy and Broadway talent and union crews.',
      'The FOX–Dhar Mann–Holywater alliance unveils its first five-title release calendar.',
      'Toyota commissions a DramaBox original for Asian Indian audiences.'
    ],
    quickReads: [
      'WGA West unionizes DramaWave — microdrama writing gets a contract table, and AI-in-the-script gets a bargaining line.',
      'Will Packer opens June with NBCUniversal and HarbourView behind him — studio money enters vertical around a specific audience.',
      'TikTok co-produces an 81-episode musical with Grammy and Broadway names, union crew and all.',
      'The FOX–Dhar Mann–Holywater alliance moves from January announcement to a five-title release calendar.',
      'Toyota commissions a DramaBox original and writes its cars into the story — a brand funding vertical as its own channel.'
    ],
    stories: [
      {
        date: 'NOVEMBER 16, 2026',
        title: 'Microdrama writing reaches its first union bargaining table',
        body: 'On Monday, the Writers Guild of America West said writers at DramaWave — the fast-growing app owned by Skywork AI — had organized after a successful card check, and the company recognized the union. First-contract bargaining dates are not yet set. The writers’ stated priorities are pay and benefits, job security, a fair crediting system, and guardrails on how AI is used in the writing process.',
        context: 'SAG-AFTRA’s 2025 Verticals Agreement already set terms for performers in the format. This is the first time the people writing the scripts have a seat at the table.',
        why: 'The AI-guardrails demand puts the industry’s cheapest input — the script — at the center of its first labor fight, and every AI-forward production shop will be watching where that line lands.',
        source: 'TheWrap',
        sourceTitle: 'Writers Guild Unionizes First Microdrama Studio',
        href: 'https://www.thewrap.com/culture-lifestyle/culture/writers-guild-unionizes-first-microdrama-studio/'
      },
      {
        date: 'NOVEMBER 16, 2026',
        title: 'Will Packer opens a vertical studio with NBCUniversal money behind it',
        body: 'Producer Will Packer and his son Dom Packer launched June, a studio to develop, finance, produce, and acquire vertical scripted series, backed by NBCUniversal and HarbourView Equity Partners. Terms were not disclosed. The studio targets Black audiences, with its first slate built around Black women, and HarbourView is expected to lean on brand partnerships.',
        context: 'The thesis rests on a measurable gap: Pew’s 2026 data puts TikTok use among Black US adults at 51%, against 37% of all US adults.',
        why: 'A producer of Packer’s standing routing NBCUniversal money into vertical marks the format as something established studios now finance on purpose, built around a defined audience.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'Will Packer Launches Microdrama Studio June With NBCUniversal, HarbourView Backing',
        href: 'https://www.hollywoodreporter.com/business/business-news/will-packer-microdrama-studio-june-1236756577/'
      },
      {
        date: 'NOVEMBER 19, 2026',
        title: 'TikTok produces an 81-episode musical, union crew and all',
        body: 'TikTok and Ampersand are co-producing To Die For Love, an 81-episode original musical microseries with a score by Grammy-winning duo Barlow & Bear and a soundtrack from Atlantic Records. It stars Abigail Barlow and Derek Klena; executive producers include Agnes Chu and Dear Evan Hansen songwriters Benj Pasek and Justin Paul. Filmed in Los Angeles as a SAG-AFTRA and DGA production, the team built all 81 episodes in under five months.',
        context: 'Everything drops at once on December 21, exclusively on TikTok and PineDrama.',
        why: 'TikTok financing a union-crewed musical with Broadway and Grammy names moves the platform from distributing vertical to commissioning prestige-flavored originals, and raises the production ceiling for everyone selling into it.',
        source: 'Net Influencer',
        sourceTitle: 'TikTok & Ampersand Co-Produce Musical Micro-Series From Grammy-Winning Duo Barlow & Bear',
        href: 'https://www.netinfluencer.com/tiktok-ampersand-co-produce-musical-micro-series-from-grammy-winning-duo-barlow-bear/'
      },
      {
        date: 'NOVEMBER 18, 2026',
        title: 'The FOX–Dhar Mann–Holywater alliance starts shipping',
        body: 'The partnership first announced in January — a roughly 40-project alliance among FOX Entertainment, Dhar Mann Studios, and Holywater Tech — revealed its first five titles, all premiering on Holywater’s My Drama platform. They roll out from November 25 through December 22, spanning romance, action, suspense, and music: The Brothers Who Love Me, Rescue Mission, Married to the Wind, Rhythm of the Heart, and The Rockstar Who Wants Me.',
        why: 'Ten months from handshake to slate is the interval worth noting — the alliance is now a supply line with a release calendar, which is a harder thing for competitors to answer than a press release.',
        source: 'VideoAge International',
        sourceTitle: 'Dhar Mann, FOX, Holywater Unveil Vertical Series Slate',
        href: 'https://www.videoageinternational.net/2026/11/17/news/dhar-mann-fox-holywater-unveil-vertical-series-slate/'
      },
      {
        date: 'NOVEMBER 20, 2026 (PREMIERED NOVEMBER 19)',
        title: 'Toyota commissions a DramaBox original for Asian Indian audiences',
        body: 'Toyota, working with multicultural agency Intertrend Communications, commissioned 3 Days Till I Do, an original DramaBox vertical romance set around an Asian Indian wedding and built to reach Asian Indian audiences — a first for both companies. Toyota models (Crown, Grand Highlander, C-HR, Sienna, Land Cruiser) appear inside the story. Financial terms were not disclosed; DramaBox says it has passed 470 million downloads since 2023 across more than 175 countries and 16 languages.',
        why: 'A brand Toyota’s size commissioning an original treats vertical as a production channel for culturally specific marketing, and hands platforms a revenue line that sits beside subscriptions and in-app purchases.',
        source: 'GlobeNewswire (Toyota)',
        sourceTitle: 'Toyota Partners with DramaBox to Launch 3 Days Till I Do, an Original Microdrama Celebrating Asian Indian Culture',
        href: 'https://www.globenewswire.com/news-release/2026/11/20/3407712/0/en/toyota-partners-with-dramabox-to-launch-3-days-till-i-do-an-original-microdrama-celebrating-asian-indian-culture.html'
      }
    ],
    sources: 'TheWrap · The Hollywood Reporter · Net Influencer · VideoAge International · GlobeNewswire (Toyota).',
    tags: ['dramabox', 'tiktok', 'nbcuniversal', 'fox', 'holywater', 'sag-aftra', 'market-data']
  },
  {
    slug: 'moving-day',
    title: 'Moving Day',
    editorialTitle: 'Moving Day',
    description: 'NBCUniversal backs Story TV, RTL+ licenses vertical romance, 90210 stars join vertTV, and a grocery brand funds a holiday microdrama.',
    datePublished: '2026-11-09T00:00:00Z',
    week: 'Week of November 2 - November 8, 2026',
    banner: '/blog/images/news/moving-day-banner-2026-w45.png',
    bannerAlt: 'Moving Day — Plot Party Weekly, November 2–8, 2026. A person carries a wooden crate through a warehouse.',
    deck: 'Vertical had its moving day this week. NBCUniversal’s balance sheet, a US romance catalog, two Beverly Hills, 90210 stars, and a grocery brand’s holiday budget all got hauled into the format — carried in pre-made rather than built on site.',
    summary: 'Incumbents furnish vertical drama with assets they already own: strategic capital, romance catalogs, familiar faces, and a holiday marketing budget.',
    signals: [
      'NBCUniversal co-led an $80M round into Story TV’s parent, reportedly at a $500M valuation.',
      'Germany’s RTL+ licensed a ready-made US vertical-romance catalog from Inkitt’s CandyJar.',
      'vertTV cast Beverly Hills, 90210 alumni Tori Spelling and Brian Austin Green in a thriller microseries.',
      'Grocery brand Bob Evans and Meta’s Series tool support a holiday microdrama debuting November 14.'
    ],
    quickReads: [
      'The week’s throughline: incumbents spent the week furnishing the format with assets they already owned.',
      'NBCUniversal co-led an $80M round into Story TV’s parent, reportedly at a $500M valuation — a US conglomerate committing strategic money at the lead-investor level.',
      'Germany’s RTL+ licensed a ready-made US vertical-romance catalog for its homepage.',
      'vertTV cast two Beverly Hills, 90210 alumni, importing network-era recognition into a three-minute format.',
      'A grocery brand and Meta’s new Series tool turned a holiday microdrama into funded, platform-native distribution.'
    ],
    stories: [
      {
        date: 'NOVEMBER 4, 2026',
        title: 'NBCUniversal co-leads an $80M round into the parent of microdrama platform Story TV',
        body: 'NBCUniversal and Hornbill Capital co-led an $80 million Series C in EloElo Group, the Bengaluru company behind vertical-drama platform Story TV, with MIT Investment Co. joining alongside existing backers. Reports put the post-money valuation at roughly $500 million, about five times the company’s prior mark. EloElo has signaled the capital will fund a global push for Story TV and its AI-assisted production pipeline.',
        context: 'The number that matters is less the $80 million than the lead investor. A US media conglomerate co-leading the round, at the same level as a dedicated growth fund, places microdrama on the same corporate-development desk that evaluates networks and streamers.',
        why: 'When an incumbent of NBCUniversal’s size co-leads the round, microdrama graduates from a format major media watches to one it buys a seat at.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'NBCUniversal Invests in India Microdrama Producer in $80 Million Fundraising Round',
        href: 'https://www.hollywoodreporter.com/business/business-news/nbcuniversal-indian-microdrama-producer-1236747724/',
        additionalSources: [
          {
            source: 'Variety',
            sourceTitle: 'NBCUniversal, Hornbill Capital Back EloElo, Parent of Indian Microdrama Platform Story TV, in $80 Million Funding Round',
            href: 'https://variety.com/2026/tv/news/nbcuniversal-microdrama-story-tv-eloelo-80-million-1236938992'
          }
        ]
      },
      {
        date: 'NOVEMBER 6, 2026',
        title: 'RTL+ licenses a ready-made US vertical-romance catalog for Germany',
        body: 'Germany’s RTL+ struck a deal with Inkitt’s CandyJar — the vertical-microdrama app the Berlin-and-San Francisco company grew out of its GALATEA reading platform — to bring vertical romance titles to German audiences. The arrangement gives RTL+ a ready-made slate of short-form verticals; financial terms were not disclosed.',
        context: 'For a major European broadcaster, licensing an existing US catalog is the faster path onto the format than standing up a domestic production line from scratch. Inkitt, for its part, gets a broadcaster’s homepage as a distribution surface it did not have to acquire.',
        why: 'The supply side of vertical is consolidating into catalogs that broadcasters rent, which turns a content race into a licensing one.',
        source: 'Broadband TV News',
        sourceTitle: 'RTL+ partners with Inkitt CandyJar to bring vertical drama to German audiences',
        href: 'https://www.broadbandtvnews.com/2026/11/06/rtl-partners-with-inkitt-candyjar-to-bring-vertical-drama-to-german-audiences/'
      },
      {
        date: 'NOVEMBER 4, 2026',
        title: 'vertTV casts two Beverly Hills, 90210 alumni in a thriller microseries',
        body: 'Tori Spelling and Brian Austin Green, co-stars on Beverly Hills, 90210, were tapped to headline a thriller microseries for vertTV, which recently wrapped production in Los Angeles. The casting carries an off-screen hook of its own — a long-publicized rift between the two — that the trades folded into the coverage.',
        context: 'Recognizable network-era faces give a vertical platform something its catalog alone cannot buy quickly: instant audience familiarity and a press cycle. The talent flow that once ran from TV to film is finding a third lane into three-minute verticals.',
        why: 'When legacy stars treat vertical as a credible place to work, the format gains the one asset money takes longest to manufacture — recognizable faces.',
        source: 'Deadline',
        sourceTitle: '‘90210’ Alums Tori Spelling & Brian Austin Green To Star In Vertical Microdrama For VertTV',
        href: 'https://deadline.com/2026/11/90210-tori-spelling-brian-austin-green-vertical-microdrama-verttv-1237213333/',
        additionalSources: [
          {
            source: 'The Wrap',
            sourceTitle: 'Tori Spelling and Brian Austin Green Reunite for Thriller Microseries at vertTV',
            href: 'https://www.thewrap.com/creative-content/tv-shows/tori-spelling-brian-austin-green-thriller-microseries-verttv/'
          }
        ]
      },
      {
        date: 'NOVEMBER 6, 2026',
        title: 'A grocery brand and Meta’s Series tool fund a holiday microdrama',
        body: 'Pixie USA, led by Jonas Barnes, announced Christmas at Maple Hollow Inn, a romantic holiday microdrama co-developed with grocery brand Bob Evans and built for Meta’s new Series feature. It is among the first titles to use the tool, which Meta rolled out earlier this year to host episodic vertical content; the series stars Analisa Southworth Wall and Thomas King and is set to debut November 14.',
        context: 'The structure folds three things into one release: a brand footing the bill, a platform supplying distribution, and a producer supplying the story. None of the three had to build the other’s piece. Brand-funded microdrama turns a marketing budget into a content budget, and Meta’s Series surface gives it somewhere to live natively.',
        why: 'Branded content and a platform’s owned distribution let a microdrama reach an audience without an app install or a media buy, which lowers the cost of entry for anyone with an ad budget.',
        source: 'Deadline',
        sourceTitle: '‘Christmas At Maple Hollow Inn’ Mixes Festive Movies With Microdrama',
        href: 'https://deadline.com/2026/11/christmas-at-maple-hollow-microdrama-1237213047/',
        additionalSources: [
          {
            source: 'Yahoo Entertainment',
            sourceTitle: '‘Christmas At Maple Hollow Inn’ Microdrama Hopes To Channel The Spirit Of Festive TV Movies Through Meta’s Series Feature',
            href: 'https://www.yahoo.com/entertainment/tv/articles/christmas-maple-hollow-inn-microdrama-160000374.html'
          }
        ]
      }
    ],
    sources: 'The Hollywood Reporter, Variety, Broadband TV News, Deadline, The Wrap, Yahoo Entertainment.',
    tags: ['nbcuniversal', 'meta']
  },
  {
    slug: 'the-merge-lane',
    title: 'The Merge Lane',
    editorialTitle: 'The Merge Lane',
    description: 'Fox adapts Fear Factor for microdrama, Eric Roberts bridges vertical and theatrical, and MANSA tests live-action IP with AI.',
    datePublished: '2026-11-02T00:00:00Z',
    week: 'Week of October 26 - November 1, 2026',
    banner: '/blog/images/news/the-merge-lane-banner-2026-w44.png',
    bannerAlt: 'The Merge Lane - Plot Party Weekly 2026 W44',
    deck: 'This week vertical drama worked as connective tissue for the rest of the business: Fox routed a legacy format in, an Oscar nominee aimed one project at phones and theaters at once, and an AI studio positioned a series as a live-action audition — while a shuttered indie steered its whole slate onto TikTok’s rails.',
    summary: 'Vertical drama connected legacy formats, theatrical releases and AI pilots to new distribution — while an indie app became a supplier.',
    signals: [
      'Fox is turning Fear Factor into a 30-episode scripted horror microdrama for My Drama.',
      'Issa Rae’s HOORAE premiered its third microseries on TikTok and PineDrama.',
      'Eric Roberts leads a horror-comedy planned for both vertical and theatrical release.',
      'MANSA is testing a live-action concept through an AI-generated zombie microdrama.',
      'VeYou is closing its app to supply TikTok and YouTube instead.',
      'Former Neighbours cast members objected to an AI-assisted vertical recut of their work.'
    ],
    quickReads: [
      'Fox turns Fear Factor into a 30-episode scripted horror microdrama for Holywater’s My Drama.',
      'Issa Rae’s HOORAE drops its third microseries, Parental Advisory, onto TikTok and PineDrama.',
      'Eric Roberts headlines a horror-comedy shipping as a vertical series and a theatrical feature at once.',
      'David Oyelowo and Nate Parker’s MANSA uses an AI zombie microdrama to audition a live-action greenlight.',
      'Top Gun producer Tommy Harper shuts his VeYou app to supply TikTok’s PineDrama and YouTube instead.',
      'Former Neighbours stars object as RoseBerry recuts their old episodes into AI vertical drama.'
    ],
    stories: [
      {
        date: 'OCTOBER 27, 2026',
        title: 'Fox sends Fear Factor down the vertical lane',
        body: 'FOX Entertainment Studios and Endemol Shine North America, a Banijay America company, are developing a scripted horror microdrama built on the Fear Factor format — a crew trapped with a haunted fortune-telling machine. The series runs 30 episodes of about three minutes each on Holywater’s My Drama app, with FOX Entertainment Global handling worldwide distribution. It carries a format Fox has run on linear television into a scripted, phone-native shape.',
        why: 'A property Fox already owns becomes cheap, recognizable inventory for someone else’s app, turning a legacy format library into a supply line for vertical.',
        source: 'Variety',
        sourceTitle: 'Fox and Endemol Shine Team to Adapt “Fear Factor” as a Scripted Microdrama Series for My Drama App',
        href: 'https://variety.com/2026/tv/news/fear-factor-microdrama-fox-my-drama-holywater-endemol-1236932245/'
      },
      {
        date: 'OCTOBER 28, 2026',
        title: 'Issa Rae’s HOORAE lands its third microseries',
        body: 'HOORAE Media premiered Parental Advisory, its third microdrama in partnership with TikTok, on TikTok and its PineDrama app. The 50-episode series — roughly an hour of total runtime — follows a reluctant new PTA mom through the buried affairs and rivalries surrounding a school gala. HOORAE’s first microseries, Screen Time, has drawn about 580 million views to date, 75 million in its opening week; the second, The Compatibility Experiment, premiered October 14.',
        why: 'Three series deep, Rae’s operation now reads as a standing supplier to TikTok, with a 580-million-view track record as the pitch. Established creators are beginning to park continuous slates in vertical.',
        source: 'TheWrap',
        sourceTitle: 'Issa Rae to Launch “Parental Advisory” Microdrama at TikTok',
        href: 'https://www.thewrap.com/creative-content/tv-shows/issa-rae-parental-advisory-third-microdrama-tiktok-exclusive/'
      },
      {
        date: 'OCTOBER 28, 2026',
        title: 'Eric Roberts books a vertical series and a theatrical feature in one shoot',
        body: 'New Short Media set It’s My Party and I’ll Die If I Want To, a horror-comedy led by Oscar nominee Eric Roberts alongside Merrick Hanna and Neela Jolene, to release as a vertical microdrama series and as a theatrical feature. The dual release treats the vertical cut and the big-screen cut as two windows on the same production rather than separate bets.',
        why: 'Releasing one project to phones and theaters at once slots vertical into the wider distribution stack alongside theatrical, and lets name talent treat it as a standard window.',
        source: 'Deadline',
        sourceTitle: 'Eric Roberts Starring In Vertical Drama From New Short Media',
        href: 'https://deadline.com/2026/10/eric-roberts-vertical-drama-its-my-party-new-short-media-1237206266/'
      },
      {
        date: 'OCTOBER 30, 2026',
        title: 'MANSA uses an AI microdrama to audition a live-action greenlight',
        body: 'MANSA, the studio and streaming platform co-founded by David Oyelowo and Nate Parker, premiered They Left Us to Die, a 30-episode AI-generated zombie survival thriller made with digitally created characters and environments and no live actors, on the MANSA app and TikTok Minis. Parker described it as an IP-development strategy: use AI and predictive rendering to build the story world cheaply, then test audience demand before financing a live-action version.',
        why: 'Pricing an AI microdrama as market research changes the math on a greenlight — the series earns while it proves demand for the expensive version. Vertical becomes the cheapest room in which to show financiers an audience exists.',
        source: 'Blex Media',
        sourceTitle: '“They Left Us to Die” — MANSA Debuts AI-Generated Zombie Thriller Microdrama',
        href: 'https://blexmedia.com/they-left-us-to-die-mansa-debuts-ai-generated-zombie-thriller-microdrama/'
      },
      {
        date: 'OCTOBER 27, 2026',
        title: 'Tommy Harper shuts VeYou to become a supplier',
        body: 'Top Gun producer Tommy Harper is closing his standalone microdrama app VeYou, seed-funded by S32, on November 6. Harper will keep producing series but distribute them through TikTok’s PineDrama, YouTube and other partners instead of running his own storefront. His reasoning: once major platforms commit to a format, distribution is decided, and an independent’s opening is to feed those platforms.',
        why: 'Harper’s exit states the week’s logic outright — the independent’s leverage is in supplying the platforms, not in owning the storefront. The app layer is consolidating toward a few rails.',
        source: 'NetInfluencer',
        sourceTitle: '“Top Gun” Producer Tommy Harper Shuts Down Microdrama App VeYou',
        href: 'https://www.netinfluencer.com/top-gun-producer-tommy-harper-shuts-down-microdrama-app-veyou/'
      },
      {
        date: 'OCTOBER 27, 2026',
        title: 'RoseBerry recuts Neighbours, and its cast pushes back',
        body: 'RoseBerry Media used an AI-assisted tool to repurpose original Neighbours episodes into vertical micro-episodes, centering on Margot Robbie’s old character Donna Freedman — two of her storylines reworked into roughly 150 minutes of content. Former cast members objected on consent grounds: Stefan Dennis called it “unbelievably invasive, morally and legally wrong,” and Matthew Werkmeister said he learned of the project only when approached for comment, with the MEAA and the Australian Writers’ Guild raised as likely venues.',
        why: 'Converting a back catalog with AI turns dormant library value into vertical inventory, and the pushback shows the bill arrives with the talent whose likeness rides along. Rights cleared for television do not automatically clear for a phone-shaped remake.',
        source: 'The Guardian (via Yahoo / Cover Media)',
        sourceTitle: 'Neighbours stars slam AI microdrama starring Margot Robbie',
        href: 'https://www.yahoo.com/entertainment/tv/articles/neighbours-recut-microdrama-starring-margot-001352751.html'
      }
    ],
    sources: 'Variety, Deadline, TheWrap, Blex Media, The Guardian (via Yahoo / Cover Media), NetInfluencer (citing Business Insider), with corroboration from The Futon Critic and BroadwayWorld.',
    tags: ['tiktok', 'youtube', 'fox', 'holywater', 'mansa']
  },
  {
    slug: 'who-gets-the-close-up',
    title: 'Who Gets the Close-Up',
    editorialTitle: 'Who Gets the Close-Up',
    description: 'AI performers lead viewing minutes, SAG-AFTRA brings Hollywood names to verticals, and Sony and Bravo bet on familiar faces.',
    datePublished: '2026-10-26T00:00:00Z',
    week: 'Week of October 19 - October 25, 2026',
    banner: '/blog/images/news/who-gets-the-close-up-banner-2026-w43.png',
    bannerAlt: 'Who Gets the Close-Up - Plot Party Weekly 2026 W43',
    deck: 'A union roster of Hollywood names, a creator Sony just signed, a reality star Bravo cast, and an AI genie out-watching them all: everyone is auditioning for the same vertical frame.',
    summary: 'Synthetic actors win viewing minutes while union performers, social-native creators and reality stars compete for the same vertical frame.',
    signals: [
      'AI generated roughly two-thirds of microdramas released outside China last quarter, but live-action held viewers better over 30 days.',
      'SAG-AFTRA’s Verticals Agreement passed its first anniversary with dozens of signed productions.',
      'Sony signed Moletown Drama creator Thea von Engelbrechten to a first-look deal.',
      'Bravo cast Craig Conover in its first scripted vertical for Peacock.'
    ],
    quickReads: [
      'AI generated roughly two-thirds of microdramas released outside China last quarter; synthetic-actor titles led minutes watched in Owl & Co.’s data.',
      'Live-action stories held viewers better 30 days out, even as AI titles won the opening-week spike.',
      'SAG-AFTRA’s Verticals Agreement turned one, with dozens of productions and a $300,000 budget cap.',
      'Sony signed the creator behind Moletown Drama to a first-look deal and announced Hazelwood.',
      'Bravo cast Southern Charm’s Craig Conover in its first scripted vertical, premiering November 9 on Peacock.'
    ],
    stories: [
      {
        date: 'OCTOBER 20, 2026',
        title: 'The synthetic actors are winning the minutes — for now',
        body: 'Owl & Co.’s third-quarter report found that roughly two-thirds of microdramas released outside China on the leading platforms it tracks were AI-generated. Those apps recorded 63 billion views and 2 billion viewing hours in the quarter. ReelShort’s AI-made The Great and Powerful Genie drew 632 million viewing minutes, the highest total on the paid apps Owl measures; only one live-action title reached the top five. But live-action titles were more likely to remain in the top 10% of views 30 days after release, and Owl noted a shift back toward live action in China.',
        why: 'AI can buy an opening-week spike; 30-day retention may be the more useful test of which performers hold an audience.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'Two-Thirds of Microdramas Released in Latest Quarter Outside China Were AI Generated, Says Report',
        href: 'https://www.hollywoodreporter.com/business/digital/ai-generated-microdramas-two-thirds-all-releases-1236735402/'
      },
      {
        date: 'OCTOBER 19, 2026',
        title: 'A year of the Verticals Agreement put Hollywood names on the call sheet',
        body: 'SAG-AFTRA’s independent Verticals Agreement passed its first anniversary. The union says it has cleared dozens of productions under terms designed for the format: budgets up to $300,000, shoots of no more than 30 consecutive days, and lead minimums of $250 for an eight-hour day, plus pension and health contributions. James Franco, Taye Diggs and Mario Lopez are among the names now appearing in microseries; Kevin Hart’s aTwist deal brings another 20 titles. Producers including Knockout Shorts and Snow Story Productions use both union and nonunion casts.',
        why: 'Union coverage makes recognizable talent a practical casting option in a format many agents would previously have passed over.',
        source: 'TheWrap',
        sourceTitle: 'How SAG-AFTRA Is Dragging Hollywood Into the Vertical Microdrama Boom',
        href: 'https://www.thewrap.com/media-platforms/tv/microdramas-verticals-changes-with-sag-aftra-agreement/'
      },
      {
        date: 'OCTOBER 22, 2026',
        title: 'Sony signed a social-native creator and made her a studio bet',
        body: 'Sony Pictures Television signed Thea von Engelbrechten, creator of the Moletown Drama accounts, to a multiyear first-look deal. She built roughly 2.5 million TikTok followers and 1 million Instagram followers through figurine-staged soap operas, originally branded Sylvanian Drama. Her first project under the deal, the darkly comic animated microseries Hazelwood, is scheduled to premiere November 13 on YouTube before moving to TikTok and Instagram.',
        why: 'Sony is investing in a creator’s existing audience as much as her next show — a different bet from hiring an established screen star.',
        source: 'Variety',
        sourceTitle: 'Sony Pictures TV Signs Content Creator Thea Von Engelbrechten to First-Look Deal, Launches Animated Microdrama “Hazelwood”',
        href: 'https://variety.com/2026/tv/news/sony-tv-thea-von-engelbrechten-deal-hazelwood-1236921621/'
      },
      {
        date: 'OCTOBER 23, 2026',
        title: 'Bravo turned a reality star into its first scripted vertical lead',
        body: 'Bravo announced Charmed by a Southern Monster, its first scripted vertical microdrama, for a November 9 premiere on Peacock’s mobile app. Southern Charm’s Craig Conover stars as Hunter Caldwell opposite Nicole Mattox. It follows two unscripted Bravo microdramas on Peacock and brings a familiar reality-TV face into the scripted format without moving viewers outside NBCUniversal’s own app.',
        why: 'Bravo is testing whether the audience it built around a reality star will follow him into scripted vertical storytelling.',
        source: 'Deadline',
        sourceTitle: 'Southern Charm’s Craig Conover To Star In Bravo Microdrama “Charmed By A Southern Monster” Set For Peacock Premiere',
        href: 'https://deadline.com/2026/10/southern-charm-craig-conover-bravo-microdrama-peacock-1237171345/'
      }
    ],
    sources: 'The Hollywood Reporter, TheWrap, Variety and Deadline; supporting figures from MediaPost and Bravo.',
    tags: ['reelshort', 'tiktok', 'youtube', 'nbcuniversal', 'meta', 'sag-aftra']
  },
  {
    slug: 'names-on-the-marquee',
    title: 'Names on the Marquee',
    editorialTitle: 'Names on the Marquee',
    description: 'ALZA Festival opens in New York, Fox and Hartbeat build a vertical-to-TV pipeline, TikTok backs creator-led originals, and Omdia counts the audience.',
    datePublished: '2026-10-19T00:00:00Z',
    week: 'Week of October 12 - October 18, 2026',
    banner: '/blog/images/news/names-on-the-marquee-banner-2026-w42.png',
    bannerAlt: 'Names on the Marquee - Plot Party Weekly 2026 W42',
    deck: 'This was the week vertical drama started collecting the credentials of an established business — a festival with a city’s name on the award, a wrestler and a comedian taking top billing, and the first hard count of who is actually watching.',
    summary: 'A city-backed festival, high-profile talent deals, and a new audience count give vertical drama a more established stage.',
    signals: [
      'The first festival built for vertical storytelling opened in New York, with a city award to match.',
      'Fox and Kevin Hart’s Hartbeat turned 25 verticals into a first-look pipeline for film and TV.',
      'TikTok signed its second microdrama deal, putting creators at the center of originals for PineDrama.',
      'WWE walked into microdrama with Drew McIntyre headlining its first series.',
      'Omdia counted the audience: men are half of US microdrama viewers, and the majority in the UK.'
    ],
    quickReads: [
      'The first festival built for vertical storytelling opened in New York, with a city award to match.',
      'Fox and Kevin Hart’s Hartbeat turned 25 verticals into a first-look pipeline for film and TV.',
      'TikTok signed its second microdrama deal, putting creators at the center of originals for PineDrama.',
      'WWE walked into microdrama with Drew McIntyre headlining its first series.',
      'Omdia counted the audience: men are half of US microdrama viewers, and the majority in the UK.'
    ],
    stories: [
      {
        date: 'OCTOBER 16–18, 2026',
        title: 'Vertical storytelling gets its own festival — and a city’s stamp',
        body: 'The inaugural ALZA Festival ran October 16–18 at AMC 19th Street in New York, the first festival built specifically around vertical storytelling and microdrama, with premieres, screenings, panels, masterclasses and brand activations. The New York City Mayor’s Office of Media and Entertainment partnered on a “Created in NY” showcase of five selected projects, and for the first time its “Made in NY Award” went to a content creator. The founding team carries festival and platform pedigree. Pete Torres was chief operating officer of the Tribeca Festival, and co-founder Rita Vinnik is a former TikTok executive. Platforms including DramaBox and vertTV were among the participants.',
        why: 'A dedicated festival with municipal backing gives the format the kind of institutional calendar slot and credentialing that film and television have long used to confer legitimacy and draw talent.',
        source: 'NetInfluencer',
        sourceTitle: 'New ALZA Festival Brings Microdramas to New York With City Backing',
        href: 'https://www.netinfluencer.com/new-alza-festival-brings-microdramas-to-new-york-with-city-backing/'
      },
      {
        date: 'OCTOBER 13, 2026',
        title: 'Fox and Hartbeat make verticals a feeder for film and TV',
        body: 'Fox Entertainment and Kevin Hart’s Hartbeat announced a pipeline launching with 25 live-action vertical series on Holywater’s My Drama app, released under the Codeblack, Essence and Revolt brands and anchored by a dedicated Codeblack destination — the first branded channel on My Drama. Fox secured first-look rights to adapt successful titles into traditional film and television projects. The arrangement extends an existing relationship: Fox took an equity stake in Holywater in 2025, and already works with the company’s microdrama operation.',
        why: 'Using vertical series as a low-cost testing ground for IP that can graduate to film and TV gives a legacy studio an early read on demand before it commits development dollars.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'Fox Entertainment, Kevin Hart’s Hartbeat Sign Vertical Drama Deal',
        href: 'https://www.hollywoodreporter.com/tv/tv-news/kevin-hart-hartbeat-sign-vertical-drama-deal-fox-1236728521/'
      },
      {
        date: 'OCTOBER 14, 2026',
        title: 'TikTok’s second microdrama deal puts creators at the center',
        body: 'At MIPCOM in Cannes, TikTok signed a multiyear partnership with Made By Us Studios — the production arm of creator-management firm Made By All — to co-produce creator-led vertical series for TikTok and its microdrama app PineDrama. The first two titles are “Player,” a romantic revenge thriller starring Hannah Stocking, and “The Knock,” a genre series with Adam Rose and Zaria Simone. The deal follows TikTok’s April partnership with Issa Rae’s Hoorae Media. Deadline described it as among the largest vertical deals at the market, and it marks TikTok’s move from distributing scripted content toward developing originals.',
        why: 'Building originals around creators who arrive with their own audiences lowers the marketing spend that consumes most microdrama budgets, because the talent brings distribution attached.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'TikTok Inks Second Major Microdrama Deal, Partners With Made By Us Studios',
        href: 'https://www.hollywoodreporter.com/business/business-news/tiktok-second-microdrama-agreement-made-by-us-studios-1236729095/'
      },
      {
        date: 'ANNOUNCED OCTOBER 12–14, 2026 (PREMIERES OCTOBER 23)',
        title: 'WWE brings Drew McIntyre into its first microdrama',
        body: 'WWE announced its first microdrama, “Agent of Shadows,” co-produced with ReelShort and set to premiere October 23 on ReelShort and social platforms. The series stars WWE’s Drew McIntyre as a secret agent who learns he has a daughter he never knew and must protect her from a criminal organization. WWE framed the project as part of extending its reach beyond wrestling.',
        why: 'A brand with a large, loyal fan base can carry that audience into microdrama at low risk, using a recognizable star to test whether its viewers follow it into a new format.',
        source: 'Fox News (OutKick)',
        sourceTitle: 'WWE star Drew McIntyre stars in micro-drama series ‘Agent of Shadows,’ touts company’s reach beyond wrestling',
        href: 'https://www.foxnews.com/outkick-sports/wwe-star-drew-mcintyre-stars-micro-drama-series-agent-shadows-touts-companys-reach-beyond-wrestling'
      },
      {
        date: 'OCTOBER 13, 2026',
        title: 'Omdia’s audience count: men are half the US microdrama viewership',
        body: 'New figures from Omdia, drawn from its April 2026 consumer research, put men at 54% of microdrama users in the United Kingdom and 50% in the United States, with a 47% average across surveyed markets (47% in Spain, 29% in Brazil). Omdia’s head of media and entertainment, María Rúa Aguete, said the data challenges the assumption that microdrama is romance programming made mainly for women. The figures are self-reported survey responses rather than measured viewing.',
        why: 'A male audience at this scale widens the commercial case for genres beyond romance — action, thriller, sports-adjacent — and gives platforms data to justify slates built for men.',
        source: 'Señal News',
        sourceTitle: 'Men account for 54% of UK microdrama users, challenging industry assumptions',
        href: 'https://senalnews.com/en/data/men-account-for-54-of-uk-microdrama-users-challenging-industry-assumptions'
      }
    ],
    sources: 'The Hollywood Reporter, Fox News (OutKick), NetInfluencer, Señal News, Omdia, NYC Mayor’s Office of Media and Entertainment, Variety, Deadline.',
    tags: ['reelshort', 'dramabox', 'tiktok', 'fox', 'holywater', 'market-data']
  },
  {
    slug: 'mining-the-vault',
    title: 'Mining the Vault',
    editorialTitle: 'Mining the Vault',
    description: 'A+E and Snips turn TV libraries into vertical series, GASP maps the cost of short dramas, and LumoTV commissions originals.',
    datePublished: '2026-10-12T00:00:00Z',
    week: 'Week of October 5 - October 11, 2026',
    banner: '/blog/images/news/mining-the-vault-banner-2026-w41.png',
    bannerAlt: 'Mining the Vault - Plot Party Weekly 2026 W41',
    deck: 'The week\'s new vertical supply came almost entirely from old libraries — A+E\'s catalog, Lifetime\'s shelf, the back catalogs of Sarah Snook and Kit Harington — and GASP\'s numbers showed why the re-cut pays: the stories are already made, and only the attention still has to be bought.',
    summary: 'A+E and Snips mine existing TV libraries for vertical inventory, GASP maps the cost of finishing a short drama, and LumoTV commissions new work.',
    signals: [
      'A+E adapted roughly 200 catalog titles for third-party vertical licensing and launched MyLifetime.com.',
      'Snips is re-cutting long-form series starring Sarah Snook, Maisie Williams and Kit Harington.',
      'GASP estimates $28.14 to finish a typical ReelShort drama, with 17% free before the paywall.',
      'DramaBox overtook ReelShort in US search interest; 89% of searched drama titles surfaced an unofficial copy.',
      'LumoTV invited pitches for original vertical drama, including a deaf-led UK project.'
    ],
    quickReads: [
      'A+E Global Media put about 200 library titles into vertical and opened them for third-party licensing, and launched MyLifetime.com for the consumer side.',
      'Snips skipped originals entirely and re-cut prestige long-form — Sarah Snook, Kit Harington, Maisie Williams — into 45-second to two-minute episodes.',
      'GASP\'s public dataset priced the genre: $28.14 to finish a typical ReelShort drama, with 17% free before the paywall.',
      'The same dataset showed DramaBox has passed ReelShort in US search interest, and that 89% of title searches surface a pirated copy.',
      'LumoTV went the other way, opening a UK brief to commission original vertical — including the UK\'s first deaf vertical drama.'
    ],
    stories: [
      {
        date: 'OCT 8, 2026',
        title: 'A+E and Lifetime turn the library into vertical inventory',
        body: 'A+E Global Media opened its catalog to the vertical market, adapting roughly 200 titles into microdramas for third-party licensing and launching a consumer platform of its own. The new MyLifetime.com will carry three original Lifetime vertical films produced by Microhouse Films alongside seven titles adapted from the A+E library. The licensing play is the larger of the two: with MIPCOM opening the following week, A+E arrived with a shelf of pre-adapted vertical titles that other platforms can buy rather than build. The company is positioning its back catalog as supply for an ecosystem that is short on finished, rights-cleared content.',
        why: 'When a legacy library holder starts wholesaling vertical adaptations to other platforms, the format\'s content shortage becomes a licensing market, and A+E is early to price it.',
        source: 'Variety',
        sourceTitle: 'A+E Global Media and Lifetime Expand Microdrama Slate, Announcing Mobile Launch Originals and Nearly 200 Titles Adapted for Third-Party Distribution',
        href: 'https://variety.com/2026/tv/news/ae-global-media-lifetime-microdrama-slate-mobile-titles-1236905122/'
      },
      {
        date: 'OCT 8, 2026',
        title: 'Snips re-cuts prestige TV instead of shooting new',
        body: 'Snips is adapting finished long-form shows starring Sarah Snook, Maisie Williams, Liam Cunningham, Iain Glen and Kit Harington into 45-second-to-two-minute vertical episodes. The source titles are established drama: Snook\'s The Beautiful Lie, Williams\' Two Weeks to Live, Cunningham\'s Domina, Glen\'s Prisoners\' Wives and Harington\'s Gunpowder. Snips\' model leans on existing content rather than commissioning originals, acquiring finished shows and re-editing them to vertical length. The announcement, timed to MIPCOM, frames recognizable talent and completed productions as a faster route to a catalog than a writers\' room.',
        why: 'Recognizable, already-shot prestige drama gives a vertical platform marketable talent and finished footage at once, which is the cheapest path to scale a catalog that exists.',
        source: 'Deadline',
        sourceTitle: 'Sarah Snook & \'Game Of Thrones\' Stars\' Shows Adapted As Microdramas For Snips',
        href: 'https://deadline.com/2026/10/snips-microdramas-succession-game-of-thrones-stars-adapted-1237150762/'
      },
      {
        date: 'OCT 5, 2026',
        title: 'GASP puts a number on what a short drama actually costs',
        body: 'An independent dataset from GASP found that finishing a typical ReelShort drama costs $28.14 when paid episode-by-episode with coins, and that only 17% of a typical drama is free before payment begins. The dataset tracks 7,572 dramas across ReelShort, DramaBox, ShortMax and GoodShort, read daily from each app\'s public pages. It finds a one-week pass is the cheaper way to finish 712 of the 833 ReelShort titles it could price, and that the free portion runs 17% on ReelShort and 18% on DramaBox. On demand, US Google searches for DramaBox have overtaken ReelShort, 110,000 a month against 90,500 in August 2026, up from 27,100 each two years earlier; searches for “vertical drama” rose 26-fold over the same period. GASP also reports that of 1,313 drama titles people search, 89% surface a suggestion pointing to an unofficial copy.',
        why: 'The paywall math and the piracy signal point the same direction — the per-title price is high enough that it shapes both what viewers finish and where they go looking.',
        source: 'EIN Presswire (via National Law Review)',
        sourceTitle: 'GASP Data: A Typical Short Drama Costs $28 to Finish and Only 17% of It Is Free',
        href: 'https://natlawreview.com/press-releases/gasp-data-typical-short-drama-costs-28-finish-and-only-17-it-free'
      },
      {
        date: 'OCT 7, 2026',
        title: 'LumoTV commissions original vertical as a counter-signal',
        body: 'LumoTV opened its 2026 Drama Commissioning Brief to microdrama and vertical pitches, with the stated goal of making the UK\'s first deaf vertical drama. While the week\'s larger players mined existing libraries, LumoTV put money toward original, mission-led vertical work, inviting creators to pitch new short-form drama rather than adapt finished shows. The brief is modest in scale next to A+E\'s library play, but it marks a public-service commissioner treating vertical as a place to originate new work.',
        why: 'A commissioning brief for original vertical shows the format is becoming a place to make new work, not only a cheaper shelf for old work.',
        source: 'Drop Media',
        sourceTitle: 'LumoTV seeks microdrama and vertical projects in new drama brief',
        href: 'https://dropmedia.co.uk/lumotv-seeks-microdrama-and-vertical-projects-in-new-drama-brief'
      }
    ],
    sources: 'Variety; Deadline; EIN Presswire (via National Law Review), citing GASP\'s public dataset (gasptv.com/research); Drop Media.',
    tags: ['reelshort', 'dramabox']
  },
  {
    slug: 'pulled-from-the-shelf',
    title: 'Pulled From the Shelf',
    editorialTitle: 'Pulled From the Shelf',
    description: 'This week\'s microdrama brief: RoseBerry recuts Neighbours with AI, Room418 adapts a horror classic, Hollywood moves toward vertical, and microdramas reach TV screens.',
    datePublished: '2026-10-05T00:00:00Z',
    week: 'Week of September 28 - October 4, 2026',
    banner: '/blog/images/news/pulled-from-the-shelf-banner-2026-w40.png',
    bannerAlt: 'Pulled From the Shelf - Plot Party Weekly 2026 W40',
    deck: 'Vertical drama spent the week furnishing itself from stock it already had on hand — a soap star’s old episodes, a public-domain zombie, Hollywood’s underused talent, and the living-room television. The growth is real; most of this week’s supply simply came from somewhere that already existed.',
    summary: 'Vertical drama drew on familiar stock: an old soap library, a public-domain horror classic, Hollywood talent, and the living-room television.',
    signals: [
      'RoseBerry is recutting Margot Robbie’s Neighbours storylines for vertical with AI, drawing criticism from a cast member.',
      'Room418 is building a horror-focused microdrama platform around Night of the Living Dead.',
      'At TheGrill, vertical-platform founders said Hollywood is now approaching them.',
      'Shortical says AI doubled its business and projects roughly $100 million in revenue this year.',
      'Microdrama viewing on TV screens rose more than 90% year over year in the first half of 2026.'
    ],
    quickReads: [
      'RoseBerry is recutting Margot Robbie’s old “Neighbours” run into a vertical microdrama with AI — and a cast member is calling it invasive.',
      'Room418 wants to be the horror app for vertical, and it’s launching on a 1968 public-domain classic.',
      'At TheGrill, the people building the biggest vertical platforms said Hollywood is now knocking on their doors.',
      'Shortical says AI doubled its business and will carry it to roughly $100M in revenue this year.',
      'Microdrama viewing on actual TV screens jumped more than 90% in the first half of the year — the format is climbing onto the living-room set.'
    ],
    stories: [
      {
        date: 'SEP 29, 2026',
        title: 'RoseBerry turns Margot Robbie’s “Neighbours” run into vertical — with AI doing the cutting',
        body: 'RoseBerry Media is reformatting two of Margot Robbie’s “Neighbours” storylines — her 2008–2011 run as Donna Freedman on the Australian soap — into vertical micro-episodes for its Epis platform, amounting to roughly 150 minutes of content. The work runs through RedSnapper, RoseBerry’s proprietary pipeline that uses AI to convert existing TV and film libraries into 9:16 series. No new footage is shot and Robbie is not involved; the system reshapes what already aired. “Neighbours” actor Stefan Dennis publicly called the AI-assisted revival “unbelievably invasive.” A decades-old soap library becomes vertical inventory without a single new day of production, but the friction is on the talent side: performers whose old work is being mined did not sign up for a second life in a format that did not exist when they shot it.',
        why: 'The economics of library-to-vertical reformatting are hard to argue with; the unresolved question is consent, and this week a recognizable name attached a complaint to it.',
        source: 'Variety',
        sourceTitle: 'Margot Robbie’s ‘Neighbours’ Episodes to Be Recut Into a Microdrama by RoseBerry for Its Epis Platform (EXCLUSIVE)',
        href: 'https://variety.com/2026/tv/news/margot-robbie-neighbours-microdrama-episodes-roseberry-1236876975/'
      },
      {
        date: 'OCT 2, 2026',
        title: 'Room418 bets that horror deserves its own vertical home — starting with a 1968 classic',
        body: 'Room418, a new horror-focused microdrama studio and platform, is readying an adaptation of “Night of the Living Dead” ahead of launch. It positions itself as a dedicated destination for horror fans, carrying vertical-first originals alongside horizontal and mixed-format programming. Former Blink49 Studios, CBC and Shaftesbury executive Dylen Postnikoff is leading the company as co-founder and CEO. An invite-only beta arrives this fall with a slate of licensed titles, with original productions to follow. Launching on “Night of the Living Dead” is a tell: the film’s public-domain status makes it free source material, and horror travels well in a format built on cliffhangers. The bet is that genre loyalty can anchor a standalone app while the big platforms chase the broad romance audience.',
        why: 'As generalist platforms crowd the center, a genre-specific destination is a way to own a defined audience while the big players keep fighting over the broad one.',
        source: 'Deadline',
        sourceTitle: '‘Night Of The Living Dead’ Vertical Microdrama Readied For Horror-Focused App Room418',
        href: 'https://deadline.com/2026/10/room418-microdrama-app-night-of-the-living-dead-1237145205/'
      },
      {
        date: 'OCT 2, 2026',
        title: 'At TheGrill, vertical’s operators describe Hollywood coming to them',
        body: 'On a TheGrill 2026 panel at the DGA Theater, Mansa co-founders David Oyelowo and Nate Parker, Shortical CEO Guy Shimoni and aTwist CEO Jana Winograde described a reversal in who is courting whom. Shimoni said that 18 months ago the format was taboo and now traditional players are knocking, drawn by the revenue. Shortical says its business has doubled since it began rolling out AI content and expects roughly $100 million in revenue by year-end, with an AI feature, “Inevitable,” due later in October. Mansa runs its verticals at $100,000 to $250,000 per production. aTwist, launched in early September, is applying a classic-TV playbook, with a Mario Lopez family series and a Jesse Tyler Ferguson musical microseries, while mostly casting vertical and unknown talent. As film and television budgets contract, the talent, the executives and the production know-how are available, and vertical is where that capacity is being redeployed.',
        why: 'The format is absorbing the people and habits of a contracting traditional industry, which gives it craft and credibility it could not manufacture on its own.',
        source: 'TheWrap',
        sourceTitle: 'Microdrama Platform Founders Say Hollywood Has Come Knocking as Traditional Pipelines Shrink',
        href: 'https://www.thewrap.com/media-platforms/tv/microdramas-ai-david-oyelowo-nate-parker-interview-mansa-atwist/'
      },
      {
        date: 'SEP 29, 2026',
        title: 'The format probably won’t become network TV, but it’s already on the TV',
        body: 'A MediaPost analysis makes the case that microdramas’ real effect on television is already showing up on the TV screen itself, even if they never find a place on linear network schedules. Microdrama viewing on TV screens rose more than 90% year-over-year in the first half of 2026. The piece cites Owl & Co.’s projection that the microdrama app market outside China reaches about $3 billion, led by ReelShort and DramaBox, and frames the living-room screen as the next surface the phone-native format is climbing onto. A format designed for a vertical phone is being pulled onto the largest, most horizontal screen in the house, complicating the tidy story that microdrama lives and dies on mobile.',
        why: 'If the TV screen becomes a real consumption surface for vertical, the format starts competing for the same living-room attention as the incumbents it was supposed to sit beside.',
        source: 'MediaPost',
        sourceTitle: 'Microdramas On Network TV? Not Likely, But Other Effects Loom',
        href: 'https://www.mediapost.com/publications/article/418339/microdramas-on-network-tv-not-likely-but-other-e.html'
      }
    ],
    sources: 'Variety, Deadline, TheWrap, MediaPost.',
    tags: ['reelshort', 'dramabox', 'mansa']
  },
  {
    slug: 'a-stage-of-its-own',
    title: 'A Stage of Its Own',
    editorialTitle: 'A Stage of Its Own',
    description: 'This week\'s microdrama brief: Alza Festival gives vertical drama a red carpet, YouTube brings serials to TV, MACRO and MANSA co-own IP, and brands test interactive storytelling and ROI.',
    datePublished: '2026-09-28T00:00:00Z',
    week: 'Week of September 21 - September 27, 2026',
    banner: '/blog/images/news/a-stage-of-its-own-banner-2026-w39.png',
    bannerAlt: 'A Stage of Its Own - Plot Party Weekly 2026 W39',
    deck: 'This week vertical drama kept furnishing itself a home on American turf — a festival stage, a standing slot on the living-room TV, brands writing their own episodes, and a Hollywood studio signing onto the IP as a co-owner.',
    summary: 'Vertical drama found a festival stage, a living-room distribution lane, brand-backed story formats, and a Hollywood studio willing to co-own the IP.',
    signals: [
      'Alza Festival unveiled the slate for America’s first dedicated microdrama festival.',
      'YouTube reported 6.5 billion microdrama views and introduced Shorts Series.',
      'MACRO and MANSA agreed to co-own a premium vertical series.',
      'Venmo made its Groups feature the plot of an interactive social microdrama.',
      'Brands are now confronting microdrama’s attribution and ROI problem.'
    ],
    quickReads: [
      'Alza Festival, America’s first microdrama festival, unveiled vertical takes on “Pride and Prejudice,” “Wuthering Heights,” and Sherlock, plus an Eric Roberts rom-com.',
      'YouTube reported 6.5 billion microdrama views in the first half of 2026, up 50%, with views on TV screens rising more than 90%.',
      'YouTube introduced Shorts Series, packaging individual Shorts into bingeable seasons with sequential playback.',
      'MACRO Television Studios and MANSA Studios will jointly develop a premium vertical series and share ownership of the underlying IP.',
      'Venmo made its Groups feature the premise of a social microdrama and invited viewers to vote the plot forward.',
      'Digiday mapped the remaining brand challenge: proving that microdrama attention converts into measurable return.',
      'The week’s fights happened one layer up from production — in distribution, ownership, and legitimacy.'
    ],
    stories: [
      {
        date: 'SEP 23, 2026',
        title: 'Vertical drama gets a red carpet: Alza Festival reveals its first slate',
        body: 'Alza Festival — billed as America’s first festival dedicated to microdrama and running in New York October 16–18 — unveiled its inaugural programming. Opening night pairs a vertical “Pride and Prejudice” with “Moriarty Rising: A Sherlock Holmes Tale,” while the weekend slate includes a present-day American-ranch “Wuthering Heights,” the Eric Roberts rom-com “Billionaires’ Broken Vow” from Former Prodigy Media, Denmark’s first original vertical-fiction series “Glaze,” Tokyo-set anime “Lola” from Morphic Studios, and genre entries “The Count,” “Mobking,” “50 Worst Dates,” and “Zero Point.” The festival is run by veterans of Tribeca and TikTok, and its programming leans heavily on public-domain literary IP — the same well LA studios have been drawing from all quarter.',
        why: 'A dedicated festival is how a format acquires critical vocabulary, a talent-scouting circuit, and a press cycle that treats it as cinema — the connective tissue that turns a business into an industry.',
        source: 'Deadline',
        sourceTitle: 'Eric Roberts Rom-Com & Reimaginings Of Pride & Prejudice, Wuthering Heights, Sherlock To Premiere At America’s First Microdrama Festival',
        href: 'https://deadline.com/2026/09/alza-microdrama-festival-eric-roberts-pride-prejudice-1237111139/'
      },
      {
        date: 'SEP 24, 2026',
        title: 'YouTube pulls microdrama into the living room — and gives it a season structure',
        body: 'At its Made on YouTube 2026 event in New York, YouTube reported that microdrama content drew 6.5 billion views in the first half of the year, a 50% jump over 2025. Microdrama views on TVs rose more than 90% year over year, bringing the format onto the surface where YouTube’s advertising leverage is greatest. The company also introduced Shorts Series, which lets creators organize individual Shorts into TV-style seasons with custom thumbnails and sequential playback across TV, web, and mobile. The feature applies a streaming-service season panel to clips that run one to three minutes, engineering the autoplay flow that microdrama apps already monetize.',
        why: 'ReelShort and DramaBox built the microdrama habit inside paywalled apps; YouTube is now offering the same serialized hook on the biggest screen in the house, funded by advertising.',
        source: 'Tubefilter',
        sourceTitle: 'YouTube wants you to pump its TV watch time with microdramas',
        href: 'https://www.tubefilter.com/2026/09/24/made-on-youtube-shorts-series-microdramas/'
      },
      {
        date: 'SEP 23, 2026',
        title: 'Hollywood buys in as an owner: MACRO and MANSA to co-own a premium vertical series',
        body: 'Charles D. King’s MACRO Television Studios and MANSA Studios — the production and distribution label co-founded by David Oyelowo and Nate Parker — will jointly develop, finance, and produce an original premium vertical series. The companies will share ownership of the underlying intellectual property while splitting creative and strategic direction across development, marketing, and promotion. MANSA leads production, drawing on its growing vertical slate and TikTok distribution; MACRO brings premium scripted development, talent relationships, and a track record of commercially viable programming. The structure moves past the licensing arrangements that have defined most studio experiments with vertical drama.',
        why: 'Sharing the underlying IP puts vertical drama on a studio’s balance sheet as a franchise-grade asset it intends to own and build — a strong signal of Hollywood’s long-term commitment to the format.',
        source: 'The Quintessential Gentleman',
        sourceTitle: 'Charles D. King’s MACRO Partners With MANSA Studios on New Vertical Series',
        href: 'https://www.theqgentleman.com/post/2026-09-charles-d-kings-macro-partners-with-mansa-studios-on-new-vertical-series/'
      },
      {
        date: 'SEP 22, 2026',
        title: 'The product becomes the plot: Venmo writes its own feature into a microdrama',
        body: 'Venmo launched “The Group,” a mockumentary microdrama running on TikTok, Instagram, and YouTube Shorts and directed by Skyler Fulton. Four college students share a house, and the first episode centers on an argument about what to name their Venmo Group. It closes by asking viewers to submit a name in the comments, with the winning entry set to appear in episode two. The move goes beyond product placement: the feature is the premise, and the comment prompt turns the audience into participants Venmo can reach again.',
        why: 'When a brand makes its own product the premise and asks viewers to co-write the next episode, the microdrama becomes the campaign itself — a participation device that teaches the feature while it entertains.',
        source: 'The Branded Entertainment Brief',
        sourceTitle: 'Venmo Wrote Its App Feature Into a Microdrama',
        href: 'https://www.brandedentertainmentbrief.com/p/venmo-wrote-its-app-feature-into-a-microdrama'
      },
      {
        date: 'SEP 22, 2026',
        title: 'The bill comes due: Digiday maps microdrama’s ROI question for brands',
        body: 'Digiday’s assessment of the brand rush into microdrama is that marketers have secured the audience and are still working out whether that audience pays. Attention came easily; attribution is the unsolved half. Dentsu’s Geneva Wasserman argued that traditional view metrics can mislead and that earned media and cultural credibility may be more useful measures. The reference case is Bob’s Discount Furniture’s “Till Decor Do Us Part,” whose first season claimed 152 million views and roughly $9 million in attributable sales before returning for a second run. The caution is that formats can win attention and still fail to convert it into durable business.',
        why: 'Brand money is what lets a format scale beyond its core spenders, and that money follows proof — so the industry’s next competitive edge is measurement.',
        source: 'Digiday',
        sourceTitle: 'Marketers have bought into microdramas — but a lack of ROI might make them irrelevant',
        href: 'https://digiday.com/marketing/r-i-p-quibi-you-would-have-loved-microdramas/'
      }
    ],
    sources: 'Deadline, Tubefilter, The Quintessential Gentleman, The Branded Entertainment Brief, and Digiday. Corroborating reporting: Variety and Dork.',
    tags: ['reelshort', 'dramabox', 'tiktok', 'youtube', 'meta', 'mansa']
  },
  {
    slug: 'the-rails-were-already-there',
    title: 'The Rails Were Already There',
    editorialTitle: 'The Rails Were Already There',
    description: 'This week\'s microdrama brief: Lime Pictures brings soap-speed production, HeyRuby offers creators up to 80%, IQSTEL models carrier billing, and new US and European production lanes emerge.',
    datePublished: '2026-09-21T00:00:00Z',
    week: 'Week of September 14 - September 20, 2026',
    banner: '/blog/images/news/the-rails-were-already-there-banner-2026-w38.jpg',
    bannerAlt: 'The Rails Were Already There - Plot Party Weekly 2026 W38',
    deck: 'This week’s vertical entrants arrived with something the format’s startups had to build from zero: a soap studio’s production line, a telco’s billing relationship, a game studio’s creator tools. The advantage in microdrama is moving toward whoever already owns the machinery around the story.',
    summary: 'The advantage in microdrama is moving toward companies that already own the production, payment, creator, or distribution machinery around the story.',
    signals: [
      'Lime Pictures framed soap production as native training for vertical drama.',
      'HeyRuby.tv launched with creators keeping 70–80% of episode ticket revenue.',
      'IQSTEL modeled up to $21.6 million in annual consumer billings through carrier subscriptions.',
      'Shorts and Full Moon Artists opened a branded US production strand.',
      'Black Forest Studios unveiled Snäxx as a premium European microdrama app.'
    ],
    quickReads: [
      'Banijay’s Lime Pictures, the studio behind Hollyoaks, shipped its first vertical drama and framed soap production as native training for the format.',
      'HeyRuby.tv launched out of a video-game studio, paying creators 70–80% of ticket revenue and publishing the contract.',
      'IQSTEL put numbers to carrier-billed microdrama: an illustrative $14.4M–$21.6M in annual consumer billings at 300,000 paid subscriptions.',
      'Vertical streamer Shorts opened a branded US production strand with Charles Band’s Full Moon Artists, shooting on location in the Hamptons.',
      'Germany’s Black Forest Studios unveiled Snäxx, a “premium” European app staking a position between the US and Chinese platforms.'
    ],
    stories: [
      {
        date: 'SEP 16, 2026',
        title: 'Lime Pictures makes its first vertical drama — and calls soap the perfect training',
        body: 'Lime Pictures, the Banijay-owned producer behind “Hollyoaks” and “The Only Way Is Essex,” revealed the cast and trailer for “Revenge Is a Dish,” a 57-episode revenge romance co-produced with RoseBerry Media and now live globally on RoseBerry’s vertical app epis. The cast is led by Luke Delaney, Kharla Corley, Tamara Wall, and Jessica Paul. Lime has a second epis original, “Make Me a Match,” in production; epis carries more than 100 titles and has 25-plus originals planned for 2026. Lime frames soap and microdrama as adjacent crafts: high shooting frequency, strong hooks, heightened emotion, serialized storytelling, limited rehearsal, and large volumes of dramatic material shot fast.',
        why: 'The traditional producers best positioned for vertical may be daytime and continuing-drama shops rather than film studios, because their existing production lines already run at microdrama’s tempo and cost.',
        source: 'Banijay',
        sourceTitle: 'Lime Pictures and RoseBerry Media Launch First-of-its-Kind Vertical Co-Production With Original Vertical Drama Revenge Is a Dish',
        href: 'https://www.banijay.com/blog/2026/09/16/lime-pictures-and-roseberry-media-launch-first-of-its-kind-vertical-co-production-with-original-vertical-drama-revenge-is-a-dish/'
      },
      {
        date: 'SEP 15, 2026',
        title: 'HeyRuby.tv launches from a game studio, handing creators up to 80% of revenue',
        body: 'Real Games, an Orange County studio led by game-industry veteran David Perry, launched HeyRuby.tv on iPhone and iPad — a microdrama app built around a creator-first split. Creators keep 70% of episode ticket revenue, 80% if the content is exclusive, and 100% of fan tips. The company published its creator contract publicly. The positioning points at the YouTube, Patreon, and Substack model rather than the commissioning studios that dominate microdrama today: audiences follow creators, creators own the fan relationship, and each series monetizes directly.',
        why: 'A durable creator-owned platform would open a second structural model alongside the ReelShort playbook, one where creators hold the IP and audience while the platform takes a transaction fee.',
        source: 'HeyRuby.tv via EIN Presswire',
        sourceTitle: 'HeyRuby.tv Launches on iPhone and iPad With a Creator-First Model for Microdrama',
        href: 'https://www.einpresswire.com/article/942231897/heyruby-tv-launches-on-iphone-and-ipad-with-a-creator-first-model-for-microdrama'
      },
      {
        date: 'SEP 17, 2026',
        title: 'IQSTEL models the unit economics of selling microdrama through phone carriers',
        body: 'IQSTEL, working with Spanish-language platform IDILIO TV, published an illustrative model for distributing microdrama subscriptions through mobile operators. At a consumer price of roughly $4–$6 per month split among the carrier, content partner, and IQSTEL, the company models that 300,000 active paid monthly subscriptions would represent about $1.2M–$1.8M in monthly consumer billings, or $14.4M–$21.6M annualized, with an estimated $0.50–$1.00 monthly profit contribution per subscriber. These are company scenarios, not realized revenue. The mechanism is the point: carrier billing moves the transaction onto a mobile plan and a one-tap subscription with no credit card required.',
        why: 'If carrier billing works, distribution shifts toward partners who already own the payment relationship with the user, which changes where microdrama’s acquisition cost sits.',
        source: 'PR Newswire',
        sourceTitle: 'IQSTEL Digital Models an Illustrative $14.4 Million to $21.6 Million in Annualized Consumer Billings',
        href: 'https://www.prnewswire.com/news-releases/iqst--iqstel-digital-models-an-illustrative-14-4-million-to-21-6-million-in-annualized-consumer-billings-at-300-000-active-paid-monthly-microdrama-subscriptions-302882480.html'
      },
      {
        date: 'SEP 14, 2026',
        title: 'Shorts opens a US production strand with Charles Band’s Full Moon Artists',
        body: 'Vertical streamer Shorts teamed with Full Moon Artists, the microdrama label from cult genre producer Charles Band, on “Love in the Hamptons,” launching an FMAxShorts-branded production strand. The romance, from FMA’s Sarah Moliski and Rebecca Stoughton, begins principal photography at the end of September on location in East Hampton, New York. The move takes Shorts further into owned, branded originals produced with a named genre partner and shot in the US, beyond its licensed catalog.',
        why: 'Platforms are building repeatable, branded production lanes with established labels, which turns a one-off title into a supply pipeline the platform controls.',
        source: 'Deadline',
        sourceTitle: 'Sarah Moliski Behind Shorts Microdrama “Love In The Hamptons”',
        href: 'https://deadline.com/2026/09/sarah-moliski-love-in-hamptons-shorts-microdrama-1237099946/'
      },
      {
        date: 'SEP 15, 2026',
        title: 'Snäxx launches as a “premium” European microdrama app',
        body: 'Germany’s Black Forest Studios unveiled Snäxx, billed as Europe’s first premium microdrama platform, launching November 1 on iOS and Android. Backed by a board of media, tech, and investment executives — with actor Boris Kodjoe among its advisors — Snäxx is pitching higher-end “European creativity” and AI-supported production, and is inviting European and international producers to pitch content.',
        why: 'European entrants are trying to carve a premium, locally rooted position between the US-based English-language originals and the Chinese-built app giants, betting the market will pay for a distinct content identity.',
        source: 'Deadline',
        sourceTitle: 'Snäxx Launches As Europe’s Latest Microdrama App Player',
        href: 'https://deadline.com/2026/09/snaxx-launches-europe-microdrama-app-1237103706/'
      }
    ],
    sources: 'Banijay · Deadline · PR Newswire · HeyRuby.tv via EIN Presswire',
    tags: ['reelshort', 'youtube']
  },
  {
    slug: 'setting-up-shop',
    title: 'Setting Up Shop',
    editorialTitle: 'Setting Up Shop',
    description: 'This week\'s microdrama brief: three studios and apps open their doors, THR starts charting verticals, Idilio raises $5M, and AI reshapes production labor.',
    datePublished: '2026-09-14T00:00:00Z',
    week: 'Week of September 7 - September 13, 2026',
    banner: '/blog/images/news/setting-up-shop-banner-2026-w37.png',
    bannerAlt: 'Setting Up Shop - Plot Party Weekly 2026 W37',
    deck: 'This week the vertical business went looking for permanence: three new studios and apps opened their doors, the format landed on an industry chart for the first time, fresh capital arrived — and AI kept rewriting who does the work inside all of it.',
    summary: 'Three new studios and apps opened their doors, the format landed on an industry chart, fresh capital arrived, and AI kept rewriting the work inside it all.',
    signals: [
      'Upscale Media Films opened as a full-service microdrama studio built around owned book IP and a standing crew.',
      'LoveHit launched an app of public-domain classics shot as both vertical series and horizontal features.',
      'Mansa Studios released three original dark-romance microdramas directly through TikTok.',
      'The Hollywood Reporter began charting microdramas alongside box office, streaming, and TV ratings.',
      'Idilio raised $5 million as branded programming and AI production continued expanding the market.'
    ],
    quickReads: [
      'Upscale Media Films opens as a full-service microdrama studio, betting on owned book IP and a standing crew.',
      'LoveHit launches an app built entirely on public-domain classics — each story shot once as a vertical, once as a feature for MIPCOM.',
      'David Oyelowo and Nate Parker’s Mansa Studios plants three dark-romance series directly on TikTok.',
      'The Hollywood Reporter starts charting microdramas next to box office and streaming ratings.',
      'The same THR issue tallies the AI verticals thinning out L.A.’s post-strike microdrama crews.',
      'Capital and brands keep arriving: Colombia’s Idilio raises $5M with Katzenberg’s firm; Jamie Oliver turns a midlife crisis into a Life360 microseries.'
    ],
    stories: [
      {
        date: 'SEP 9, 2026',
        title: 'Upscale Media Films opens as a full-service microdrama studio',
        body: 'Upscale Media Films formally launched as a full-service production company for the microdrama market, led by CEO and founder Malik Davis. The model centers on controlling a portfolio of published book properties and pairing them with a standing crew that develops, casts, shoots, edits, and delivers in-house. Its first slate adapts Blake Karrington novels with Kevin Hart’s Hartbeat for the platform aTwist, and the company is in production on “Exotic Foods,” a ten-episode horror anthology built on a hybrid AI-assisted workflow.',
        why: 'Owning the IP and the crew at once turns a hit-driven business into a repeatable production line, which is what a studio looks like when it plans to stay.',
        source: 'Deadline',
        sourceTitle: 'Upscale Officially Launches As One-Stop Shop For Microdramas',
        href: 'https://deadline.com/2026/09/upscale-launches-microdrama-producer-1237072180/'
      },
      {
        date: 'SEP 10, 2026',
        title: 'LoveHit builds an app entirely from public-domain classics',
        body: 'L.A.-based LoveHit launched with five adaptations of out-of-copyright novels — “Wuthering Heights,” “Pride and Prejudice,” “Jane Eyre,” “The Great Gatsby,” and “Beauty and the Beast” — with “Dangerous Liaisons,” “The Scarlet Letter,” and “Les Misérables” in post. Each title is produced twice over: once as a vertical microseries and once as a horizontal feature, with the features going to buyers at MIPCOM in October. Academy Award nominee Eric Roberts appears in “Jane Eyre.”',
        why: 'Public-domain source material removes licensing cost and legal risk, and shooting each story as both a vertical and a feature lets one production chase two revenue markets.',
        source: 'Deadline',
        sourceTitle: 'Vertical Video Studio LoveHit Launches With Literary Classics',
        href: 'https://deadline.com/2026/09/lovehit-microdrama-literary-classic-originals-1237069378/'
      },
      {
        date: 'SEP 9, 2026',
        title: 'Mansa Studios plants three series directly on TikTok',
        body: 'David Oyelowo and Nate Parker’s Mansa Studios debuted a slate of three original dark-romance microdramas — “My Twin Sister Stole My Man,” “I Married the King of the Streets,” and “The Love Contract” — released directly through TikTok. It is the first time the studio, which is dedicated to Black stories, has launched shows on the platform, following months of collaboration.',
        why: 'Launching on TikTok trades app-install spend for an audience that is already assembled, betting distribution scale can stand in for owning the storefront.',
        source: 'Deadline',
        sourceTitle: 'David Oyelowo & Nate Parker’s Mansa Studios Debuts TikTok Microdramas',
        href: 'https://deadline.com/2026/09/david-oyelowo-nate-parker-tiktok-microdramas-mansa-studios-1237065179/'
      },
      {
        date: 'SEP 10, 2026',
        title: 'Microdramas land on The Hollywood Reporter charts',
        body: 'The Hollywood Reporter added microdramas to its industry charts, placing the format alongside box office grosses, streaming rankings, and TV ratings. The rankings draw on Owl & Co.’s verticals index; ReelShort’s AI-made “The Great and Powerful Genie” led most-watched titles worldwide for the tracked week.',
        why: 'A trade scorecard gives buyers, agents, and advertisers a shared number to point at, the kind of plumbing a category acquires once it expects to be around.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'THR Charts',
        href: 'https://www.hollywoodreporter.com/h/charts/'
      },
      {
        date: 'SEP 9, 2026',
        title: 'The same week’s THR issue counts the AI cost in L.A.',
        body: 'In its September 9 issue, The Hollywood Reporter reported that AI-generated verticals are thinning out work for the Los Angeles cast and crew who turned to microdramas after the 2023 strikes. Apps including My Muse and Inkitt Ironblood release only AI content, while DramaBox, DramaWave, and FlareFlow increasingly lean on synthetic actors and settings.',
        why: 'The human labor that made U.S. live-action verticals distinctive is the first cost AI removes, and that pressure sits directly underneath every studio opening this week.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'AI Is Deflating Hollywood’s Microdramas Scene',
        href: 'https://www.hollywoodreporter.com/business/business-news/ai-hollywood-microdramas-1236694483/'
      },
      {
        date: 'SEP 10, 2026',
        title: 'Colombia’s Idilio raises $5M, with Katzenberg’s firm in the round',
        body: 'Idilio, a Spanish-language microdrama platform led by TV host and Miss Colombia 2018 Gabriela Tafur, closed a $5 million seed round. Jeffrey Katzenberg’s investment firm participated — the same Katzenberg whose Quibi is the standard reference point for betting early on short-form vertical.',
        why: 'A targeted Spanish-language app drawing a marquee U.S. investor shows capital moving toward specific language markets rather than another all-purpose global app.',
        source: 'C21Media',
        sourceTitle: 'Colombia’s Idilio Raises US$5M To Scale Microdrama Platform',
        href: 'https://www.c21media.net/news/colombias-idilio-raises-us5m-to-scale-microdrama-platform/'
      },
      {
        date: 'SEP 10, 2026',
        title: 'Jamie Oliver turns a midlife crisis into a Life360 microdrama',
        body: 'Celebrity chef Jamie Oliver partnered with family-tracking app Life360 on “Finding Jamie,” a comedy microseries directed by Tom Kingsley and built around Oliver and his family. The Jamie Oliver Group framed it as a chance to position Oliver as a comedic performer; Life360 gets placement across his social accounts and their tens of millions of followers.',
        why: 'When a brand commissions a comedy first and a plug second, the microdrama becomes owned programming that earns attention rather than buying it.',
        source: 'The Drum',
        sourceTitle: 'How Jamie Oliver’s Midlife Crisis Became A Life360 Microdrama',
        href: 'https://www.thedrum.com/news/how-jamie-oliver-s-midlife-crisis-became-a-life360-microdrama'
      }
    ],
    sources: 'Deadline · The Hollywood Reporter · C21Media · The Drum — with reporting corroborated by The Vertical Bloom and Further&Better',
    tags: ['reelshort', 'dramabox', 'tiktok', 'mansa']
  },
  {
    slug: 'closer-to-home',
    title: 'Closer to Home',
    editorialTitle: 'Closer to Home',
    description: 'This week\'s microdrama brief: the Cubs build scripted IP, Hartbeat anchors aTwist, Mansa lands on TikTok Minis, Sweetz launches in France, and Morphic tunes AI for episodic production.',
    datePublished: '2026-09-07T00:00:00Z',
    week: 'Week of August 31 - September 6, 2026',
    banner: '/blog/images/news/closer-to-home-banner-2026-w36.png',
    bannerAlt: 'Closer to Home - Plot Party Weekly 2026 W36',
    deck: 'This week the vertical-drama build-out came home: a ballclub, a comedian’s studio, a film-star studio, a French app, and an AI pipeline each took ownership of a layer the incumbents used to supply. The competitive question is shifting from who can make a hit to who owns the machinery that makes the next hundred.',
    summary: 'A ballclub, two talent-led studios, a French app, and an AI pipeline each took ownership of a layer the incumbents used to supply.',
    signals: [
      'The Chicago Cubs produced a 17-episode Wrigley Field rom-com for their own TikTok.',
      'Kevin Hart’s Hartbeat committed more than 20 original microseries to aTwist.',
      'Mansa Studios premiered original microdramas directly on TikTok Minis.',
      'France’s Sweetz launched with more than €1 million in seed funding.',
      'Morphic says episode-tuned AI workflows can cut repetitive production work by up to 70%.'
    ],
    quickReads: [
      'The Chicago Cubs became the first MLB team to build original scripted IP, dropping a 17-episode Wrigley Field rom-com on their own TikTok.',
      'Kevin Hart’s Hartbeat committed 20-plus original microseries to aTwist, the US vertical platform that went live September 3.',
      'David Oyelowo and Nate Parker’s Mansa Studios premiered originals directly on TikTok Minis.',
      'France’s Sweetz launched on iOS with an over-€1 million seed round, joining a European field that now includes Shorts, Dramyx, and Tattle TV.',
      'San Francisco’s Morphic says episode-tuned AI workflows cut repetitive microdrama production work by up to 70%.'
    ],
    stories: [
      {
        date: 'AUG 31, 2026 · PREMIERES SEP 4',
        title: 'The Chicago Cubs put a scripted rom-com on their own TikTok',
        body: 'The Cubs announced “Nine Innings to Love,” a 17-episode rom-com set across a single game in the Wrigley Field bleachers, making them the first MLB team to produce original scripted IP. Ava, a romance writer in a slump, and David, a love-shy seatmate, meet in the stands and have until the final out to find him a summer fling. The series was made in-house by Cubs Productions, directed by Adam Sobel with support from Coyote Sun Productions, and distributed on the team’s official TikTok account rather than through a microdrama app.',
        why: 'A franchise that already owns a stadium, a fanbase, and a TikTok following can stand up a scripted series at close to zero distribution cost, which puts vertical within reach of any brand sitting on an audience it has not monetized this way.',
        source: 'Variety',
        sourceTitle: 'Chicago Cubs: Rom-Com Series “Nine Innings to Love” Set',
        href: 'https://variety.com/2026/digital/news/chicago-cubs-rom-com-series-nine-innings-to-love-1236847079/'
      },
      {
        date: 'SEP 2-3, 2026',
        title: 'Kevin Hart’s Hartbeat commits 20-plus microseries as aTwist launches',
        body: 'aTwist, a new US vertical-video service from TV veterans Jana Winograde, Susan Rovner, and Lloyd Braun, went live September 3 with a first slate spanning comedy, drama, unscripted, horror, and romance. Kevin Hart’s Hartbeat became the exclusive home of its vertical originals, lining up more than 20 microseries, including comedy under its LOL banner and adaptations of Blake Karrington’s bestselling books produced with Upscale Productions.',
        why: 'A 20-title commitment from a marquee comedy brand gives a brand-new platform the one thing capital cannot buy quickly — a reason for audiences to show up — and signals that premium talent will now anchor US-built platforms directly.',
        source: 'Deadline',
        sourceTitle: 'Kevin Hart’s Hartbeat To House Vertical Originals On aTwist',
        href: 'https://deadline.com/2026/09/kevin-hart-hartbeat-atwist-vertical-originals-microdrama-1237049649/'
      },
      {
        date: 'SEP 3-4, 2026',
        title: 'Mansa Studios brings its originals to TikTok Minis',
        body: 'David Oyelowo and Nate Parker’s Mansa Studios, the Black-led, mobile-first studio launched during Black History Month with a 10-series slate, premiered original microdramas on TikTok Minis under a co-distribution partnership, including “I Married the King of the Streets” and “My Twin Sister Stole My Life.” The casting pairs recognizable names, Serayah McNeill and former NFL running back Thomas Q. Jones, with emerging leads Nadia Adelay and Lawrence H. Robinson.',
        why: 'Distributing on TikTok Minis lets a studio build discovery on borrowed reach while keeping ownership of the IP, a model that rewards studios with a distinct creative point of view.',
        source: 'Deadline',
        sourceTitle: 'David Oyelowo & Nate Parker’s Mansa Studios Debuts TikTok Microdramas',
        href: 'https://deadline.com/2026/09/david-oyelowo-nate-parker-tiktok-microdramas-mansa-studios-1237065179/'
      },
      {
        date: 'SEP 4, 2026',
        title: 'France’s Sweetz launches with a European backer roster',
        body: 'French AI studio Nation and mobile app publisher Kovalee launched Sweetz, a microdrama app, moving from a summer beta into full iOS release and closing a seed round of over €1 million, about US$1.1 million. The backers are all European media and audiovisual players: M6 Group, Briskpace Unlimited, The Originals Group, Duo Productions, and AT Prod. Sweetz runs on a hybrid model that pairs a consumer app with an AI-and-hybrid production pipeline, drawing on Nation’s AI production work and Kovalee’s app-publishing experience, and joins a widening European field alongside France’s Shorts, Spain’s Dramyx, and the UK’s Tattle TV.',
        why: 'European capital, European IP, local-language production, and a European app operator now sit inside one company, which is the shape a regional industry takes once local players own every layer instead of licensing the format in.',
        source: 'C21Media',
        sourceTitle: 'Nation, Kovalee launch French microdrama app Sweetz with $1.1m funding',
        href: 'https://www.c21media.net/news/nation-kovalee-launch-french-microdrama-app-sweetz-with-1-1m-funding/'
      },
      {
        date: 'AUG 31, 2026',
        title: 'Morphic says episodic AI workflows cut production busywork by up to 70%',
        body: 'San Francisco AI-video platform Morphic published production benchmarks for microdrama, saying that building project-specific AI pipelines for a series can reduce repetitive manual work by up to 70% while holding character and visual consistency across a season. The company frames the problem around scale: a season can run 60 to 100 episodes, and even as generation speeds up, downstream steps stay manual, including keeping a character’s face consistent, realigning visual style, re-entering generation settings, regenerating shots, and preparing outputs. Morphic’s approach turns those settings into reusable workflows rather than starting each shot fresh; it adds that internal customer data shows roughly 20% less wasted credit usage on average.',
        why: 'As the hard problem moves from generating one good shot to holding a character steady across 100 episodes, the AI platforms that win will be the ones that make episodic production repeatable.',
        source: 'PR Newswire',
        sourceTitle: 'Morphic Cuts Microdrama Production Busywork by Up to 70% While Ensuring Series Consistency',
        href: 'https://www.prnewswire.com/news-releases/morphic-cuts-microdrama-production-busywork-by-up-to-70-while-ensuring-series-consistency-302864955.html'
      }
    ],
    tags: ['tiktok', 'mansa']
  },
  {
    slug: 'the-cost-of-an-audience',
    title: 'The Cost of an Audience',
    editorialTitle: 'The Cost of an Audience',
    description: 'This week\'s microdrama brief: Owl & Co prices the $150B vertical economy, ReelShort\'s acquisition bill hits 73%, and platforms borrow audiences and stars.',
    datePublished: '2026-08-31T00:00:00Z',
    week: 'Week of August 24 - August 30, 2026',
    banner: '/blog/images/news/cost-of-an-audience-banner-2026-w35.png',
    bannerAlt: 'The Cost of an Audience - Plot Party Weekly 2026 W35',
    deck: 'A single report finally priced vertical drama’s real problem: the apps that define the category are barely 3% of a $150 billion market, and the category leader spends 73 cents of every revenue dollar buying an audience it struggles to keep. Every other move this week was a company shopping for a cheaper way in.',
    summary: 'Vertical drama’s defining expense is attention. This week, companies found cheaper audiences through platforms, interaction, advertisers, and stars.',
    signals: [
      'Owl & Co valued vertical media outside China at $150 billion for 2026.',
      'Dedicated microdrama apps account for under 3% of the vertical economy.',
      'ReelShort spends roughly 73% of revenue on user acquisition.',
      'Vidio gives ReelShort an established Indonesian subscriber base.',
      'Character.AI, a dedicated upfront, and Hollywood stars offer new audience paths.'
    ],
    quickReads: [
      'Owl & Co’s first Vertical Economy Report sizes vertical media outside China at $150 billion for 2026 — and puts dedicated microdrama apps at under 3% of it.',
      'The same report shows ReelShort spending roughly 73% of revenue on user acquisition, the clearest public number yet on what attention actually costs.',
      'ReelShort sidesteps that cost in Indonesia, loading 200-plus titles onto Vidio’s existing subscriber base from September 1.',
      'Character.AI reports 40% of adult viewers who finish its “Last Summer” microdrama open a character chat, and over 10% pay past the free episodes.',
      'COL Group, VIRTUE Asia and V47 give the format its first dedicated ad upfront, set for Singapore in October.',
      'James Franco, Jesse Tyler Ferguson and Taye Diggs bring built-in fanbases to Shortical, aTwist and Microhouse — audiences the apps would otherwise pay to find.'
    ],
    stories: [
      {
        date: 'AUG 24, 2026',
        title: 'Owl & Co prices the whole category: $150 billion, and microdrama apps are 3% of it',
        body: 'Owl & Company’s first Vertical Economy Report, covered by Variety and Forbes this week, values vertical video revenue outside China at $150 billion for 2026, a 42% increase year over year. Advertising accounts for $131 billion of that total; consumer payments contribute $10 billion and shopping take rates $9 billion. Meta, ByteDance and YouTube together capture 94% of the market. Dedicated microdrama apps make up roughly $4 billion, under 3% of the total, split across nearly 2,000 apps competing worldwide. The report also puts a number on the cost of staying in that race: ReelShort, the leading app by revenue, spends about 73% of revenue on user acquisition.',
        why: 'The report reframes the microdrama business as a customer-acquisition problem more than a content one, and it explains why nearly every deal this week routed around the cost of buying an audience.',
        source: 'Forbes',
        sourceTitle: 'Three Companies Take 94% Of A $150 Billion Vertical Market',
        href: 'https://www.forbes.com/sites/maureenkerr/2026/08/25/three-companies-take-94-of-a-150-billion-vertical-market/'
      },
      {
        date: 'AUG 26, 2026',
        title: 'ReelShort rents Indonesia’s audience through Vidio',
        body: 'ReelShort struck its first Indonesian platform deal, placing more than 200 catalogue titles on local streamer Vidio beginning September 1, with co-productions alongside Indonesian production houses to follow. The titles span romance, billionaire romance, fantasy and family drama, offered with Indonesian dubbing and subtitles. ReelShort holds an estimated 29% of global short-form drama revenue, per Media Partners Asia. Instead of acquiring Indonesian users one install at a time, ReelShort is placing its library in front of Vidio’s paying subscriber base and sharing an audience Vidio already built.',
        why: 'For a platform whose economics are defined by acquisition cost, distributing through an established local subscriber base is a way to grow without paying retail for every new viewer.',
        source: 'Deadline',
        sourceTitle: 'ReelShort Strikes Microdrama Deal With Indonesian Streamer Vidio For 200 Catalogue Titles & Co-Production Of New Shows',
        href: 'https://deadline.com/2026/08/reelshort-microdrama-vidio-indonesia-1237050682/'
      },
      {
        date: 'AUG 27, 2026',
        title: 'Character.AI reports fans paying to stay inside the story',
        body: 'Character.AI published one-month results for (c.ai) series, its studio-made microdrama slate. Its standout title, the romance anime “Last Summer,” makes the first six episodes free; of viewers who reached episode seven, more than 10% paid to continue. The interactive thesis shows up in what happens after the finale: more than 40% of over-18 users who finished the series opened a character chat or browsed cast profiles, and 25% of those who started chatting came back for multiple sessions. Character.AI said its next series will lean further into anime and add interactive episodes where viewers make choices along the way.',
        why: 'The funnel here runs from episode to character relationship to repeat chat, a retention-and-payment path that operates on different mechanics than the pay-per-episode model most microdrama apps rely on.',
        source: 'Character.AI',
        sourceTitle: 'One Month of (c.ai) series: The Microdrama Ends, The Story Doesn’t',
        href: 'https://blog.character.ai/cai-series-one-month-in/'
      },
      {
        date: 'AUG 27, 2026',
        title: 'The format gets its first ad upfront',
        body: 'COL Group, VIRTUE Asia and V47 Entertainment launched “Inside Microdramas,” billed as the first upfront event dedicated to microdramas and vertical entertainment, scheduled for Singapore on October 27. The program gathers brand, platform and technology executives around panels, project previews and one-on-one partnership meetings, extending a partnership the three announced in June to expand branded microdrama across Southeast Asia. An upfront is the ritual by which television converts audiences into committed ad budgets ahead of a season. Building one for microdrama signals its backers want brands buying the format the way they buy TV.',
        why: 'A dedicated upfront moves microdrama toward the advertising infrastructure of mainstream television — the same $131 billion ad pool Owl & Co says dominates vertical media revenue.',
        source: 'Variety',
        sourceTitle: 'COL Group, Virtue Asia and V47 Entertainment Launch Inside Microdramas, Vertical Entertainment Upfront',
        href: 'https://variety.com/2026/tv/news/col-group-virtue-asia-v47-inside-microdramas-upfront-1236842771/'
      },
      {
        date: 'AUG 29, 2026',
        title: 'Hollywood lends the format its audiences',
        body: 'A TechCrunch survey of talent entering microdramas captured how established names are arriving with audiences attached. James Franco stars in “Love, Lies & Frank” on Shortical, among the first microseries produced under SAG-AFTRA’s new verticals agreement for low-budget vertical work. Jesse Tyler Ferguson is developing the musical comedy “Theater Kids Vs. Zombies” for aTwist; Taye Diggs stars in a CandyJar series and has launched his own platform, Microhouse Films; and Kim Kardashian has invested in GammaTime alongside Kris Jenner. US microdrama revenue is projected at roughly $1.5 billion for 2026, per Omdia.',
        why: 'Star power functions as an acquisition channel here, importing a ready audience into a business where finding viewers is the largest cost.',
        source: 'TechCrunch',
        sourceTitle: 'Hollywood celebs are getting into microdrama apps',
        href: 'https://techcrunch.com/2026/08/29/hollywood-celebs-are-getting-into-microdrama-apps/'
      }
    ],
    sources: 'Forbes · Variety · MediaPost · Deadline · TechCrunch · Character.AI · Realscreen',
    tags: ['reelshort', 'youtube', 'meta', 'sag-aftra', 'market-data']
  },
  {
    slug: 'the-ownership-turn',
    title: 'The Ownership Turn',
    editorialTitle: 'The Ownership Turn',
    description: 'This week\'s microdrama brief: Webtoon adapts its own IP, Reuters marks vertical as Hollywood\'s growth engine, VertiCon builds a fan circuit, and new genre bets widen the format.',
    datePublished: '2026-08-24T00:00:00Z',
    week: 'Week of August 17 - August 23, 2026',
    banner: '/blog/images/news/ownership-turn-banner-2026-w34.png',
    bannerAlt: 'The Ownership Turn - Plot Party Weekly 2026 W34',
    deck: 'Vertical drama started stocking its own shelf this week: Webtoon turned owned webcomics into live-action, the format minted its own awards in Culver City, and Reuters scored microdrama as the growth line in a shrinking Hollywood. The category is beginning to own the IP, genres, and fan rituals that feed it.',
    summary: 'Webtoon stocks its own shelf as vertical builds its own genres, fans, awards, and growth story.',
    signals: [
      'Webtoon adapted six owned webcomics into its first live-action Short Dramas.',
      'Reuters framed microdrama as Hollywood’s rare growth engine.',
      'US revenue is projected near $2 billion in 2027, according to Omdia.',
      'VertiCon and the Verties built a dedicated fan-and-awards weekend.',
      'FlareFlow and Shorts pushed vertical into fantasy, action, and supernatural stories.'
    ],
    quickReads: [
      'Webtoon adapted six WEBTOON Originals into its first live-action Short Dramas, using proven stories and built-in readership to launch the slate.',
      'Reuters put US microdrama revenue at roughly $1.5 billion in 2026 and nearly $2 billion in 2027, citing Omdia.',
      'VertiCon and the fan-voted Verties Awards gave vertical filmmakers and audiences a convention-and-awards weekend of their own in Los Angeles.',
      'FlareFlow and Shorts launched a four-title co-production slate spanning fantasy, action, supernatural, and revenge stories.',
      'The common thread: vertical is sourcing more of its own IP, fans, genres, and recognition infrastructure.'
    ],
    stories: [
      {
        date: 'AUG 17, 2026 · US / FRANCE',
        title: 'Webtoon turns its own webcomics into live-action verticals',
        body: 'Webtoon Entertainment launched a limited slate of six WEBTOON Originals as live-action Short Dramas, the company’s first move into live-action content. Each series runs 40 to 50 episodes of roughly one to two minutes. The opening titles include Love Bites, drawn from the webcomic adaptation of the Wattpad novel Bite Me, and Maybe Meant to Be, based on a webcomic with more than 650 million views. Several episodes stream free before a Coin-based pay-per-episode wall begins. At launch, the Short Dramas are available on Webtoon’s English- and French-language platforms.',
        why: 'Webtoon is adapting stories and a readership it already controls, turning a catalogue it already monetizes into a second format it can own end to end.',
        source: 'Variety',
        sourceTitle: 'Webtoon Entertainment Dives Into Vertical Shorts, Setting “Love Bites” and “Maybe Meant to Be” as Microdramas',
        href: 'https://variety.com/2026/tv/news/webtoon-entertainment-microdramas-love-bites-short-dramas-1236836293/'
      },
      {
        date: 'AUG 18, 2026 · US',
        title: 'Reuters scores microdrama as Hollywood’s growth engine',
        body: 'A widely syndicated Reuters feature framed microdrama as potentially the only expanding corner of a contracting Hollywood. Citing Omdia, the report put US revenue at roughly $1.5 billion in 2026 and nearly $2 billion in 2027, while the US monthly audience more than doubled from 26 million in 2024 to 66 million in 2025. It traced how legacy players are moving into the format as they chase audiences trained on TikTok-native storytelling.',
        why: 'When the mainstream business wire runs vertical’s numbers as Hollywood’s rare growth story, microdrama has moved from trade curiosity to a line item general-assignment editors track.',
        source: 'Reuters via Daily Maverick',
        sourceTitle: 'Microdramas Boom in a Shrinking Hollywood as Studios Chase a TikTok Audience',
        href: 'https://www.dailymaverick.co.za/article/2026-08-18-microdramas-boom-in-a-shrinking-hollywood-as-studios-chase-a-tiktok-audience/'
      },
      {
        date: 'AUG 21–23, 2026 · CULVER CITY',
        title: 'VertiCon and the Verties give the format its own awards weekend',
        body: 'VertiCon 2026 ran August 21–23 at the Hilton Los Angeles Culver City with actor panels, fan Q&As, autographs, photo opportunities, and meet-and-greets. Its centerpiece, the Verties Awards on Saturday, August 22, used an industry-nominated and fan-decided structure to recognize vertical films and the people making them. The second annual convention puts creators, performers, and audiences inside a calendar event built specifically around the format rather than attaching vertical programming to a broader entertainment conference.',
        why: 'A fan convention and homegrown awards show give vertical its own recognition circuit and fan rituals, on a timeline the industry sets itself.',
        source: 'VertiCon / Beemer Wolf Productions',
        sourceTitle: 'VertiCon 2026 — Convention & The Verties Awards',
        href: 'https://www.verticonbwp.com/'
      },
      {
        date: 'AUG 21, 2026 · INTERNATIONAL',
        title: 'FlareFlow and Shorts widen the genre map past billionaire romance',
        body: 'Singapore-based FlareFlow, owned by COL Group, and Europe’s Shorts began rolling out a four-title co-production slate weekly from August 21. The projects span fantasy, action, supernatural, and revenge storytelling while retaining the hook-led pacing associated with vertical drama. The partners positioned the deal as a test of whether the format can support larger worlds and a broader genre mix. It is Shorts’ first multi-project co-production of this kind.',
        why: 'The competitive lever is shifting from title volume toward genre range, as platforms test whether audiences trained on billionaire romance will follow vertical into heightened worlds.',
        source: 'Deadline',
        sourceTitle: 'FlareFlow & Europe’s Shorts Strike Four-Title Microdrama Pact',
        href: 'https://deadline.com/2026/08/flareflow-shorts-microdrama-deal-1237044053/'
      }
    ],
    sources: 'Variety, Webtoon Entertainment, Reuters via Daily Maverick, Omdia, VertiCon / Beemer Wolf Productions, The Verties, and Deadline.',
    tags: ['tiktok', 'market-data']
  },
  {
    slug: 'building-permits',
    title: 'Building Permits',
    editorialTitle: 'Building Permits',
    description: 'This week\'s microdrama brief: Y+X signs 50-plus authors, vertical gets a dedicated trade market, a creator-owned studio launches, and a union-backed star vehicle rules out AI performances.',
    datePublished: '2026-08-17T00:00:00Z',
    week: 'Week of August 10 - August 16, 2026',
    banner: '/blog/images/news/building-permits-banner-2026-w33-v2.png',
    bannerAlt: 'Building Permits - Plot Party Weekly 2026 W33',
    deck: 'Vertical drama spent this week buying land: a trade market with its own Vegas floor, a fifty-author IP pipeline, a creator-owned studio, and a union contract with a movie star’s name on it. The format is taking on the fixed costs of a real industry.',
    summary: 'Vertical spent the week buying land: a trade market, a fifty-author IP pipeline, a creator-owned studio, and a union-backed star vehicle.',
    signals: [
      'Y+X signed more than 50 authors and put six book properties into development.',
      'LumiView moved its first premium vertical releases to a beta rollout this fall.',
      'Vertical business convened its first dedicated trade market in Las Vegas.',
      'Sachin Kumar launched a creator-owned studio for BIPOC vertical stories.',
      'James Franco entered microdrama under SAG-AFTRA’s Verticals Agreement.'
    ],
    quickReads: [
      'Y+X Entertainment signed more than 50 authors and screenwriters into its LumiCreator network, with six book properties already in vertical development for LumiView.',
      'Tosca Lee’s Demon is being adapted as a premium vertical series in South Korea; LumiView’s first releases now land as a beta rollout this fall.',
      'The Vertical Microdrama Market ran August 13–16 at the SAHARA in Las Vegas — the sector’s first dedicated trade market, with the Vertical Shorts Festival staged inside it.',
      'Los Angeles creator Sachin Kumar launched Prema Creative Co., a studio built to tell and distribute BIPOC stories, opening with the 14-part comedy Typecast.',
      'James Franco headlined Love, Lies & Frank on Shortical — among the first titles under SAG-AFTRA’s Verticals Agreement, made with no AI performances or digital replicas.'
    ],
    stories: [
      {
        date: 'AUG 11, 2026 · US / INTERNATIONAL',
        title: 'Y+X signs 50-plus authors and starts treating vertical as an IP incubator',
        body: 'Y+X Entertainment announced that its LumiCreator network has taken on more than 50 authors and screenwriters, including several New York Times bestselling writers, to build the content base for LumiView, its forthcoming premium vertical platform. Six properties are already in development as premium vertical adaptations: Tosca Lee’s Demon, Kathy Tyers’ Firebird, Christy Barritt’s Hidden Currents with Fear Not Productions, Lorie Langdon’s Doon, Candace Kade’s Enhanced, and Sara Ella’s The Wonderland Trials. Demon is in production in South Korea under a Korean filmmaker the company did not name. Founder and CEO Vivian Yin framed the network as a long-term partnership structure that preserves each story’s identity and can extend properties into publishing, gaming, merchandising, and live experiences. LumiView, originally pointed toward an August launch, now says its first releases will arrive in a beta rollout this fall.',
        why: 'If the IP-first thesis holds, the scarce asset in vertical shifts from user-acquisition budget to signed authors — and Y+X spent this week accumulating the latter.',
        source: 'Señal News',
        sourceTitle: 'Y+X Entertainment Expands LumiCreator Network to Strengthen LumiView’s Global IP Strategy',
        href: 'https://senalnews.com/en/content/yx-entertainment-expands-lumicreator-network-to-strengthen-lumiviews-global-ip-strategy'
      },
      {
        date: 'AUG 13–16, 2026 · LAS VEGAS',
        title: 'The format convenes its own market in Las Vegas',
        body: 'The Vertical Microdrama Market ran August 13–16 at the SAHARA Las Vegas, presented by Magnificent Motion Picture Works. Its program covered the full transactional stack: platforms and distributors, producers and showrunners, financiers, writers and IP owners, casting and talent agencies, post-production vendors, AI and production-technology companies, project pitches, acquisitions, workshops, and panels. The Vertical Shorts Festival screened as a component of the market. Organizers position VMM as vertical’s answer to the American Film Market and as the first large-scale marketplace dedicated exclusively to the format. A first edition does not carry AFM’s scale, but the venue shift is real: vertical business that previously rented space inside broader film, television, and creator conferences now has a room and calendar slot of its own.',
        why: 'A sector gets its own market when its transactions stop fitting on someone else’s floor — and vertical’s deal-making now has a dedicated venue.',
        source: 'Eventbrite',
        sourceTitle: 'Vertical Microdrama Market (VMM) 2026 Las Vegas',
        href: 'https://www.eventbrite.com/e/vertical-microdrama-market-vmm-2026-las-vegas-tickets-1988025380429'
      },
      {
        date: 'AUG 10, 2026 · US',
        title: 'A creator with an audience builds the studio instead of pitching one',
        body: 'Los Angeles creator Sachin Kumar, who posts as SCKACHI, launched Prema Creative Co. with Typecast, a 14-part vertical comedy rolling out two episodes weekly from September 7. The series follows a fictionalized version of Kumar — an Indian-American actor navigating Hollywood as he confronts typecasting, ambition, and identity — with Grayson Shapiro making his directorial debut. Kumar has positioned the company as a studio built to tell and distribute BIPOC stories while giving that talent creative control and ownership. Instead of moving from platform to production company to paid acquisition, Kumar starts with an audience he already has, develops the IP inside his own company, and releases serialized vertical episodes directly to social feeds.',
        why: 'This is a second supply route into vertical, and it runs entirely outside the apps — the audience, the IP, and the distribution all sit with the creator.',
        source: 'Deadline',
        sourceTitle: 'L.A. Creator Sachin Kumar Launches Prema Creative Co. With Vertical Comedy Series About Indian-American Actor in Hollywood',
        href: 'https://deadline.com/2026/08/sachin-kumar-typecast-vertical-video-company-launch-1237030140/'
      },
      {
        date: 'AUG 12, 2026 · US',
        title: 'James Franco headlines a vertical title under a union agreement, with AI ruled out',
        body: 'James Franco stars in Love, Lies & Frank on Shortical, playing the CEO of a high-powered ad agency contending with criminal and supernatural threats while an ambitious employee reignites a forbidden romance with his stepbrother. He shares the screen with established microdrama leads Eric Guilmette and Neela Jolene. Eric Wang Schwager directs from a script by Melissa Lynn Moore; Knockout Shorts produced with Peter Gold of Gold Films. The title is among the first microdramas made under SAG-AFTRA’s Verticals Agreement, moving the format’s labor terms onto a standing contract. The production also states that no AI-generated performances or digital replicas were used.',
        why: 'A named film actor working under a union agreement with AI performance explicitly excluded gives premium vertical a concrete case for treating human casting as a product feature.',
        source: 'Variety',
        sourceTitle: 'James Franco Stars in Love, Lies & Frank Microdrama on Shortical',
        href: 'https://variety.com/2026/tv/news/james-franco-microdrama-love-lies-frank-shortical-1236832770/'
      }
    ],
    sources: 'Señal News · Deadline · Variety · Michael Fairman TV · TheWrap · Eventbrite · Vertical Shorts Festival',
    tags: ['sag-aftra']
  },
  {
    slug: 'the-second-season-economy',
    title: 'The Second-Season Economy',
    editorialTitle: 'The Second-Season Economy',
    description: 'This week\'s microdrama brief: Disney opens its vault to TikTok creators, ReelShort nears $1.05B and profitability, book franchises deepen, and returning audiences reshape vertical.',
    datePublished: '2026-08-10T00:00:00Z',
    week: 'Week of August 3 - August 9, 2026',
    banner: '/blog/images/news/second-season-economy-banner-2026-w32.png',
    bannerAlt: 'The Second-Season Economy - Plot Party Weekly 2026 W32',
    deck: 'Vertical already proved people will watch. This week it started proving they’ll come back — and the returning viewer, not the viral one, is suddenly what everyone is underwriting.',
    summary: 'Vertical proved people will watch. Now returning viewers — not viral ones — are becoming the metric everyone is underwriting.',
    signals: [
      'Disney opened its library to TikTok creators and routed the output back into Disney+.',
      'ReelShort is tracking toward $1.05 billion and its first profit at scale.',
      'A third Cora Reilly adaptation gave vertical its first real book franchise.',
      'Fallon’s debut microdrama drew 20 million views and teased a second season.',
      'Six of eight new ViX and Globoplay romance orders were microdramas.'
    ],
    quickReads: [
      'Disney handed its library to TikTok creators and pointed the output back into its own feed — fandom as a renewable content supply.',
      'ReelShort is on track for $1.05B and its first profit, and the margin came from routing around the app-store toll booth.',
      'The same company turned a mafia-romance novel series into its third adaptation — vertical’s first real book franchise.',
      'Fallon’s microdrama did 20 million views in a week and ended on “To Be Continued.” Late night just found a growth channel.',
      'In Latin America, six of eight new romance orders from ViX and Globoplay were microdramas. The telenovela habit is doing the onboarding.'
    ],
    stories: [
      {
        date: 'AUG 5, 2026',
        title: 'Disney lends out the vault — and takes the output back',
        body: 'Disney and TikTok struck a first-of-its-kind global content-sharing deal: opted-in creators get licensed access to assets from hundreds of films and series across Disney, Pixar, Marvel, Star Wars, and FX, and the videos they make live in two places — on TikTok and inside Verts, the vertical feed Disney+ launched in March. A Creator Ambassador Program formalizes the pipeline. The US pilot lands first, with other markets to follow.',
        why: 'The scarce asset in vertical is continuous supply. Disney just found a way to rent it from its own audience and keep the fandom loop closed inside its app.',
        source: 'Variety',
        sourceTitle: 'Disney, TikTok Strike Content-Sharing Deal Aimed at Boosting Short-Form Programming on Disney+',
        href: 'https://variety.com/2026/tv/news/disney-tiktok-content-sharing-deal-short-form-video-1236828069/'
      },
      {
        date: 'AUG 6, 2026',
        title: 'ReelShort’s billion-dollar year — and the toll booth it stopped paying',
        body: 'Media Partners Asia projects ReelShort will post $1.05 billion in revenue in 2026, up 34%, and swing from a roughly $12 million net loss in 2025 to about $40 million net profit and $63 million EBITDA — the format’s first profit at real scale. The revenue curve is steep and short: $97 million in 2023, $400 million in 2024, and $785 million in 2025, with $1.4 billion and $1.7 billion forecast for 2027 and 2028. Outside China, MPA sizes the microdrama market at $3.6 billion this year, reaching $9.5 billion by 2031. Marketing is forecast to fall from 55% of revenue in 2025 to 44% by 2028, with direct billing, telecom-bundled acquisition, recognizable franchises, and faster creative testing driving the shift.',
        why: 'Vertical’s unit economics were leased. The first profitable operator at scale is the one that bought its own distribution instead of renting it by the install.',
        source: 'Variety',
        sourceTitle: 'ReelShort on Track for $1.05 Billion Revenue, First Profit at Scale in 2026, Media Partners Asia Report Finds',
        href: 'https://variety.com/2026/tv/news/reelshort-1-billion-revenue-profit-2026-mpa-1236828885/'
      },
      {
        date: 'AUG 5, 2026',
        title: 'A mafia-romance novel becomes vertical’s first real book franchise',
        body: 'ReelShort set Bound by Duty, adapted from Cora Reilly’s Born in Blood Mafia Chronicles, for an August 13 release, starring Casey Schryer and Chase Mattson. It is the third title the platform has pulled from the same series: Bound by Honor has topped 423 million views, and Bound by Love has cleared 70 million since May.',
        why: 'When the sequel is the business model, catalog depth beats hit rate — and platforms start competing for series rights, not scripts.',
        source: 'Deadline',
        sourceTitle: 'Cora Reilly’s “Bound by Duty” Set As ReelShort Mafia Microdrama',
        href: 'https://deadline.com/2026/08/reelshort-adapts-bound-by-duty-cora-reilly-born-in-blood-1237018397/'
      },
      {
        date: 'AUG 4, 2026',
        title: '20 million views in a week, and a “To Be Continued”',
        body: 'Before airing the final two installments of Who Billionaire? Me Billionaire, Jimmy Fallon announced that the first eight episodes of The Tonight Show’s debut microdrama had drawn more than 20 million views in a single week. The finale closed on a “To Be Continued” card; Fallon has hinted at a second season. The series ran across the show’s social accounts and Peacock’s microdrama section.',
        why: 'Microdrama’s most useful role for legacy TV may not be a new revenue line at all — it is the cheapest audience-acquisition channel a broadcast brand currently owns.',
        source: 'LateNighter',
        sourceTitle: 'Fallon Says “Tonight Show” Microdrama Drew 20 Million Views, Teases 2nd Season',
        href: 'https://latenighter.com/news/fallon-microdrama-second-season/'
      },
      {
        date: 'AUG 3, 2026',
        title: 'Latin America’s commissioners quietly went vertical',
        body: 'New Ampere Analysis data shows romance became Latin America’s most-commissioned scripted genre in the first half of 2026, at 30% of orders — up from fifth place a year earlier, with commissions more than doubling to 25 new first-run shows against an overall scripted market that contracted 13%. The pointed detail: ViX and Globoplay each ordered four romance titles, and six of those eight were microdramas. ViX now runs a dedicated short-form section called MicrO.',
        why: 'Overseas growth is no longer a synonym for English-language US titles. Spanish-language vertical is becoming its own commissioning lane — and it inherited its audience instead of buying it.',
        source: 'Señal News',
        sourceTitle: 'Romance Becomes Latin America’s Top Scripted TV Genre as Microdramas Drive New Growth',
        href: 'https://senalnews.com/en/data/romance-becomes-latin-americas-top-scripted-tv-genre-as-microdramas-drive-new-growth'
      }
    ],
    sources: 'Variety · Deadline · LateNighter · Señal News (Ampere Analysis) · The Walt Disney Company · Media Partners Asia',
    tags: ['reelshort', 'tiktok', 'nbcuniversal', 'market-data']
  },
  {
    slug: 'the-retrofit-economy',
    title: 'The Retrofit Economy',
    editorialTitle: 'The Retrofit Economy',
    description: 'This week\'s microdrama brief: HBO Max retrofits its catalog for vertical, late-night produces original microdrama, brands fund their own shows, and SLL goes global through GoodShort.',
    datePublished: '2026-08-03T00:00:00Z',
    week: 'Week of July 27 - August 2, 2026',
    banner: '/blog/images/news/retrofit-economy-banner-2026-w31.png',
    bannerAlt: 'The Retrofit Economy - Plot Party Weekly 2026 W31',
    deck: 'The format war is over; the retrofit has begun — this week the incumbents fed vertical with what they already owned: catalogs, star benches, ad budgets, and K-drama pipelines.',
    summary: 'The format war is over; the retrofit has begun — incumbents are feeding vertical with catalogs, stars, ad budgets, and K-drama pipelines.',
    signals: [
      'HBO Max retrofitted its catalog into an AI-curated vertical feed.',
      'Fallon’s Tonight Show produced its own microdrama and beat The Daily Show to air.',
      'Omdia found iPhone viewers spend about 40% more per week than Android viewers.',
      'Blink49 and Co-op treated branded vertical as a durable business line and campaign format.',
      'Korea’s SLL shipped a vertical-native original worldwide through GoodShort.',
      'The Verge declared the vertical format war over.'
    ],
    quickReads: [
      'HBO Max became the last major US streamer to go vertical, retrofitting its catalog into an AI-curated feed of clips it already owned.',
      'Late-night got there first on originals: Fallon’s Tonight Show produced its own microdrama with its own stars and beat The Daily Show to air.',
      'Omdia put a number on the wallet: iPhone viewers spend about 40% more per week than Android viewers, making device and geography real UA variables.',
      'Brands stopped buying placement and started producing the show: Blink49 built a branded-vertical business line, while Co-op turned a four-part microdrama into its ad campaign.',
      'Korea’s SLL used GoodShort as a pure distribution pipe — a legacy drama studio shipping vertical-native content straight to a global app.',
      'The Verge stopped hedging and called the format war over; the fight has moved to who owns the attention.'
    ],
    stories: [
      {
        date: 'JUL 28, 2026',
        title: 'HBO Max bolts a vertical, AI-curated feed onto its catalog',
        body: 'Warner Bros. Discovery shipped two mobile discovery features on the same day: HBO Max Shorts, a TikTok-style vertical feed, and Ask HBO Max, a conversational search tool. The Shorts feed is testing with select US iOS users — and none of it is original vertical drama. The clips are trailers, bonus material, and “iconic scenes” pulled from the existing library by an in-house AI that reads scene-level metadata; human editors pick which to verticalize. The feed exists to funnel viewers back into a full-length title — the same logic Netflix runs with its Clips feed.',
        why: 'The last holdout streamer converting does not validate vertical drama — it validates vertical as interface. The strategic move was retrofitting a decade of 16:9 library into a scrollable, AI-ranked feed. For anyone selling original vertical to the majors, the competitor is now the streamer’s own back catalog, re-cut by a model for free.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'HBO Max Dips Toe Into Vertical Video With “HBO Max Shorts”',
        href: 'https://www.hollywoodreporter.com/tv/tv-news/hbo-max-shorts-vertical-video-new-ai-driven-features-1236658099/'
      },
      {
        date: 'JUL 27, 2026',
        title: 'Fallon’s Tonight Show produces its own microdrama — and beats The Daily Show to air',
        body: 'The Tonight Show Starring Jimmy Fallon debuted “Who Billionaire? Me Billionaire.,” a satirical vertical soap whose first two episodes aired in the July 27 broadcast before rolling out to the show’s socials and Peacock. Written by head writer A.D. Miles, it stars Fallon as an entitled billionaire, John Stamos as a mysterious outsider, and short-drama regulars including Kasey Esser and Delaney Rowe. It is billed as the first US late-night brand to produce and premiere its own microdrama in-house, and it edged out The Daily Show’s previously announced entry to air first.',
        why: 'Legacy TV is extending into vertical, treating microdrama as spin-off inventory for the IP and stars it already owns. The genre choice is just as telling: comedy and parody, a deliberate step away from the CEO, werewolf, and revenge tropes that fill the apps. The real test ahead is whether the format can carry an incumbent’s own comedic voice, not only the category’s house style.',
        source: 'BroadwayWorld',
        sourceTitle: 'The Tonight Show to Debut Microdrama “Who Billionaire? Me Billionaire.”',
        href: 'https://www.broadwayworld.com/bwwtv/article/THE-TONIGHT-SHOW-to-Debut-Microdrama-WHO-BILLIONAIRE-ME-BILLIONAIRE-20260728'
      },
      {
        date: 'JUL 28, 2026',
        title: 'Omdia: iPhone viewers spend about 40% more on microdramas than Android',
        body: 'New Omdia consumer research, fielded in April 2026 and paired with Sensor Tower data, finds iPhone users spend about $14 per week on microdrama apps versus roughly $10 for Android. Usage rates in the US are now close across platforms — about 9% of iPhone and 10% of Android users tried a microdrama app in the prior three months — with payer share around 69% on iOS and 68% on Android. In Germany, payer share drops to 49% and 44%.',
        why: 'User-acquisition math cannot be run on install cost alone. Device, region, payment behavior, and lifetime value are becoming the variables that matter. In the US, iOS usage roughly matches Android’s while spend per user runs higher — which reshapes where the paid-UA dollars should point.',
        source: 'Advanced Television',
        sourceTitle: 'Research: iPhone users watched 40% more Microdramas than Android',
        href: 'https://www.advanced-television.com/2026/07/28/research-iphone-users-watched-40-more-microdramas-than-android/'
      },
      {
        date: 'JUL 27, 2026 · US / CANADA',
        title: 'Blink49 folds branded vertical into a single business line',
        body: 'Blink49 Studios promoted Tara Long to lead a new Studio Ventures unit spanning unscripted, vertical video, brand-funded entertainment, and its Creator Studios arm. The company flagged that its brand-studio microdrama “Murder at the Mansion” is being built with Uber Eats. The project itself was announced earlier; the July 27 news is structural — Blink49 putting brand investment, digital content, vertical production, and commercial partnerships under one roof.',
        why: 'Like Co-op below, this signals microdrama being packaged as a durable branded-entertainment product line with its own org chart. Production companies are building permanent teams around brand-funded verticals — a sign the money expects recurring business here.',
        source: 'Deadline',
        sourceTitle: 'Tara Long Promoted At Blink49 Studios To Oversee New Ventures',
        href: 'https://deadline.com/2026/07/tara-long-blink49-studios-studio-ventures-1237002959/'
      },
      {
        date: 'JUL 29, 2026',
        title: 'The UK’s Co-op turns a microdrama into the ad campaign',
        body: 'Grocery retailer Co-op, with Carat UK and Platform Media, launched “Pop to Co-op,” a four-part comedy microdrama — its first use of the format for marketing. Starring comedian Jake Bhardwaj and running across TikTok, Instagram, Facebook, and YouTube Shorts, each episode starts as a mundane convenience run and escalates into hyperbolic comedy. Notably, earned attention is the strategic objective, with paid media used only to fuel participation.',
        why: 'This is not product placement inside a microdrama app — it is a brand making the microdrama the campaign’s core asset. A second Western model is taking shape alongside the app economy: brand-funded, distributed free on social, and measured through reach and engagement.',
        source: 'dentsu',
        sourceTitle: 'Co-op, Carat UK and Platform Media bring the microdrama trend to grocery retail with “Pop to Co-op”',
        href: 'https://www.dentsu.com/uk/en/media-and-investors/coop-carat-uk-and-platform-media-bring-the-microdrama-trend-to-grocery-retail'
      },
      {
        date: 'JUL 30, 2026',
        title: 'Korea’s SLL enters global microdrama through GoodShort',
        body: 'Major Korean studio SLL unveiled its first original microdrama, “Code Name: Villain Stepmom,” with global app GoodShort — 60 episodes at about 90 seconds each, live worldwide on GoodShort since July 22 and pushed to trade press July 30. The fantasy premise follows a former agent reincarnated as a villainous stepmother inside a 1980s drama.',
        why: 'Asian long-form studios are starting to treat international microdrama apps as standalone distribution channels. For Western platforms, that means more content built directly for global short-drama audiences, carrying K-drama production values and East Asian web-novel setups — sharpening the supply side of the market.',
        source: 'Señal News',
        sourceTitle: 'SLL steps into short-form market with global micro-drama debut “Code Name: Villain Stepmom”',
        href: 'https://senalnews.com/en/content/sll-steps-into-short-form-market-with-global-micro-drama-debut-code-name-villain-stepmom'
      },
      {
        date: 'JUL 29–30, 2026',
        title: 'The Verge stops hedging: “the vertical video takeover is here”',
        body: 'In a column tying the week’s threads together, The Verge argued TikTok’s vertical format has spread across YouTube, Instagram, streaming, and effectively every major platform as products converge on mobile-first viewing. Its framing is blunt: the format war is decided; what is left is the fight over who owns the audience once they are there.',
        why: 'Once mainstream tech press treats vertical as settled infrastructure, the narrative window shifts. The question is no longer whether audiences will accept vertical, but who captures the attention now that everyone has a feed — reframing every 2026 pitch around distribution and attention.',
        source: 'The Verge',
        sourceTitle: 'The vertical video takeover is here',
        href: 'https://www.theverge.com/column/970756/vertical-video-tiktok-youtube-instagram-streaming-facebook'
      }
    ],
    sources: 'The Hollywood Reporter · Warner Bros. Discovery Pressroom · BroadwayWorld · LateNighter · Omdia via Advanced Television and Señal News · Deadline · Variety · dentsu · Prolific North · FormatBiz · The Verge · The Vertical Bloom (Open Gardens)',
    tags: ['tiktok', 'youtube', 'netflix', 'nbcuniversal', 'meta', 'market-data']
  },
  {
    slug: 'casting-the-supplier-economy',
    title: 'Casting the Supplier Economy',
    editorialTitle: 'Casting the Supplier Economy',
    description: 'This week\'s microdrama brief: BuzzFeed taps muVpix for 100 titles, vertTV launches with Hollywood talent, The Daily Show goes vertical, and new audience data shows the demand gap.',
    datePublished: '2026-07-27T00:00:00Z',
    week: 'Week of July 20 - July 26, 2026',
    banner: '/blog/images/news/casting-supplier-economy-banner-2026-w30.png',
    bannerAlt: 'Casting the Supplier Economy - Plot Party Weekly 2026 W30',
    deck: 'Vertical drama’s fight was never whether it works but who gets cast to build it. This week, four companies spent a single afternoon supplier-shopping instead of arguing the case.',
    summary: 'Vertical drama’s fight was never whether it works but who gets cast to build it. This week, four companies went supplier-shopping.',
    signals: [
      'Four vertical launches and deals landed in a single 24-hour window.',
      'BuzzFeed handed muVpix a 100-title, two-year slate built for shoppable vertical drama.',
      'vertTV opened with 200+ titles, recognizable talent, and a subscription pitch.',
      'The Daily Show is making a phone-native satire soap.',
      'Holywater and Owl & Co published the first report on who actually watches microdramas.'
    ],
    quickReads: [
      'Four vertical launches and deals landed in a single 24-hour window — Hollywood’s most concentrated microdrama land-grab yet.',
      'BuzzFeed handed muVpix a 100-title, two-year slate — built for shoppable, not just bingeable.',
      'vertTV opened with 200+ titles and a Fuller House reunion, pitching stars and a subscription over coin-unlock.',
      'The Daily Show is making a phone-native satire soap — legacy comedy treating vertical as a lane, not a stunt.',
      'The first audience report landed: 30% male, younger, and sitting inside a $150B market where dedicated apps are still only about $4B.'
    ],
    stories: [
      {
        date: 'JUL 22, 2026',
        title: 'BuzzFeed casts muVpix to build 100 titles',
        body: 'BuzzFeed Studios struck a two-year pact with muVpix, the vertical studio founded by producer John Lewis, to produce 100-plus microdrama titles with a cross-platform strategy spanning TikTok, Reels, YouTube Shorts, FAST/CTV, and the muVpix Originals app. The slate covers original IP, reimagined classics, and shoppable formats, opening in August with Romeo & Juliet, Reimagined, which transplants the feud into modern-day LA’s criminal underworld. BuzzFeed had quietly made 25-plus microseries in the prior 18 months; this is the scale-up.',
        why: 'BuzzFeed did not build a studio — it cast one. Renting muVpix’s production muscle to point its own audience-and-commerce machine at vertical is the template for the whole week: the valuable move is choosing a supplier, not becoming one.',
        source: 'Deadline',
        sourceTitle: 'BuzzFeed Studios & MuVpix Set 100-Title Microdrama Production Pact, Starting With “Romeo & Juliet, Reimagined”',
        href: 'https://deadline.com/2026/07/buzzfeed-studios-muvpix-microdrama-romeo-juliet-reimagined-1237000057/'
      },
      {
        date: 'JUL 22, 2026',
        title: 'vertTV wants to be prestige, not coin-unlock',
        body: 'Hollywood veterans Jeffrey Schenck, Barry Barnholtz, and Peter Sullivan debuted vertTV, a subscription mobile platform that launched with more than 200 exclusive titles and a flagship series reuniting Fuller House stars Jodie Sweetin, John Brotherton, and Marla Sokoloff. Schenck framed it as applying a traditional television network mindset to 9:16 so micro-series finally receive the star power and creative respect they deserve; Barnholtz called it the natural progression from home video to streaming to vertical.',
        why: 'vertTV’s bet is that the winning supplier sells respectability — recognizable talent and a flat subscription — rather than the cheapest unlock-by-unlock funnel. It is an attempt to put a quality ceiling on a category built on quantity.',
        source: 'IBTimes',
        sourceTitle: 'Microdrama Mania Hits Hollywood as Four New Studios and Deals Launch in a Single Day',
        href: 'https://www.ibtimes.co.uk/hollywood-embraces-vertical-microdrama-four-major-launches-1810121'
      },
      {
        date: 'JUL 22, 2026',
        title: 'Scripted-TV producers stand up a studio built only for shorts',
        body: 'Producers Alon Shtruzman and Scott Einbinder launched New Short Media, a studio devoted entirely to micro-storytelling, alongside their 5X Media banner, with director Gev Miron and writer-producer Russell Rothberg on development. It landed the same day as the BuzzFeed pact and the vertTV launch — a cluster IBTimes fairly dubbed “Microdrama Mania.”',
        why: 'When established showrunners launch a whole company to be a vertical vendor, supply-side credibility has become the scarce asset. Coincidence does not schedule itself three times before lunch — these players are all reacting to the same signal: the concept is proven, so the race is now to be the supplier someone big casts next.',
        source: 'IBTimes',
        sourceTitle: 'Microdrama Mania Hits Hollywood as Four New Studios and Deals Launch in a Single Day',
        href: 'https://www.ibtimes.co.uk/hollywood-embraces-vertical-microdrama-four-major-launches-1810121'
      },
      {
        date: 'JUL 21, 2026',
        title: 'The Daily Show goes phone-native',
        body: 'Comedy Central’s late-night franchise announced its first vertical microdrama: a serialized White House satire soap with the gloriously overlong title The Daily Show Presents: Two Billionaires Fight to Dominate the Country… And My Heart! It is shot vertically and told in short, cliffhanger-heavy episodes designed for phones.',
        why: 'Legacy comedy is treating vertical as a distribution lane, not a stunt. When an established TV brand ports its voice into 9:16 as branded satire, the format has stopped being a place unknowns go to churn and started being real estate incumbents want to occupy.',
        source: 'WDC News 6',
        sourceTitle: 'The Daily Show is making its first vertical microdrama',
        href: 'https://wdcnews6.com/the-daily-show-is-making-its-first-vertical-microdrama/'
      },
      {
        date: 'JUL 23, 2026',
        title: 'The demand was always there — now there is a report to prove it',
        body: 'Holywater Tech and management consultancy Owl & Co published The State of Microdrama 2026, the first industry report to profile the vertical-series audience, built on My Drama and My Muse product data plus a May survey of 2,737 users. Headline numbers: the 2026 vertical-video economy outside China is pegged at $150B, up 41% year over year, of which dedicated microdrama apps are only about $4B; the male share of My Drama’s monthly users jumped from 1.1% to 30.3% in seven quarters, and viewers aged 22–27 nearly tripled their share.',
        why: 'This is the casting brief the whole market will quote. A $150B pie where purpose-built apps are barely $4B tells you the audience already exists across every vertical feed — the apps did not create it, they are racing for a slice of it. The demand is proven and enormous, the supply is still tiny, and everyone can see the gap. That gap is exactly why this week looked like a land-grab.',
        source: 'Deadline',
        sourceTitle: 'Microdrama Audiences Getting Younger & More Male, Holywater Tech Report Finds',
        href: 'https://deadline.com/2026/07/microdrama-report-holywater-audience-younger-male-1237001059/'
      }
    ],
    sources: 'Deadline · IBTimes · WDC News 6 · TheWrap · GlobeNewswire',
    tags: ['tiktok', 'youtube', 'holywater']
  },
  {
    slug: 'borrowed-audience',
    title: 'The Borrowed Audience',
    editorialTitle: 'The Borrowed Audience',
    description: 'This week\'s microdrama brief: WWE enters vertical with ReelShort, RoseBerry launches epis with premium TV libraries, and Netflix extends Good Mythical Morning without moving it off YouTube.',
    datePublished: '2026-07-20T00:00:00Z',
    week: 'Week of July 13 - July 19, 2026',
    banner: '/blog/images/news/borrowed-audience-banner-2026-w29.png',
    bannerAlt: 'The Borrowed Audience - Plot Party Weekly 2026 W29',
    deck: 'Vertical drama’s biggest cost was never production. It was attention. This week, four companies decided to lease it instead.',
    summary: 'Vertical drama’s biggest cost was never production. It was attention. This week, four companies decided to lease it instead.',
    signals: [
      'WWE walked into vertical with ReelShort, bringing wrestling fandom to the format.',
      'RoseBerry launched epis with 100+ premium vertical titles, mostly adapted from major TV libraries.',
      'BBC and Channel 4 formats were reworked for phones through an AI-assisted verticalization pipeline.',
      'Netflix took Good Mythical Morning same-day with YouTube.',
      'China signaled the next market fight: synthetic volume, tighter curation, and new ways to allocate risk.'
    ],
    quickReads: [
      'WWE walked into vertical with ReelShort, bringing Drew McIntyre, Joe Hendry and Jacob Fatu to an original live-action series.',
      'RoseBerry launched epis with 100+ premium vertical titles, most adapted from major TV libraries.',
      'BBC and Channel 4 formats were reworked for phones through an AI-assisted verticalization pipeline.',
      'Netflix took Good Mythical Morning same-day with YouTube, extending the franchise without removing it from its native platform.',
      'China signaled the next market fight: synthetic volume, tighter curation and new ways to allocate risk.'
    ],
    stories: [
      {
        date: 'JUL 14, 2026',
        title: 'WWE x ReelShort: the format goes looking for men',
        body: 'Vertical drama has skewed decisively female since the format found its footing. This week the biggest platform in the category signed the most reliably male fandom in American entertainment: WWE. ReelShort is producing an original live-action vertical series starring Drew McIntyre and Joe Hendry, with SmackDown’s Jacob Fatu, alongside microdrama regulars Marc Herrmann and Chase Mattson. Production starts next month, with a premiere planned for later this year.',
        why: 'This is the second time ReelShort has gone hunting for male viewers after American Sniper: The Last Round, which makes it a strategy rather than an experiment. WWE is unusually well chosen because pro wrestling already speaks the language vertical drama wants: episodic betrayal, returns, cliffhangers and an audience trained to come back next week.',
        source: 'The Hollywood Reporter',
        sourceTitle: 'WWE Gets Into Microdramas With ReelShort Collaboration',
        href: 'https://www.hollywoodreporter.com/business/business-news/wwe-microdramas-reelshort-collaboration-1236647005/'
      },
      {
        date: 'JUL 14, 2026',
        title: 'RoseBerry launches epis: 100+ titles, five library partners, day one',
        body: 'RoseBerry Media launched epis globally across the App Store, Google Play and mobile web with more than 100 titles spanning true crime, drama, reality, dating, factual and documentary. The service opens with content agreements from A+E Global Media, All3Media International, Banijay Rights, Cineflix Rights and Fremantle, plus more than 25 original vertical productions planned for 2026.',
        why: 'The catalogue is four-to-one borrowed. epis is not a studio licensing content to fill gaps; it is a new distribution window for other people’s libraries, with an originals slate attached as proof of intent. Premium TV IP is being treated like mobile inventory.',
        source: 'Advanced Television',
        sourceTitle: 'RoseBerry launches epis vertical streaming service',
        href: 'https://www.advanced-television.com/2026/07/14/roseberry-launches-epis-vertical-streaming-service/'
      },
      {
        date: 'JUL 14, 2026',
        title: 'BBC and Channel 4 formats get reversioned for vertical',
        body: 'Among epis’s adapted titles are Sexy Beasts, the BBC3 and Netflix dating format from All3Media’s Lion Television; You Can’t Kill Me, adapted from Fremantle’s Channel 4 true-crime series The Fall: Skydive Murder; and House in Flames, a vertical take on the Fremantle-produced Channel 5 thriller Heat, starring Danny Dyer. RoseBerry says its verticalization process combines human editorial with AI-enabled reframing, graphics, music, sound design, localization, metadata and QA.',
        why: 'The interesting asset here is not the shows. It is the pipeline. A repeatable reversioning process turns dormant format libraries into phone-native inventory, which means the supply of borrowable audiences is far larger than the supply of buildable ones.',
        source: 'Deadline',
        sourceTitle: 'BBC And Channel 4 Shows Repurposed For RoseBerry Media’s Epis',
        href: 'https://deadline.com/2026/07/epis-vertical-video-bbc-channel-4-series-1236980652/'
      },
      {
        date: 'JUL 17, 2026',
        title: 'Good Mythical Morning goes same-day to Netflix',
        body: 'Rhett McLaughlin and Link Neal announced a three-show partnership with Netflix. Starting September 7, the same day Good Mythical Morning premieres its thirtieth season, new episodes of GMM, Mythical Kitchen and Last Meals will arrive on Netflix the same day they publish on YouTube.',
        why: 'Netflix did not pull the franchise behind the wall. Creator-to-streamer deals used to mean migration; this one means extension. The audience stays where it is and the platform comes to it, borrowing attention without removing the original habit loop.',
        source: 'Decider',
        sourceTitle: 'When Will Good Mythical Morning Be On Netflix?',
        href: 'https://decider.com/2026/07/15/good-mythical-morning-netflix-deal/'
      },
      {
        date: 'JUL 17, 2026',
        title: 'The China read: volume stops being the constraint',
        body: 'China spent the week doing two things worth watching from the West. Hongguo is now publishing around 2,000 AI-animated shorts a day, roughly twenty times its live-action output. At the same time, the country’s two biggest short-drama platforms moved in opposite directions on who absorbs risk: Hongguo scrapped guaranteed minimums in favor of direct platform investment with revenue share from the first dollar, while Douyin added a tiered guarantee system that grades writers and scripts more like credit ratings.',
        why: 'Once volume stops being the constraint, competition moves to curation and risk allocation. That is the wall the Western market is walking toward at speed, and it explains why YouTube spent the same week talking about throttling low-quality repetitive AI content while epis bet that curated beats infinite.',
        source: 'LMTW',
        sourceTitle: 'Short drama updates, July 11-17',
        href: 'https://lmtw.com/'
      }
    ],
    sources: 'Advanced Television · Deadline · C21Media · The Hollywood Reporter · WWE Corporate · The Verge · Open Gardens · YouTube Official Blog · LMTW',
    tags: ['reelshort', 'youtube', 'netflix']
  },
  {
    slug: 'vertical-learns-to-talk-back',
    title: 'Vertical Learns to Talk Back',
    editorialTitle: 'Vertical Learns to Talk Back',
    description: 'This week\'s microdrama brief: Character.AI launches interactive vertical shows, prestige talent moves into AI-assisted short drama, and vertical becomes a third audiovisual language.',
    datePublished: '2026-07-13T00:00:00Z',
    week: 'Week of July 6 – July 12, 2026',
    banner: '/blog/images/news/vertical-talks-back-banner.webp',
    bannerAlt: 'Vertical Talks Back - Plot Party Weekly 2026 W28',
    deck: 'The week short drama stopped defending its existence and started rewriting the rules: AI characters that answer back, prestige talent chasing an HBO of vertical, and Variety finally calling it a language.',
    summary: 'AI characters that answer back, prestige talent chasing an HBO of vertical, and Variety finally calling short drama a language.',
    signals: [
      'Character.AI shipped AI-animated vertical shows with post-episode character chat.',
      'Variety framed vertical as a third audiovisual language.',
      'Netflix is losing attention to TikTok, YouTube, and microdrama apps.',
      'Prestige-TV producers are pitching a premium, AI-assisted vertical tier.'
    ],
    quickReads: [
      'Character.AI shipped microdramas whose characters talk back — the first format that turns a swipe into a conversation.',
      'Variety crowned vertical a third audiovisual language, and named seven major players discussing it on earnings calls.',
      'TechCrunch says Netflix’s binge era is fading — with microdrama named as the thing eating the minutes.',
      'Prestige-TV producers are building a premium, AI-assisted tier and calling it the HBO of vertical.',
      'A bidding war broke out over a Black gay Haitian family drama — the catalog is widening well past billionaire romance.'
    ],
    stories: [
      {
        date: 'JUL 9, 2026',
        title: 'Character.AI’s shows talk back',
        body: 'Character.AI launched c.ai Series — a slate of AI-animated verticals including romance, horror, and survival thriller formats. Each title runs roughly ten sub-two-minute episodes, with the final two behind a paywall. The hook: after an episode, viewers 18+ can chat with, interrogate, or roleplay with the show’s characters.',
        why: 'It is the first microdrama product to fuse passive viewing with interactive AI companionship — a retention model the coin-unlock apps structurally cannot copy. Once the swipe becomes a conversation, watch time stops being the only metric that matters.',
        source: 'Variety',
        sourceTitle: 'Character.AI introduces suite of micro-series',
        href: 'https://variety.com/2026/digital/news/character-ai-introduces-suite-of-microseries-1236804864/'
      },
      {
        date: 'JUL 6, 2026',
        title: 'Netflix invented the binge. Now it’s losing the minutes.',
        body: 'A TechCrunch piece — off a Bloomberg report that Netflix viewers increasingly quit shows before Season 2 — argues the binge era is fading as Netflix now competes with TikTok, YouTube, and microdrama apps.',
        why: 'When mainstream tech press frames vertical as a structural threat to Big Streaming — not a curiosity — the narrative tailwind is real, and it is pointed at the incumbents.',
        source: 'TechCrunch',
        sourceTitle: 'Netflix invented binge-watching. Now it may have outgrown it.',
        href: 'https://techcrunch.com/2026/07/06/netflix-invented-binge-watching-now-it-may-have-outgrown-it/'
      },
      {
        date: 'JUL 8–9, 2026',
        title: 'Prestige talent wants to build the HBO of vertical',
        body: 'Tommy Harper — an EP on Wednesday and producer of Beetlejuice Beetlejuice — told Deadline he wants his AI-powered platform VeYou to become the HBO of vertical, teaming with Rivr Films on Rival Hearts.',
        why: 'Prestige-TV pedigree plus AI tooling is the emerging pitch for a premium tier in a format still known for churn and volume — an attempt to put a quality ceiling on a category built on quantity.',
        source: 'Deadline',
        sourceTitle: 'Tommy Harper Wants AI-Powered VeYou “To Become The HBO Of Vertical”',
        href: 'https://deadline.com/2026/07/tommy-harper-wants-ai-powered-veyou-become-hbo-of-vertical-1236969589/'
      },
      {
        date: 'JUL 7, 2026',
        title: 'A bidding war over a story the format usually ignores',
        body: 'Creator-first platform Inverted won E.J. Joseph’s Orevwa — a Black gay vertical drama about a young Haitian man caring for his ailing grandmother who forms an unexpected bond with a nursing instructor — after a competitive bidding process.',
        why: 'A bidding war over an identity-driven, underserved-audience story — on creator-friendly terms — is evidence the content mix is broadening well past the billionaire-CEO default as the field crowds.',
        source: 'Deadline',
        sourceTitle: 'Microdrama Platform Inverted Lands E.J. Joseph’s Series Orevwa',
        href: 'https://deadline.com/2026/07/inverted-microdrama-orevwa-ej-joseph-1236975655/'
      },
      {
        date: 'JUL 11, 2026',
        title: 'The engine room: China’s 60-second machine goes bolder',
        body: 'A Globe and Mail feature, syndicated by ChinaTechNews, profiles the Chinese production machine still powering the boom — casting directors juggling 200+ actors, premium titles wrapping in about a week, and increasingly bold plotlines as domestic competition intensifies.',
        why: 'The Western legitimacy story runs on a Chinese supply chain of speed, volume, and talent. Every prestige ambition above is still competing with — and often sourcing from — this engine.',
        source: 'ChinaTechNews / The Globe and Mail',
        sourceTitle: 'China’s microdramas go big with racy plot lines, one 60-second episode at a time',
        href: 'https://www.chinatechnews.com/2026/07/11/125342-chinas-microdramas-go-big-with-racy-plot-lines-one-60-second-episode-at-a-time'
      }
    ],
    sources: 'TechCrunch · Variety · Deadline · Business Report · ChinaTechNews / The Globe and Mail',
    tags: ['tiktok', 'youtube', 'netflix']
  }
]

export function newsIssueUrl(slug: string): string {
  return `${NEWS_URL}/${slug}`
}

export function newsTopicUrl(tag: string): string {
  return `${NEWS_URL}/topic/${tag}`
}

export function findNewsIssue(slug: string): NewsIssue | undefined {
  return newsIssues.find(issue => issue.slug === slug)
}

/** `older` is the previous issue, `newer` the next one. */
export function adjacentNewsIssues(slug: string): { older?: NewsIssue; newer?: NewsIssue } {
  const index = newsIssues.findIndex(issue => issue.slug === slug)
  return { older: newsIssues[index + 1], newer: index > 0 ? newsIssues[index - 1] : undefined }
}

/** Production Kit CTA on the issue page: the main site's Studio deep link with the template.
 * The click is also reported as the `news_cta_click` event. The newsletter email builds its
 * own link with utm_source=newsletter. */
export function productionKitHref(issueSlug: string, kit: NewsProductionKit): string {
  const params = new URLSearchParams({
    template: kit.templateSlug,
    utm_source: 'news_page',
    utm_medium: 'web',
    utm_campaign: issueSlug
  })
  return `/studio?${params}`
}

/** "The 30-Second Scroll" items. Newer issues may only fill `signals`. */
export function scrollItems(issue: NewsIssue): string[] {
  return issue.quickReads.length ? issue.quickReads : issue.signals
}

export function newsIssuesForTopic(tag: string): NewsIssue[] {
  return newsIssues.filter(issue => issue.tags.includes(tag))
}

/** Topics with at least one issue, in registry order. */
export function activeNewsTopics(): Array<NewsTopic & { tag: string; count: number }> {
  return Object.entries(newsTopics)
    .map(([tag, topic]) => ({ tag, ...topic, count: newsIssuesForTopic(tag).length }))
    .filter(topic => topic.count > 0)
}

export function validateNewsIssues(): void {
  const slugs = new Set<string>()
  for (const issue of newsIssues) {
    const where = `news issue "${issue.slug}"`
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(issue.slug)) throw new Error(`${where}: slug must be kebab-case`)
    if (slugs.has(issue.slug)) throw new Error(`${where}: duplicate slug`)
    slugs.add(issue.slug)
    for (const field of ['title', 'editorialTitle', 'description', 'deck', 'banner', 'bannerAlt'] as const) {
      if (!issue[field]?.trim()) throw new Error(`${where}: missing ${field}`)
    }
    for (const field of ['datePublished', 'dateModified'] as const) {
      const value = issue[field]
      if (value && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
        throw new Error(`${where}: ${field} must be ISO 8601 with a timezone`)
      }
    }
    for (const tag of issue.tags) {
      if (!newsTopics[tag]) throw new Error(`${where}: unknown tag "${tag}" (add it to newsTopics)`)
    }
    if (!scrollItems(issue).length) throw new Error(`${where}: quickReads and signals are both empty`)
    const kit = issue.productionKit
    if (kit) {
      for (const field of ['badge', 'title', 'description', 'ctaText', 'templateSlug'] as const) {
        if (!kit[field]?.trim()) throw new Error(`${where}: productionKit.${field} is missing`)
      }
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(kit.templateSlug)) throw new Error(`${where}: productionKit.templateSlug must be kebab-case`)
    }
  }
  const dates = newsIssues.map(issue => Date.parse(issue.datePublished))
  if (dates.some((date, i) => i > 0 && date > dates[i - 1])) throw new Error('newsIssues must be ordered newest first')
}
