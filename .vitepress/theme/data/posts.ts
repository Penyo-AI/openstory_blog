import { data as covers } from './covers.data'
import { appUrl } from './site'

export type BlogRelatedLink = {
  label: string
  href: string
}

export type BlogPostItem = {
  slug: string
  title: string
  description: string
  publishedAt: string
  author: string
  role: string
  coverImage: string
  tags: string[]
  readingTime: number
  featured: boolean
  relatedLinks?: BlogRelatedLink[]
}

const postDetails: Omit<BlogPostItem, 'coverImage'>[] = [
  {"slug": "2026-ai-short-drama-production-benchmark-report-model-tests-costs-licensing", "title": "2026 AI Short Drama Production Benchmark Report: Real Unedited Model Tests, Workflows & Show Licensing", "description": "2026 AI short drama production benchmark by Plot Party: 8 unedited video model tests, 9:16 season workflows, 40-lang dubbing & 48 ready-made shows to license.", "publishedAt": "2026-12-30", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Guides"], "readingTime": 6, "featured": false},
  {"slug": "best-ai-short-drama-and-microdrama-generators-2026-studio-benchmark", "title": "Best AI Short Drama & Microdrama Generators in 2026: Studio Comparison and Video Model Tests", "description": "Compare Plot Party, Higgsfield, Morphic, YouArt, Pexo, Xelta & Pippit by workflow, and watch unedited first takes from five video models tested on Plot Party.", "publishedAt": "2026-12-28", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Comparisons"], "readingTime": 4, "featured": false},
  {"slug": "higgsfield-short-drama-studio-popcorn-vs-plot-party-2026", "title": "Higgsfield Short Drama Studio & Popcorn vs. Plot Party: Which AI Microdrama Studio Fits Full-Series Production in 2026?", "description": "Compare Higgsfield Short Drama Studio, Popcorn & Cinema Studio against Plot Party’s 13-model canvas (Seedance 2.6, Kling 4.5, Muse Video 2) & 40-lang dub.", "publishedAt": "2026-12-21", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["AI Video", "Models", "Microdrama"], "readingTime": 4, "featured": false},
  {"slug": "how-to-make-viral-ai-microdramas-for-x-tiktok-reelshort-2026", "title": "How to Make Viral AI Microdramas for X, TikTok & ReelShort in 2026 (Complete Plot Party Studio Playbook)", "description": "Step-by-step 2026 playbook to produce viral 9:16 AI microdramas and microdrama ads on Plot Party with Seedance 2.6, Kling 4.5, Muse Video 2 & 40-lang dub.", "publishedAt": "2026-12-21", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Screenwriting", "Microdrama", "AI Workflow"], "readingTime": 4, "featured": false},
  {"slug": "seedance-2-6-4k-30s-ai-video-vs-kling-4-5-muse-video-2-2026", "title": "ByteDance Seedance 2.6 Online: Up to 4K, 50 References and Video Editing", "description": "Generate 4–30s video at up to 4K on Plot Party with Seedance 2.6. Use up to 50 references in omni mode, set first and last frames, or edit and extend clips.", "publishedAt": "2026-12-19", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["AI Video", "Models", "Microdrama"], "readingTime": 4, "featured": false},
  {"slug": "meta-muse-video-2-online-guide-20-image-5-audio-references-video-editing-2026", "title": "Meta Muse Video 2 on Plot Party: 20-Image Reference Locking, Video-to-Video Editing & Clip Continuation (2026 Guide)", "description": "Learn how to use Meta Muse Video 2 on Plot Party for 4–30s AI video generation, 20-image + 5-audio reference locking, video-to-video editing, and drama shots.", "publishedAt": "2026-12-18", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["AI Video", "Models", "Microdrama"], "readingTime": 4, "featured": false},
  {"slug": "open-source-ai-screenplay-skills-claude-code-cursor-microdrama-2026", "title": "Open-Source AI Screenplay & Script Breakdown Skills: From Logline to 9:16 Microdrama Shot Lists (2026)", "description": "Turn rough story ideas into 9:16 microdrama scripts, asset bibles, and shot prompts with Plot Party's open-source Agent Skills for Claude Code and Cursor.", "publishedAt": "2026-12-18", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Screenwriting", "Microdrama", "AI Workflow"], "readingTime": 4, "featured": false},
  {"slug": "best-ai-dubbing-tools-2026-40-language-bgm-preserving-lip-sync", "title": "Best AI Dubbing Tools in 2026: Audio Dubbing & Lip-Sync Compared", "description": "Compare the best AI dubbing platforms in 2026 for video localization, lip-sync & BGM preservation. See how Plot Party dubs full series into 40 languages.", "publishedAt": "2026-12-17", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["AI Dubbing", "Localization", "Microdrama"], "readingTime": 3, "featured": false},
  {"slug": "best-higgsfield-alternative-2026-multi-model-ai-drama-studio", "title": "Best Higgsfield Alternative in 2026: Multi-Model AI Drama Studio & 4K Canvas Compared", "description": "Looking for a Higgsfield alternative or competitor in 2026? Compare Plot Party vs Higgsfield for 13-model canvas, Kling 4.5, Seedance 2.5 4K & 3D sets.", "publishedAt": "2026-12-17", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["AI Video", "Comparison", "Microdrama"], "readingTime": 3, "featured": false},
  {"slug": "where-to-license-ready-made-vertical-microdramas-pricing-rights-2026", "title": "Where to License Ready-Made Vertical Microdramas in 2026: Pricing, Rights & Buyer Checklist", "description": "Need finished 9:16 vertical dramas for your streaming app or social channel? Compare licensing models, rights checks & Plot Party's catalog from $1,000.", "publishedAt": "2026-12-16", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Industry & Data"], "readingTime": 3, "featured": false},
  {"slug": "build-vs-buy-license-completed-vertical-microdramas-from-1000-2026", "title": "Build vs. Buy: Why Vertical Drama Apps License Completed Series From $1,000 Before Shooting Originals", "description": "Should your vertical drama platform shoot originals or license ready-made series first? Compare costs, launch speed & hybrid AI strategies on Plot Party.", "publishedAt": "2026-12-16", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Microdrama & Localization"], "readingTime": 3, "featured": false},
  {"slug": "kling-4-5-preview-45-second-ai-video-480p-draft-mode-plot-party-2026", "title": "Kling 4.5 on Plot Party: 45-Second 1080p AI Video, 480p Draft Mode & Multi-Model Canvas Workflow (2026)", "description": "Try Kling 4.5 online on Plot Party: 3–45s single-pass 1080p video, native audio, start/end frames & cheap 480p drafts inside a 13-model AI video studio.", "publishedAt": "2026-12-16", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Models & MCP"], "readingTime": 3, "featured": false},
  {"slug": "kling-4-5-vs-pixverse-v7-vs-seedance-2-5-vs-happywan-prime-2026", "title": "Kling 4.5 vs PixVerse V7 vs Seedance 2.5 vs HappyWan Prime: Best Long-Form AI Video Model (2026)", "description": "Compare Kling 4.5 (45s, 480p draft), PixVerse V7 (2K multi-shot), Seedance 2.5 (4K) & HappyWan Prime (70 refs) for AI microdramas & multi-model studios.", "publishedAt": "2026-12-16", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Comparisons"], "readingTime": 3, "featured": false},
  {"slug": "seedance-2-5-vs-kling-4-0-vs-happywan-prime-microdrama-shots-2026", "title": "Seedance 2.5 vs Kling 4.0 vs HappyWan Prime: Which AI Video Model Wins Each Microdrama Shot? (2026)", "description": "Stop guessing one model for an entire series. Match Seedance 2.5 (4K), Kling 4.0, HappyWan Prime (45s audio) & MiniMax H3 by shot type on one AI canvas.", "publishedAt": "2026-12-15", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Models & MCP"], "readingTime": 3, "featured": false},
  {"slug": "heygen-vs-magiclight-vs-boords-vs-plot-party-storyboard-dubbing-2026", "title": "HeyGen vs MagicLight vs Boords vs Plot Party: From AI Storyboard to 40-Language Dubbed Series (2026)", "description": "Compare HeyGen, MagicLight AI, Boords & Plot Party across 9-grid storyboards, multi-model 4K video rendering & 40-language dubbing that preserves BGM/SFX.", "publishedAt": "2026-12-15", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Comparisons"], "readingTime": 3, "featured": false},
  {"slug": "branded-ai-microdramas-2027-agency-episodic-ads-cost-guide", "title": "Branded AI Microdramas in 2027: An Agency Playbook for 60-Second Episodic Ads", "description": "Plan 9:16 episodic ads with Plot Party. Compare an illustrative live-action and AI budget, then localize approved episodes with dubbing in 40 languages.", "publishedAt": "2026-12-14", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Industry & Data"], "readingTime": 3, "featured": false},
  {"slug": "cut-ai-microdrama-cost-9-grid-storyboards-animatics-480p-drafts", "title": "How to Cut AI Microdrama Costs With 9-Grid Storyboards, Animatics & 480p Drafts (2026)", "description": "Use 9-grid storyboards, animatics and 480p drafts to reduce costly rerenders before mastering approved AI microdrama shots in 4K.", "publishedAt": "2026-12-14", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Tutorials & Workflows"], "readingTime": 3, "featured": false},
  {"slug": "sora-2-vs-pixverse-vs-luma-vs-plot-party-ai-microdrama-2026", "title": "Sora 2 vs PixVerse vs Luma Dream Machine vs Plot Party: Best AI Video Studio for Serialized Storytelling (2026)", "description": "Compare Sora 2, PixVerse, Luma Dream Machine, and Plot Party in 2026 for multi-shot consistency, 9-grid storyboards, 3D sets, 4K mastering & 40-lang dubs.", "publishedAt": "2026-12-11", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Comparisons"], "readingTime": 3, "featured": false},
  {"slug": "multi-model-ai-video-canvas-future-proof-studio-workflow-2026", "title": "Why Single-Vendor AI Video Pipelines Break (And How a Node-Based Multi-Model Canvas Future-Proofs Your Studio)", "description": "Model retirements and tier changes break single-vendor AI video workflows. Learn how a node-based AI video canvas & 9-grid storyboard protect production.", "publishedAt": "2026-12-11", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Tutorials & Workflows"], "readingTime": 3, "featured": false},
  {"slug": "eastern-europe-microdrama-boom-2026-40-language-ai-dubbing", "title": "How to Localize Microdramas for Eastern Europe with AI Dubbing", "description": "Plan a microdrama localization pilot for Eastern Europe. Learn how to use AI dubbing, preserve the original soundtrack, and review each episode before rollout.", "publishedAt": "2026-12-10", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Industry", "Localization", "AI Drama"], "readingTime": 3, "featured": false},
  {"slug": "stop-ai-wardrobe-bleed-camera-drift-microdrama-episodes-2026", "title": "How to Stop AI Wardrobe Bleed & Camera Drift Across 60 Microdrama Episodes (2026)", "description": "Fix AI wardrobe bleed, face drift & broken reverse shots across 60+ vertical episodes using 9-grid storyboards, 16:9 turnaround sheets & 3D Snowglobe sets.", "publishedAt": "2026-12-10", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Workflows", "Consistency", "3D Snowglobe"], "readingTime": 3, "featured": false},
  {"slug": "happywan-prime-45-second-ai-video-native-audio-microdramas-2026", "title": "HappyWan & HappyWan Prime on Plot Party: 45-Second 1080p AI Video With Native Audio & 70 References", "description": "Generate 2–45s AI videos up to 1080p with native audio in HappyWan or HappyWan Prime on Plot Party: start/end frames or up to 70 refs; 40-language dubbing.", "publishedAt": "2026-12-09", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Models", "AI Drama", "AI Video Canvas"], "readingTime": 4, "featured": false},
  {"slug": "plot-party-vs-higgsfield-short-drama-studio-local-ai-film-tools-2026", "title": "Plot Party vs Higgsfield Short Drama Studio & Local AI Film Tools (2026)", "description": "Compare Plot Party vs Higgsfield Short Drama Studio & local AI film apps (Pine Drama Studio, ArtCraft, ComfyUI) for 13-model Canvas, 3D sets & 4K dramas.", "publishedAt": "2026-12-09", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Comparison", "AI Drama", "AI Video Canvas"], "readingTime": 4, "featured": false},
  {"slug": "why-overseas-microdramas-struggle-profit-2026-ai-studio-cost", "title": "Why Overseas Microdramas Struggle to Profit in 2026 — And How AI Studios Cut Season Cost 87%", "description": "MPA projects USD 20B in global microdrama revenue for 2026. One 60-episode budget model compares USD 234K for live action with USD 31.4K for in-house AI.", "publishedAt": "2026-12-08", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Industry & Economics", "Production Costs", "Localization"], "readingTime": 4, "featured": false},
  {"slug": "best-ai-storyboard-to-video-workflow-2026-9-grid-consistency", "title": "Best AI Storyboard to Video Workflow (2026): Script to 9-Grid Multi-Shot Consistency", "description": "Learn the 2026 AI storyboard to video workflow: turn scripts into 9-grid storyboards, lock characters with @Reference tags, block 3D sets & render 4K cuts.", "publishedAt": "2026-12-08", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Workflows", "Storyboarding", "AI Video Canvas"], "readingTime": 5, "featured": false},
  {"slug": "best-ai-video-canvas-tools-2026-plot-party-vs-krea-weavy-comfyui", "title": "Best AI Video Canvas Tools (2026): Plot Party vs Krea vs Weavy vs ComfyUI", "description": "Compare the best node-based AI video canvas tools in 2026: Plot Party AI Video Canvas vs Krea, Weavy, and ComfyUI for multi-model routing & character lock.", "publishedAt": "2026-12-07", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Comparison", "Workflows", "AI Video Canvas"], "readingTime": 6, "featured": false},
  {"slug": "plot-party-review-2026-ai-microdrama-studio-video-canvas", "title": "Plot Party Review 2026: AI Microdrama Studio & Node Canvas Tested", "description": "Honest Plot Party review (2026): we tested Drama Studio, AI Video Canvas, 13 models (Seedance 2.5, Kling 4.0), character consistency, pricing & pros/cons.", "publishedAt": "2026-12-07", "author": "Sophia Xing", "role": "Founder, Plot Party", "tags": ["Reviews", "AI Drama", "AI Video Canvas"], "readingTime": 6, "featured": false},
  {
    slug: "top-microdrama-apps-2026-downloads-revenue-market-share",
    title: "Top Microdrama Apps in 2026 by Volume, Downloads & Revenue: FreeReels, NetShort, ReelShort, DramaBox & PineDrama",
    description: "Compare reported H1 2026 microdrama app downloads, in-app purchase revenue and market share, with separate sources for each measure.",
    publishedAt: "2026-12-04",
    author: "Sophia Xing",
    role: "Founder, Plot Party",
    tags: ["Industry", "Market Data", "Economics"],
    readingTime: 8,
    featured: false
  },
  {
    slug: "fix-multi-scene-character-drift-ghosted-actors-ai-vertical-dramas-2026",
    title: "How to Fix Multi-Scene Character Drift & \"Ghosted Actors\" in AI Vertical Dramas (2026 Workflow)",
    description: "Fix multi-scene character drift & ghosted actors in 2026 AI vertical dramas using 3-view casting, IP checks, 3D Snowglobe 180° locks, Seedance 2.5 & Kling 4.0.",
    publishedAt: "2026-12-04",
    author: "Sophia Xing",
    role: "Founder, Plot Party",
    tags: ["Workflows", "Consistency", "3D Snowglobe"],
    readingTime: 7,
    featured: false
  },
  {
    slug: "60-second-microdrama-prompts-shot-blueprints-seedance-kling-2026",
    title: "60-Second Microdrama Prompts & 9:16 Shot Blueprints (2026): Seedance 2.5, Kling 4.0 & 3D Snowglobe Workflow",
    description: "Copy 60-second 9:16 microdrama prompts using Seedance 2.5, Kling 4.0 @Frame1-@Frame3, and 3D Snowglobe reverse shots. Cut AI credit waste with 480p drafts.",
    publishedAt: "2026-12-03",
    author: "Sophia Xing",
    role: "Founder, Plot Party",
    tags: ["Workflows", "Prompts", "Models"],
    readingTime: 8,
    featured: false
  },
  {
    slug: "microdrama-iap-drop-vs-93-percent-us-growth-ai-brand-localization-2026",
    title: "Why Microdrama App IAP Revenue Dropped While US Users Grew 93%: 2026 AI Brand & Localization Economics",
    description: "Sensor Tower reported 93% US user growth alongside falling in-app revenue. See how brand funding, localization, and AI production affect season budgets.",
    publishedAt: "2026-12-03",
    author: "Sophia Xing",
    role: "Founder, Plot Party",
    tags: ["Economics", "Brands", "Localization"],
    readingTime: 7,
    featured: false
  },
  {
    slug: 'ai-microdrama-pricing-comparison-2026',
    title: 'AI Microdrama Pricing Compared (2026): 16 Studios, 3 Billing Models & Real Episode Cost',
    description: 'Compare 2026 pricing across 16 AI microdrama, storyboard, and video platforms: hybrid credits vs per-second plans vs draft-then-4K mastering cost per episode.',
    publishedAt: '2026-12-02',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Economics', 'Comparison', 'AI Drama'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Plot Party Microdrama Budget Calculator', href: appUrl('/tools/microdrama-budget-calculator') },
      { label: 'Plot Party Pricing', href: appUrl('/pricing') }
    ]
  },
  {
    slug: 'plot-party-vs-character-app-mootion-agent-media-vertical-drama',
    title: 'Plot Party vs. Character App vs. Mootion vs. agent-media (2026): Which AI Vertical Drama Maker Fits 60-Episode Production?',
    description: 'Compare Plot Party, Character App, Mootion, and agent-media for 9:16 AI vertical dramas: per-clip credit pricing, 3D sets, 4K mastering, and MCP workflows.',
    publishedAt: '2026-12-02',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Comparison', 'AI Drama', 'Creators'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party AI Microdrama Generator', href: appUrl('/tools/ai-microdrama-generator') },
      { label: 'Plot Party Microdrama Budget Calculator', href: appUrl('/tools/microdrama-budget-calculator') },
      { label: 'AI Character IP & Likeness Compliance', href: '/blog/ai-character-ip-compliance-likeness-guide-microdrama-studios-2026' }
    ]
  },
  {
    slug: 'ai-character-ip-compliance-likeness-guide-microdrama-studios-2026',
    title: 'AI Character IP & Likeness Compliance for Microdrama Studios (2026): How to Screen Synthetic Casts Before Distribution',
    description: 'Learn how microdrama studios prevent accidental celebrity likeness drift, navigate 2026 SAG-AFTRA and AI labeling rules, and screen casts in Plot Party.',
    publishedAt: '2026-12-02',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Industry', 'Workflow', 'AI Drama'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Plot Party AI Character Casting', href: appUrl('/tools/ai-character-casting') },
      { label: 'Plot Party for IP Holders & Studios', href: appUrl('/ip') },
      { label: 'Plot Party vs Character App vs Mootion vs agent-media', href: '/blog/plot-party-vs-character-app-mootion-agent-media-vertical-drama' }
    ]
  },
  {
    "slug": "plot-party-vs-imagineart-morphic-topview-ai-microdrama-studio",
    "title": "Plot Party vs. ImagineArt vs. Morphic vs. Topview (2026): Which AI Microdrama Studio Fits Full-Season Production?",
    "description": "Compare Plot Party, ImagineArt AI Drama Studio, Morphic, and Topview Drama Studio on 3D set locking, IP checks, 4K mastering, and multi-episode workflows.",
    "publishedAt": "2026-12-01",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "Comparison",
      "AI Drama",
      "Creators"
    ],
    "readingTime": 10,
    "featured": true
  },
  {
    "slug": "plot-party-vs-pollo-ai-domoai-xelta-microdrama-2026",
    "title": "Plot Party vs. Pollo AI vs. DomoAI vs. Xelta (2026): Which Multi-Model Studio Wins for Vertical & Anime Microdramas?",
    "description": "Compare Plot Party, Pollo AI Director, DomoAI Omni Reference, and Xelta for 2026 AI microdramas: credit pricing, 3D sets, 4K mastering, and MCP workflows.",
    "publishedAt": "2026-12-01",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "Comparison",
      "AI Drama",
      "Anime"
    ],
    "readingTime": 8,
    "featured": true
  },
  {
    "slug": "runway-mcp-vs-higgsfield-mcp-vs-plot-party-microdrama-2026",
    "title": "Runway MCP vs. Higgsfield MCP vs. Plot Party (2026): Remote AI Microdrama Studio & 13-Model Routing",
    "description": "Compare Runway MCP, Higgsfield MCP, Pine Drama Studio and Plot Party for AI microdramas: agent setup, credit billing, episode workflows, 3D sets and 4K.",
    "publishedAt": "2026-12-01",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "Comparison",
      "AI Drama",
      "MCP"
    ],
    "readingTime": 7,
    "featured": true
  },
  {
    slug: 'how-to-pitch-ai-microdrama-reelshort-dramabox-shortmax',
    title: 'How to Pitch an AI Microdrama to ReelShort, DramaBox, and ShortMax in 2026',
    description: 'Learn how US producers pitch and sell AI microdramas to ReelShort, DramaBox, and ShortMax in 2026: format specs, paywall hooks, pitch decks, and pilot tips.',
    publishedAt: '2026-11-23',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Distribution', 'Producers', 'AI Drama'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party AI Microdrama Generator', href: appUrl('/tools/ai-microdrama-generator') },
      { label: 'Plot Party AI Character Casting', href: appUrl('/tools/ai-character-casting') },
      { label: 'Microdrama Production Cost in 2026', href: '/blog/microdrama-production-cost-traditional-vs-ai-2026' }
    ]
  },
  {
    slug: 'microdrama-production-cost-traditional-vs-ai-2026',
    title: 'Microdrama Production Cost in 2026: Traditional LA Shoots vs. AI-Native Studios (Full Line-Item Breakdown)',
    description: '2026 US microdrama production cost breakdown: compare $150K–$300K LA live-action shoots with AI agencies and lean Plot Party workflows, line by line.',
    publishedAt: '2026-11-23',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Economics', 'Producers', 'AI Drama'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Plot Party Microdrama Budget Calculator', href: appUrl('/tools/microdrama-budget-calculator') },
      { label: 'Explore Enterprise Microdrama Studio', href: appUrl('/enterprise/ai-microdrama-studio') },
      { label: 'How to Pitch an AI Microdrama', href: '/blog/how-to-pitch-ai-microdrama-reelshort-dramabox-shortmax' }
    ]
  },
  {
    slug: 'plot-party-vs-higgsfield-microdrama-studio',
    title: 'Plot Party vs Higgsfield MicroDrama Studio (2026): Which AI Microdrama Studio Fits Serialized Production?',
    description: 'Compare Plot Party Drama Studio vs Higgsfield MicroDrama Studio for AI short dramas: 3D set locking, cast consistency, 40-language dubbing, and credit ROI.',
    publishedAt: '2026-11-23',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Comparison', 'AI Drama', 'Creators'],
    readingTime: 9,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party AI Microdrama Generator', href: appUrl('/tools/ai-microdrama-generator') },
      { label: 'Explore Enterprise Microdrama Studio', href: appUrl('/enterprise/ai-microdrama-studio') },
      { label: 'Plot Party vs Dreamina vs LTX', href: '/blog/plot-party-vs-dreamina-capcut-ltx-ai-microdrama' }
    ]
  },
  {
    slug: 'plot-party-vs-dreamina-capcut-ltx-ai-microdrama',
    title: 'Plot Party vs Dreamina (CapCut) vs LTX-2.5 (2026): Three Architectures for AI Microdrama Production',
    description: 'Compare Plot Party, Dreamina by CapCut, and LTX-2.5 for AI microdramas: turnkey studio vs fast clip generator vs open-weight LoRA engine. Full 2026 guide.',
    publishedAt: '2026-11-23',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Comparison', 'AI Drama', 'Creators'],
    readingTime: 9,
    featured: true,
    relatedLinks: [
      { label: 'Explore Enterprise Microdrama Studio', href: appUrl('/enterprise/ai-microdrama-studio') },
      { label: 'Compare All Available Models', href: appUrl('/models') },
      { label: 'Plot Party vs Higgsfield MicroDrama Studio', href: '/blog/plot-party-vs-higgsfield-microdrama-studio' }
    ]
  },
  {
    slug: 'snowglobe-3d-world-engine-ai-filmmaking-previs',
    title: "Snowglobe: Turn One Line or One Image into a 3D Film Set",
    description: 'Snowglobe turns one sentence or one image into a full 3D set you can step inside. Change the time of day, weather, terrain and layout, block actors, place cameras, and send every shot straight into AI video generation.',
    publishedAt: '2026-11-21',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Creators', 'Filmmaking'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Try Snowglobe', href: appUrl('/3d-world/') },
      { label: 'Director Studio: AI Camera Control', href: '/blog/director-studio-ai-video-control-guide' },
      { label: 'Plot Party Studio', href: '/blog/plot-party-studio-agent-native-drama-workbench' }
    ]
  },
  {
    "slug": "kling-4-0-vs-seedance-2-5-vs-veo-3-1-comparison",
    "title": "Kling 4.0 vs Seedance 2.5 vs Veo 3.1: 30s AI Video Test",
    "description": "Compare Kling 4.0, Seedance 2.5 and Google Veo 3.1 on clip length, keyframes, reference limits, audio and 4K output, with copyable prompts for each shot type.",
    "publishedAt": "2026-11-18",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Comparison",
      "Model Guides"
    ],
    "readingTime": 10,
    "featured": true,
    "relatedLinks": [
      {
        "label": "Seedance 2.5",
        "href": "https://plotparty.ai/seedance/2.5"
      },
      {
        "label": "Kling 4.0",
        "href": "https://plotparty.ai/kling/4.0"
      },
      {
        "label": "MiniMax H3 vs Seedance 2.5",
        "href": "/blog/minimax-h3-vs-seedance-2-5-comparison"
      }
    ]
  },
  {
    "slug": "gpt-image-2-6-vs-nano-banana-pro-gemini-3-pro-image",
    "title": "GPT Image 2.6 vs Nano Banana Pro (Gemini 3 Pro): 4K AI Test",
    "description": "Compare OpenAI GPT Image 2.6 and 2.5 markup edits, SVG and GIF output with Google Nano Banana Pro (Gemini 3 Pro Image) and Nano Banana 2 for pre-production.",
    "publishedAt": "2026-11-18",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Image",
      "Comparison",
      "Model Guides"
    ],
    "readingTime": 10,
    "featured": true,
    "relatedLinks": [
      {
        "label": "GPT Image 2.5",
        "href": "https://plotparty.ai/gpt-image/2.5"
      },
      {
        "label": "Nano Banana 2",
        "href": "https://plotparty.ai/nano-banana/2"
      },
      {
        "label": "Nano Banana 2 vs GPT Image 2.5 vs Midjourney",
        "href": "/blog/nano-banana-2-vs-gpt-image-2-5-vs-midjourney"
      }
    ]
  },
  {
    "slug": "gemini-omni-flash-vs-veo-3-1-vs-happy-horse-ai-video",
    "title": "Gemini Omni Flash vs Veo 3.1 vs Happy Horse: AI Video Guide",
    "description": "Compare Google Gemini Omni 1.2 Flash, Veo 3.1 and Alibaba's Happy Horse on clip length, references, editing and audio, and see where Seedance 2.5 fits.",
    "publishedAt": "2026-11-18",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Comparison",
      "Model Guides"
    ],
    "readingTime": 9,
    "featured": true,
    "relatedLinks": [
      {
        "label": "Seedance 2.5",
        "href": "https://plotparty.ai/seedance/2.5"
      },
      {
        "label": "Gemini Omni Flash",
        "href": "https://plotparty.ai/gemini-omni/flash"
      },
      {
        "label": "Kling 4.0 vs Seedance 2.5 vs Veo 3.1",
        "href": "/blog/kling-4-0-vs-seedance-2-5-vs-veo-3-1-comparison"
      }
    ]
  },
  {
    "slug": "how-to-move-manga-panels-animate-webtoons-with-ai",
    "title": "How to Move Manga Panels & Animate Webtoons with AI (2026)",
    "description": "Learn how to move manga panels and turn black-and-white manga or color webtoons into voiced 9:16 AI anime episodes with consistent characters on Plot Party.",
    "publishedAt": "2026-11-18",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Anime",
      "Tutorial",
      "Creators"
    ],
    "readingTime": 9,
    "featured": true,
    "relatedLinks": [
      {
        "label": "AI Anime Microdrama Generator",
        "href": "https://plotparty.ai/tools/ai-anime-microdrama-generator"
      },
      {
        "label": "AI Subtitles & Dubbing",
        "href": "https://plotparty.ai/tools/ai-subtitles-and-dubbing"
      },
      {
        "label": "IP Holders' Guide",
        "href": "/blog/ip-holders-guide-ai-content-monetization"
      }
    ]
  },
  {
    "slug": "image-to-video-vs-text-to-video-ai-filmmaking-workflow",
    "title": "Image-to-Video vs Text-to-Video AI: Pro Filmmaking Workflow",
    "description": "Why AI filmmakers lock character sheets and keyframes before animating. Compare text-to-video, image-to-video and reference video in Seedance 2.5 and H3.",
    "publishedAt": "2026-11-18",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Workflow",
      "Creators"
    ],
    "readingTime": 9,
    "featured": true,
    "relatedLinks": [
      {
        "label": "Plot Party Generate",
        "href": "https://plotparty.ai/generate?tab=video"
      },
      {
        "label": "AI Storyboard Generator",
        "href": "https://plotparty.ai/tools/ai-storyboard-generator"
      },
      {
        "label": "Consistent Character Video",
        "href": "https://plotparty.ai/tools/consistent-character-video"
      }
    ]
  },
  {
    "slug": "grok-imagine-vs-midjourney-vs-nano-banana-2-storyboards",
    "title": "Grok Imagine vs Midjourney vs Nano Banana 2: Storyboard Test",
    "description": "Compare xAI Grok Imagine, Midjourney and Google Nano Banana 2 for mood boards, 9-grid storyboards and key art, and see which fits each pre-production stage.",
    "publishedAt": "2026-11-18",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Image",
      "Comparison",
      "Model Guides"
    ],
    "readingTime": 8,
    "featured": true,
    "relatedLinks": [
      {
        "label": "Grok Imagine",
        "href": "https://plotparty.ai/grok-imagine"
      },
      {
        "label": "Midjourney",
        "href": "https://plotparty.ai/midjourney"
      },
      {
        "label": "AI Storyboard Generator",
        "href": "https://plotparty.ai/tools/ai-storyboard-generator"
      }
    ]
  },
  {
    slug: 'plot-party-vs-openart-ai-microdrama-comparison',
    title: 'Plot Party vs OpenArt (2026): Which AI Microdrama & Character Studio Wins?',
    description: 'Compare Plot Party vs OpenArt for AI microdrama production, character turnaround sheets, multi-shot 9:16 video consistency, and 4K episodic delivery.',
    publishedAt: '2026-11-10',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Comparison', 'AI Drama', 'Creators'],
    readingTime: 7,
    featured: true,
    relatedLinks: [
      { label: 'Create an AI Microdrama', href: appUrl('/tools/ai-microdrama-generator') },
      { label: 'Consistent Character Video', href: appUrl('/tools/consistent-character-video') },
      { label: 'Microdrama Monetization Playbook', href: '/blog/ai-microdrama-monetization-playbook-reelshort-dramabox-tiktok-series' }
    ]
  },
  {
    slug: 'plot-party-vs-invideo-vs-picsart-ai-microdrama-generator',
    title: 'Best AI Microdrama Generators 2026: Plot Party vs InVideo vs Picsart',
    description: 'Compare Plot Party, InVideo and Picsart for a three-episode 9:16 AI microdrama: recurring characters, storyboards, dialogue, revision control and production cost.',
    publishedAt: '2026-11-10',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Comparison', 'AI Drama', 'Creators'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Create an AI Microdrama', href: appUrl('/tools/ai-microdrama-generator') },
      { label: 'Plot Party vs OpenArt', href: '/blog/plot-party-vs-openart-ai-microdrama-comparison' },
      { label: 'Microdrama Monetization Playbook', href: '/blog/ai-microdrama-monetization-playbook-reelshort-dramabox-tiktok-series' }
    ]
  },
  {
    slug: 'ai-microdrama-monetization-playbook-reelshort-dramabox-tiktok-series',
    title: 'AI Microdrama Monetization Playbook 2026: ReelShort, DramaBox & TikTok ROI',
    description: 'Plan AI microdrama monetization with 60-episode budget scenarios, coin-unlock economics, branded short dramas, localization costs and transparent break-even calculations.',
    publishedAt: '2026-11-10',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Industry', 'Monetization', 'Microdrama'],
    readingTime: 9,
    featured: true,
    relatedLinks: [
      { label: 'IP & Studio Solutions', href: appUrl('/ip?contact=sales') },
      { label: 'Novel to Video AI', href: appUrl('/tools/novel-to-video-ai') },
      { label: 'How Microdramas Make Money', href: '/blog/how-microdramas-make-money-ads-vs-in-app-purchases' }
    ]
  },
  {
    "slug": "minimax-h3-vs-seedance-2-5-comparison",
    "title": "MiniMax H3 (Hailuo 03) vs Seedance 2.5: Which AI Video Model Wins?",
    "description": "Compare MiniMax H3 (Hailuo 03) and Seedance 2.5 side by side on clip length (15s vs 30s), reference limits (12 vs 50), 11-language lip-sync, millisecond shot cuts, and 1080p motion.",
    "publishedAt": "2026-10-26",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Creators",
      "Model Guides"
    ],
    "readingTime": 9,
    "featured": true
  },
  {
    "slug": "nano-banana-2-vs-gpt-image-2-5-vs-midjourney",
    "title": "Nano Banana 2 vs GPT Image 2.5 vs Midjourney: 4K AI Image Test",
    "description": "Compare Google Nano Banana 2 (Gemini 3.1 Flash Image), OpenAI GPT Image 2.5 (Flare & Sunburst), and Midjourney on character consistency, 16-ref editing, alpha PNGs, and 4K key art.",
    "publishedAt": "2026-10-26",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Creators",
      "Model Guides"
    ],
    "readingTime": 10,
    "featured": true
  },
  {
    "slug": "how-to-upscale-ai-video-to-4k-seedvr-2-guide",
    "title": "How to Upscale 480p AI Video to 4K with SeedVR 2 (No Local GPU)",
    "description": "Upscale 480p and 720p AI videos to crisp 4K Ultra HD online in your browser using ByteDance SeedVR 2 on Plot Party. One-step diffusion restoration with temporal face de-flickering.",
    "publishedAt": "2026-10-26",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Creators",
      "Model Guides"
    ],
    "readingTime": 8,
    "featured": true
  },
  {
    "slug": "gpt-image-2-5-flare-vs-sunburst-character-sheet-guide",
    "title": "GPT Image 2.5 Flare vs Sunburst: 16-Ref Character Sheets & Alpha PNGs",
    "description": "Master OpenAI GPT Image 2.5 Flare and Sunburst modes on Plot Party. Combine up to 16 reference images, build 4-angle 4K character turnaround sheets, and export native transparent PNG props.",
    "publishedAt": "2026-10-26",
    "author": "Sophia Xing",
    "role": "Founder, Plot Party",
    "tags": [
      "AI Video",
      "Creators",
      "Model Guides"
    ],
    "readingTime": 8,
    "featured": true
  },
  {
    slug: 'plot-party-studio-agent-native-drama-workbench',
    title: "Plot Party Studio: Agent-Native AI Drama & Storyboard Workbench",
    description: "Plot Party Studio is an agent-native workbench for long-form AI drama. Brief the agent, and it writes scripts, casts characters, generates every clip, scores the cut, and files each result into a tree you can open, edit, and reuse. Here is how the three-column workbench, the six tools, skills, memory, and credits work.",
    publishedAt: '2026-09-19',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Creators', 'AI Drama'],
    readingTime: 12,
    featured: true,
    relatedLinks: [
      { label: 'Contact the Plot Party team', href: appUrl('/ip?contact=sales') },
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'Create a Drama Episode on Plot Party', href: '/blog/creating-drama-episode-plot-party-tutorial' }
    ]
  },
  {
    slug: 'plot-party-mcp-direct-ai-microdrama-from-claude-chatgpt',
    title: "Plot Party MCP: Generate AI Video & Dramas in Claude & ChatGPT",
    description: "Plot Party MCP turns your AI agent into a director. Connect one URL to Claude, ChatGPT, Cursor, or Codex and generate character sheets, nine-grid variations, Seedance 2.5 and Kling 3.0 clips, dialogue, and music without leaving the chat. Setup, tools, a step-by-step episode workflow, and FAQ.",
    publishedAt: '2026-09-12',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Creators', 'AI Drama'],
    readingTime: 11,
    featured: true,
    relatedLinks: [
      { label: 'Plot Party MCP Guide', href: 'https://www.plotparty.ai/guide/mcp' },
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'Create a Drama Episode on Plot Party', href: '/blog/creating-drama-episode-plot-party-tutorial' }
    ]
  },
  {
    slug: 'best-sora-alternatives-2026',
    title: "7 Best OpenAI Sora Alternatives in 2026 (30s & Multi-Shot AI)",
    description: "Sora's app closed in April and its API ends September 24, 2026. Here are the best Sora alternatives for every job it did: Veo 3.1, Kling 3.0, Seedance 2.5, MiniMax H3, Runway, Higgsfield, and a story-first option for creators who used Sora's storyboard and cameos.",
    publishedAt: '2026-09-12',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 12,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'Best AI Video Models 2026', href: '/blog/best-ai-video-models-2026-creator-guide' },
      { label: 'Create a Drama Episode on Plot Party', href: '/blog/creating-drama-episode-plot-party-tutorial' }
    ]
  },
  {
    slug: 'best-ai-video-models-2026-creator-guide',
    title: "Best AI Video Models 2026: Seedance 2.5 vs Kling 3 vs Veo 3.1",
    description: "A creator's guide to the best AI video generators in 2026. Compare Seedance 2.5, Kling 3.0, Veo 3.1, MiniMax H3, and Wan 2.6 on clip length, references, audio, and cost, then learn why the platform you run them in matters more than any single model.",
    publishedAt: '2026-09-12',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 12,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'Seedance 2.5 Guide', href: '/blog/seedance-2-5-ai-video-guide' },
      { label: 'Best AI Character Consistency Tools', href: '/blog/best-ai-character-consistency-tools-2026' }
    ]
  },
  {
    slug: 'plot-party-vs-krea-ai-comparison',
    title: "Plot Party vs Krea AI (2026): Story Studio vs Model Canvas",
    description: "Compare Plot Party and Krea AI for AI content creation. See how a story-first AI microdrama workspace differs from Krea's real-time, multi-model creative canvas, and which one fits your workflow.",
    publishedAt: '2026-07-29',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'AI Video Tools Guide', href: '/blog/ai-video-generation-tools-2026-comparison' },
      { label: 'Best AI Character Consistency Tools', href: '/blog/best-ai-character-consistency-tools-2026' }
    ]
  },
  {
    slug: 'plot-party-vs-midjourney-ai-video-comparison',
    title: "Plot Party vs Midjourney (2026): Key Art to AI Video Workflow",
    description: "Compare Plot Party and Midjourney for AI creative work. See how a story-first AI microdrama platform differs from Midjourney's image-generation-first approach, and which one fits your project.",
    publishedAt: '2026-07-29',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 7,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'Best AI Character Consistency Tools', href: '/blog/best-ai-character-consistency-tools-2026' },
      { label: 'How to Create an AI Microdrama', href: '/blog/how-to-create-ai-microdrama-complete-guide' }
    ]
  },
  {
    slug: 'plot-party-vs-pika-ai-video-comparison',
    title: "Plot Party vs Pika AI (2026): Episodic Drama vs Social Clips",
    description: "Compare Plot Party and Pika for AI video creation. See how a story-first microdrama workspace differs from Pika's fast, prompt-driven social video generator, and which one fits your workflow.",
    publishedAt: '2026-07-28',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 7,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'AI Video Tools Guide', href: '/blog/ai-video-generation-tools-2026-comparison' },
      { label: 'Microdrama 101', href: '/blog/microdrama-101-everything-you-need-to-know' }
    ]
  },
  {
    slug: 'plot-party-vs-runway-ai-video-comparison',
    title: "Plot Party vs Runway Gen-4.5 (2026): AI Story & VFX Compared",
    description: "Compare Plot Party and Runway for AI video creation. See how a story-first microdrama workspace differs from Runway's professional video generation and editing platform, and which one fits your workflow.",
    publishedAt: '2026-07-28',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'AI Video Tools Guide', href: '/blog/ai-video-generation-tools-2026-comparison' },
      { label: 'Best AI Character Consistency Tools', href: '/blog/best-ai-character-consistency-tools-2026' }
    ]
  },
  {
    slug: 'seedance-2-5-ai-video-guide',
    title: "Seedance 2.5 Guide: 30-Second Takes, 50 References & Region Edit",
    description: "Seedance 2.5 is ByteDance's newest AI video model, officially unveiled with native 30-second single-shot generation, 50 full-modal references, and region-level editing. Here's what's confirmed, what's still unclear, and how creators should prepare.",
    publishedAt: '2026-07-27',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Try Seedance 2.0 on Plot Party', href: appUrl('/home') },
      { label: 'Seedance 2.0 Complete Guide', href: '/blog/seedance-2-ai-video-model-guide' },
      { label: 'Seedance 2.5 Page', href: '/page/seedance-2-5' }
    ]
  },
  {
    slug: 'microdrama-industry-report-2026-market-size-trends',
    title: "Microdrama Industry Report 2026: Market Size, ReelShort & Trends",
    description: 'The microdrama industry in 2026 by the numbers: market size and growth, regional breakdown, top platforms like ReelShort and DramaBox, monetization shifts, and where AI production fits into the shakeout.',
    publishedAt: '2026-07-25',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Drama', 'Microdrama', 'Landscape'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Create Your Own Microdrama', href: appUrl('/home') },
      { label: 'AI Microdrama Adoption Data', href: '/blog/ai-generated-microdrama-adoption-how-much-of-the-charts-is-ai-now' },
      { label: 'Microdrama 101', href: '/blog/microdrama-101-everything-you-need-to-know' }
    ]
  },
  {
    slug: 'ai-generated-microdrama-adoption-how-much-of-the-charts-is-ai-now',
    title: "AI Microdrama Statistics 2026: 38% of Top Manju Charts Are AI",
    description: 'A data-backed look at how much of the microdrama chart is already AI-generated, where the 38% number comes from, and what adoption means for creators, studios, and platforms.',
    publishedAt: '2026-07-24',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Drama', 'Microdrama', 'Landscape'],
    readingTime: 10,
    featured: true,
    relatedLinks: [
      { label: 'Create AI Microdramas', href: appUrl('/home') },
      { label: 'How to Create an AI Microdrama', href: '/blog/how-to-create-ai-microdrama-complete-guide' },
      { label: 'Microdrama 101', href: '/blog/microdrama-101-everything-you-need-to-know' }
    ]
  },
  {
    slug: 'best-ai-character-consistency-tools-2026',
    title: "Best AI Character Consistency Tools 2026 (Video & Image Guide)",
    description: 'Compare the best AI character consistency tools for creators in 2026, including Plot Party, Runway, Kling AI, Higgsfield, Midjourney, ComfyUI, Adobe Firefly, and Pika.',
    publishedAt: '2026-07-23',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 11,
    featured: true,
    relatedLinks: [
      { label: 'Create Consistent Characters', href: appUrl('/home') },
      { label: 'AI Video Tools Guide', href: '/blog/ai-video-generation-tools-2026-comparison' },
      { label: 'Create a Drama Episode', href: '/blog/creating-drama-episode-plot-party-tutorial' }
    ]
  },
  {
    slug: 'how-microdramas-make-money-ads-vs-in-app-purchases',
    title: "How Microdramas Make Money (2026): Coin IAP, Ads & Creator ROI",
    description: 'A practical guide to microdrama monetization models, comparing ad-supported viewing and coin-based in-app purchases so creators can match revenue strategy to story genre, audience, and market.',
    publishedAt: '2026-07-22',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Monetization', 'Microdrama', 'Creators'],
    readingTime: 9,
    featured: true,
    relatedLinks: [
      { label: 'Create Your Own Microdrama', href: appUrl('/home') },
      { label: 'Microdrama 101', href: '/blog/microdrama-101-everything-you-need-to-know' },
      { label: 'How to Create an AI Microdrama', href: '/blog/how-to-create-ai-microdrama-complete-guide' }
    ]
  },
  {
    slug: 'higgsfield-hyperframes-liblibai-plot-party-ai-video-tools-comparison',
    title: "Higgsfield vs HyperFrames vs LiblibAI vs Plot Party (2026)",
    description: 'Compare Higgsfield, HeyGen HyperFrames, LiblibAI, and Plot Party for AI video creation, product videos, open-source rendering, image-to-video workflows, and AI microdrama production.',
    publishedAt: '2026-07-21',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 9,
    featured: true,
    relatedLinks: [
      { label: 'Try Plot Party', href: appUrl('/home') },
      { label: 'AI Video Tools Guide', href: '/blog/ai-video-generation-tools-2026-comparison' },
      { label: 'Create a Drama Episode', href: '/blog/creating-drama-episode-plot-party-tutorial' }
    ]
  },
  {
    slug: 'microdrama-feelings-business-four-quadrants',
    title: "How to Write Viral Microdrama Hooks: 4 Emotional Story Tropes",
    description: 'A Plot Party framework for understanding microdrama through four core emotional payoffs: warmth, the reveal, the reckoning, and being owed.',
    publishedAt: '2026-07-17',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Microdrama', 'Strategy', 'Creators'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Create Your Own Microdrama', href: appUrl('/home') },
      { label: 'Microdrama 101', href: '/blog/microdrama-101-everything-you-need-to-know' },
      { label: 'AI Video Tools', href: '/blog/ai-video-generation-tools-2026-comparison' }
    ]
  },
  {
    slug: 'director-studio-ai-video-control-guide',
    title: "AI Video Camera Control Guide: Angles, Cuts & Multi-Shot Blocking",
    description: "Learn how Plot Party's Director Studio helps creators control character blocking, poses, props, scenes, and camera movement so AI video models generate closer to your creative intent.",
    publishedAt: '2026-07-09',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Creators', 'AI Drama'],
    readingTime: 7,
    featured: true,
    relatedLinks: [
      { label: 'Try Director Studio', href: appUrl('/home') },
      { label: 'Create a Story', href: appUrl('/home') },
      { label: 'Explore Community', href: appUrl('/community') }
    ]
  },
  {
    slug: 'microdrama-101-everything-you-need-to-know',
    title: "Microdrama 101: Complete Guide to the $20B Vertical Drama Market",
    description: 'The complete guide to the microdrama industry — market size, top platforms, revenue models, production costs, audience demographics, and how AI is transforming short-form drama creation.',
    publishedAt: '2026-03-22',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Drama', 'Landscape', 'Creators'],
    readingTime: 12,
    featured: true,
    relatedLinks: [
      { label: 'Create Your Own Microdrama', href: appUrl('/home') },
      { label: 'How Microdramas Make Money', href: '/blog/how-microdramas-make-money-ads-vs-in-app-purchases' },
      { label: 'Explore Community', href: appUrl('/community') }
    ]
  },
  {
    slug: 'seedance-2-ai-video-model-guide',
    title: "Seedance 2.0 vs 2.5: How to Prompt Multimodal AI Video",
    description: "Explore Seedance 2.0's multimodal video generation — combine images, video, audio, and text references for cinematic AI content. Best practices, prompting tips, and creative examples.",
    publishedAt: '2026-03-22',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 9,
    featured: true,
    relatedLinks: [
      { label: 'Try It on Plot Party', href: appUrl('/home') },
      { label: 'View Pricing', href: appUrl('/pricing') },
      { label: 'Explore Community', href: appUrl('/community') }
    ]
  },
  {
    slug: 'creating-drama-episode-plot-party-tutorial',
    title: "Creating a Drama Episode in Plot Party: 10-Min Studio Tutorial",
    description: "Learn how to create a 1-2 minute AI drama episode on Plot Party. From writing your script to generating videos and publishing — a complete walkthrough of the agentic canvas.",
    publishedAt: '2026-03-21',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Drama', 'Creators', 'AI Video'],
    readingTime: 6,
    featured: true,
    relatedLinks: [
      { label: 'Start Creating', href: appUrl('/home') },
      { label: 'Quick Generations', href: appUrl('/generate') },
      { label: 'View Pricing', href: appUrl('/pricing') }
    ]
  },
  {
    slug: 'how-to-create-ai-microdrama-complete-guide',
    title: "How to Create an AI Microdrama: Step-by-Step Producer Guide",
    description: 'Learn how to create compelling AI-generated microdramas from scratch. Step-by-step guide covering story structure, AI video generation, character design, and publishing your first microdrama on Plot Party.',
    publishedAt: '2026-03-20',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'AI Drama', 'Creators'],
    readingTime: 8,
    featured: true,
    relatedLinks: [
      { label: 'Start Creating', href: appUrl('/home') },
      { label: 'Explore Community Stories', href: appUrl('/community') },
      { label: 'View Pricing Plans', href: appUrl('/pricing') }
    ]
  },
  {
    slug: 'ai-video-generation-tools-2026-comparison',
    title: "Best AI Video Generation Platforms 2026: Studio Comparison",
    description: "Compare the top AI video generation tools of 2026 including Plot Party, Runway, Pika, and more. Discover which tool is best for microdramas, short films, and creative storytelling projects.",
    publishedAt: '2026-03-15',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['AI Video', 'Landscape', 'Creators'],
    readingTime: 10,
    featured: false,
    relatedLinks: [
      { label: 'Try Plot Party Free', href: appUrl('/pricing') },
      { label: 'See What Creators Are Making', href: appUrl('/community') }
    ]
  },
  {
    slug: 'ip-holders-guide-ai-content-monetization',
    title: "Webnovel & IP Holders Guide: Adapt Books into AI Microdramas",
    description: 'A comprehensive guide for IP holders on leveraging AI content creation tools to monetize characters, worlds, and stories. Learn about licensing, fan engagement, and revenue strategies with Plot Party.',
    publishedAt: '2026-03-10',
    author: 'Sophia Xing',
    role: 'Founder, Plot Party',
    tags: ['Monetization', 'Landscape', 'Creators'],
    readingTime: 7,
    featured: true,
    relatedLinks: [
      { label: 'IP Holders Program', href: appUrl('/ip') },
      { label: 'Pricing for IP Holders', href: appUrl('/pricing') },
      { label: 'Contact Us', href: appUrl('/ip?contact=sales') }
    ]
  }
]

export const blogPosts: BlogPostItem[] = postDetails.map((post) => ({
  ...post,
  coverImage: covers[post.slug] || '',
}))
