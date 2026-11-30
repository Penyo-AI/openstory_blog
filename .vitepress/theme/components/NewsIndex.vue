<script setup lang="ts">
import { withBase } from 'vitepress'
import MarketingFooter from './MarketingFooter.vue'

const issues = [
  {
    title: 'The Receipts Came In',
    href: '/page/news/the-receipts-came-in',
    date: 'Week of November 23 - November 29, 2026',
    dek: 'U.S. short-drama apps are attracting more viewers but earning less in-app. Hollywood is moving in anyway, and Toyota is testing another way to pay for a series.',
    image: withBase('/images/news/the-receipts-came-in-banner-2026-w48.webp'),
    alt: 'The Receipts Came In — Plot Party Weekly, November 23–29, 2026. Two people examine long receipts as papers float around them.',
    signals: [
      'Sensor Tower finds U.S. monthly users up 93% across eight apps, even as in-app revenue fell year over year in all three quarters.',
      'Media Partners Asia projects a $20 billion global market; outside China, marketing takes 56 cents of every revenue dollar.',
      'CNBC reports that Hollywood is moving into vertical video even as major apps work toward durable profits.',
      'Toyota’s DramaBox wedding series offers a test of what brand-funded originals can add to the business.'
    ]
  },
  {
    title: 'The Long Table',
    href: '/page/news/the-long-table',
    date: 'Week of November 16 - November 22, 2026',
    dek: 'A legacy producer, a broadcast alliance, TikTok, a writers’ union, and Toyota take their seats at vertical drama’s table.',
    image: withBase('/images/news/the-long-table-banner-2026-w47.png'),
    alt: 'The Long Table — Plot Party Weekly, November 16–22, 2026. A person pulls up a chair at a long wooden table beneath pendant lights.',
    signals: [
      'WGA West unionizes DramaWave, bringing pay, credit, and AI guardrails to the bargaining table.',
      'Will Packer launches June with NBCUniversal and HarbourView backing, targeting Black audiences.',
      'TikTok co-produces an 81-episode musical with Grammy and Broadway talent and union crews.',
      'The FOX–Dhar Mann–Holywater alliance unveils its first five-title release calendar.',
      'Toyota commissions a DramaBox original for Asian Indian audiences.'
    ]
  },
  {
    title: 'Moving Day',
    href: '/page/news/moving-day',
    date: 'Week of November 2 - November 8, 2026',
    dek: 'Incumbents furnish vertical drama with assets they already own: strategic capital, romance catalogs, familiar faces, and a holiday marketing budget.',
    image: withBase('/images/news/moving-day-banner-2026-w45.png'),
    alt: 'Moving Day - Plot Party Weekly 2026 W45',
    signals: [
      'NBCUniversal co-led an $80M round into Story TV’s parent, reportedly at a $500M valuation.',
      'Germany’s RTL+ licensed a ready-made US vertical-romance catalog from Inkitt’s CandyJar.',
      'vertTV cast Beverly Hills, 90210 alumni Tori Spelling and Brian Austin Green in a thriller microseries.',
      'Grocery brand Bob Evans and Meta’s Series tool support a holiday microdrama debuting November 14.'
    ]
  },
  {
    title: 'The Merge Lane',
    href: '/page/news/the-merge-lane',
    date: 'Week of October 26 - November 1, 2026',
    dek: 'Vertical drama connected legacy formats, theatrical releases and AI pilots to new distribution — while an indie app became a supplier.',
    image: withBase('/images/news/the-merge-lane-banner-2026-w44.png'),
    alt: 'The Merge Lane - Plot Party Weekly 2026 W44',
    signals: [
      'Fox is turning Fear Factor into a 30-episode scripted horror microdrama for My Drama.',
      'Issa Rae’s HOORAE premiered its third microseries on TikTok and PineDrama.',
      'Eric Roberts leads a horror-comedy planned for both vertical and theatrical release.',
      'MANSA is testing a live-action concept through an AI-generated zombie microdrama.',
      'VeYou is closing its app to supply TikTok and YouTube instead.',
      'Former Neighbours cast members objected to an AI-assisted vertical recut of their work.'
    ]
  },
  {
    title: 'Who Gets the Close-Up',
    href: '/page/news/who-gets-the-close-up',
    date: 'Week of October 19 - October 25, 2026',
    dek: 'Synthetic actors win viewing minutes while union performers, social-native creators and reality stars compete for the same vertical frame.',
    image: withBase('/images/news/who-gets-the-close-up-banner-2026-w43.png'),
    alt: 'Who Gets the Close-Up - Plot Party Weekly 2026 W43',
    signals: [
      'AI generated roughly two-thirds of microdramas released outside China last quarter, but live-action held viewers better over 30 days.',
      'SAG-AFTRA’s Verticals Agreement passed its first anniversary with dozens of signed productions.',
      'Sony signed Moletown Drama creator Thea von Engelbrechten to a first-look deal.',
      'Bravo cast Craig Conover in its first scripted vertical for Peacock.'
    ]
  },
  {
    title: 'Names on the Marquee',
    href: '/page/news/names-on-the-marquee',
    date: 'Week of October 12 - October 18, 2026',
    dek: 'A city-backed festival, high-profile talent deals, and a new audience count give vertical drama a more established stage.',
    image: withBase('/images/news/names-on-the-marquee-banner-2026-w42.png'),
    alt: 'Names on the Marquee - Plot Party Weekly 2026 W42',
    signals: [
      'The first festival built for vertical storytelling opened in New York, with a city award to match.',
      'Fox and Kevin Hart’s Hartbeat turned 25 verticals into a first-look pipeline for film and TV.',
      'TikTok signed its second microdrama deal, putting creators at the center of originals for PineDrama.',
      'WWE walked into microdrama with Drew McIntyre headlining its first series.',
      'Omdia counted the audience: men are half of US microdrama viewers, and the majority in the UK.'
    ]
  },
  {
    title: 'Mining the Vault',
    href: '/page/news/mining-the-vault',
    date: 'Week of October 5 - October 11, 2026',
    dek: 'A+E and Snips mine existing TV libraries for vertical inventory, GASP maps the cost of finishing a short drama, and LumoTV commissions new work.',
    image: withBase('/images/news/mining-the-vault-banner-2026-w41.png'),
    alt: 'Mining the Vault - Plot Party Weekly 2026 W41',
    signals: [
      'A+E adapted roughly 200 catalog titles for third-party vertical licensing and launched MyLifetime.com.',
      'Snips is re-cutting long-form series starring Sarah Snook, Maisie Williams and Kit Harington.',
      'GASP estimates $28.14 to finish a typical ReelShort drama, with 17% free before the paywall.',
      'DramaBox overtook ReelShort in US search interest; 89% of searched drama titles surfaced an unofficial copy.',
      'LumoTV invited pitches for original vertical drama, including a deaf-led UK project.'
    ]
  },
  {
    title: 'Pulled From the Shelf',
    href: '/page/news/pulled-from-the-shelf',
    date: 'Week of September 28 - October 4, 2026',
    dek: 'Vertical drama drew on familiar stock: an old soap library, a public-domain horror classic, Hollywood talent, and the living-room television.',
    image: withBase('/images/news/pulled-from-the-shelf-banner-2026-w40.png'),
    alt: 'Pulled From the Shelf - Plot Party Weekly 2026 W40',
    signals: [
      'RoseBerry is recutting Margot Robbie’s Neighbours storylines for vertical with AI, drawing criticism from a cast member.',
      'Room418 is building a horror-focused microdrama platform around Night of the Living Dead.',
      'At TheGrill, vertical-platform founders said Hollywood is now approaching them.',
      'Shortical says AI doubled its business and projects roughly $100 million in revenue this year.',
      'Microdrama viewing on TV screens rose more than 90% year over year in the first half of 2026.'
    ]
  },
  {
    title: 'A Stage of Its Own',
    href: '/page/news/a-stage-of-its-own',
    date: 'Week of September 21 - September 27, 2026',
    dek: 'Vertical drama found a festival stage, a living-room distribution lane, brand-backed story formats, and a Hollywood studio willing to co-own the IP.',
    image: withBase('/images/news/a-stage-of-its-own-banner-2026-w39.png'),
    alt: 'A Stage of Its Own - Plot Party Weekly 2026 W39',
    signals: [
      'Alza Festival unveiled the slate for America’s first dedicated microdrama festival.',
      'YouTube reported 6.5 billion microdrama views and introduced Shorts Series.',
      'MACRO and MANSA agreed to co-own a premium vertical series.',
      'Venmo made its Groups feature the plot of an interactive social microdrama.',
      'Brands are now confronting microdrama’s attribution and ROI problem.'
    ]
  },
  {
    title: 'The Rails Were Already There',
    href: '/page/news/the-rails-were-already-there',
    date: 'Week of September 14 - September 20, 2026',
    dek: 'The advantage in microdrama is moving toward companies that already own the production, payment, creator, or distribution machinery around the story.',
    image: withBase('/images/news/the-rails-were-already-there-banner-2026-w38.jpg'),
    alt: 'The Rails Were Already There - Plot Party Weekly 2026 W38',
    signals: [
      'Lime Pictures framed soap production as native training for vertical drama.',
      'HeyRuby.tv launched with creators keeping 70–80% of episode ticket revenue.',
      'IQSTEL modeled up to $21.6 million in annual consumer billings through carrier subscriptions.',
      'Shorts and Full Moon Artists opened a branded US production strand.',
      'Black Forest Studios unveiled Snäxx as a premium European microdrama app.'
    ]
  },
  {
    title: 'Setting Up Shop',
    href: '/page/news/setting-up-shop',
    date: 'Week of September 7 - September 13, 2026',
    dek: 'Three new studios and apps opened their doors, the format landed on an industry chart, fresh capital arrived, and AI kept rewriting the work inside it all.',
    image: withBase('/images/news/setting-up-shop-banner-2026-w37.png'),
    alt: 'Setting Up Shop - Plot Party Weekly 2026 W37',
    signals: [
      'Upscale Media Films opened as a full-service microdrama studio built around owned book IP and a standing crew.',
      'LoveHit launched an app of public-domain classics shot as both vertical series and horizontal features.',
      'Mansa Studios released three original dark-romance microdramas directly through TikTok.',
      'The Hollywood Reporter began charting microdramas alongside box office, streaming, and TV ratings.',
      'Idilio raised $5 million as branded programming and AI production continued expanding the market.'
    ]
  },
  {
    title: 'Closer to Home',
    href: '/page/news/closer-to-home',
    date: 'Week of August 31 - September 6, 2026',
    dek: 'A ballclub, two talent-led studios, a French app, and an AI pipeline each took ownership of a layer the incumbents used to supply.',
    image: withBase('/images/news/closer-to-home-banner-2026-w36.png'),
    alt: 'Closer to Home - Plot Party Weekly 2026 W36',
    signals: [
      'The Chicago Cubs produced a 17-episode Wrigley Field rom-com for their own TikTok.',
      'Kevin Hart’s Hartbeat committed more than 20 original microseries to aTwist.',
      'Mansa Studios premiered original microdramas directly on TikTok Minis.',
      'France’s Sweetz launched with more than €1 million in seed funding.',
      'Morphic says episode-tuned AI workflows can cut repetitive production work by up to 70%.'
    ]
  },
  {
    title: 'The Cost of an Audience',
    href: '/page/news/the-cost-of-an-audience',
    date: 'Week of August 24 - August 30, 2026',
    dek: 'Vertical drama’s defining expense is attention. This week, companies found cheaper audiences through platforms, interaction, advertisers, and stars.',
    image: withBase('/images/news/cost-of-an-audience-banner-2026-w35.png'),
    alt: 'The Cost of an Audience - Plot Party Weekly 2026 W35',
    signals: [
      'Owl & Co valued vertical media outside China at $150 billion for 2026.',
      'Dedicated microdrama apps account for under 3% of the vertical economy.',
      'ReelShort spends roughly 73% of revenue on user acquisition.',
      'Vidio gives ReelShort an established Indonesian subscriber base.',
      'Character.AI, a dedicated upfront, and Hollywood stars offer new audience paths.'
    ]
  },
  {
    title: 'The Ownership Turn',
    href: '/page/news/the-ownership-turn',
    date: 'Week of August 17 - August 23, 2026',
    dek: 'Webtoon stocks its own shelf as vertical builds its own genres, fans, awards, and growth story.',
    image: withBase('/images/news/ownership-turn-banner-2026-w34.png'),
    alt: 'The Ownership Turn - Plot Party Weekly 2026 W34',
    signals: [
      'Webtoon adapted six owned webcomics into its first live-action Short Dramas.',
      'Reuters framed microdrama as Hollywood’s rare growth engine.',
      'US revenue is projected near $2 billion in 2027, according to Omdia.',
      'VertiCon and the Verties built a dedicated fan-and-awards weekend.',
      'FlareFlow and Shorts pushed vertical into fantasy, action, and supernatural stories.'
    ]
  },
  {
    title: 'Building Permits',
    href: '/page/news/building-permits',
    date: 'Week of August 10 - August 16, 2026',
    dek: 'Vertical spent the week buying land: a trade market, a fifty-author IP pipeline, a creator-owned studio, and a union-backed star vehicle.',
    image: withBase('/images/news/building-permits-banner-2026-w33-v2.png'),
    alt: 'Building Permits - Plot Party Weekly 2026 W33',
    signals: [
      'Y+X signed more than 50 authors and put six book properties into development.',
      'LumiView moved its first premium vertical releases to a beta rollout this fall.',
      'Vertical business convened its first dedicated trade market in Las Vegas.',
      'Sachin Kumar launched a creator-owned studio for BIPOC vertical stories.',
      'James Franco entered microdrama under SAG-AFTRA’s Verticals Agreement.'
    ]
  },
  {
    title: 'The Second-Season Economy',
    href: '/page/news/the-second-season-economy',
    date: 'Week of August 3 - August 9, 2026',
    dek: 'Vertical proved people will watch. Now returning viewers — not viral ones — are becoming the metric everyone is underwriting.',
    image: withBase('/images/news/second-season-economy-banner-2026-w32.png'),
    alt: 'The Second-Season Economy - Plot Party Weekly 2026 W32',
    signals: [
      'Disney opened its library to TikTok creators and routed the output back into Disney+.',
      'ReelShort is tracking toward $1.05 billion and its first profit at scale.',
      'A third Cora Reilly adaptation gave vertical its first real book franchise.',
      'Fallon’s debut microdrama drew 20 million views and teased a second season.',
      'Six of eight new ViX and Globoplay romance orders were microdramas.'
    ]
  },
  {
    title: 'The Retrofit Economy',
    href: '/page/news/the-retrofit-economy',
    date: 'Week of July 27 - August 2, 2026',
    dek: 'The format war is over; the retrofit has begun — incumbents are feeding vertical with catalogs, stars, ad budgets, and K-drama pipelines.',
    image: withBase('/images/news/retrofit-economy-banner-2026-w31.png'),
    alt: 'The Retrofit Economy - Plot Party Weekly 2026 W31',
    signals: [
      'HBO Max retrofitted its catalog into an AI-curated vertical feed.',
      'Fallon’s Tonight Show produced its own microdrama and beat The Daily Show to air.',
      'Omdia found iPhone viewers spend about 40% more per week than Android viewers.',
      'Blink49 and Co-op treated branded vertical as a durable business line and campaign format.',
      'Korea’s SLL shipped a vertical-native original worldwide through GoodShort.',
      'The Verge declared the vertical format war over.'
    ]
  },
  {
    title: 'Casting the Supplier Economy',
    href: '/page/news/casting-the-supplier-economy',
    date: 'Week of July 20 - July 26, 2026',
    dek: 'Vertical drama’s fight was never whether it works but who gets cast to build it. This week, four companies went supplier-shopping.',
    image: withBase('/images/news/casting-supplier-economy-banner-2026-w30.png'),
    alt: 'Casting the Supplier Economy - Plot Party Weekly 2026 W30',
    signals: [
      'Four vertical launches and deals landed in a single 24-hour window.',
      'BuzzFeed handed muVpix a 100-title, two-year slate built for shoppable vertical drama.',
      'vertTV opened with 200+ titles, recognizable talent, and a subscription pitch.',
      'The Daily Show is making a phone-native satire soap.',
      'Holywater and Owl & Co published the first report on who actually watches microdramas.'
    ]
  },
  {
    title: 'The Borrowed Audience',
    href: '/page/news/borrowed-audience',
    date: 'Week of July 13 - July 19, 2026',
    dek: 'Vertical drama’s biggest cost was never production. It was attention. This week, four companies decided to lease it instead.',
    image: withBase('/images/news/borrowed-audience-banner-2026-w29.png'),
    alt: 'The Borrowed Audience - Plot Party Weekly 2026 W29',
    signals: [
      'WWE walked into vertical with ReelShort, bringing wrestling fandom to the format.',
      'RoseBerry launched epis with 100+ premium vertical titles, mostly adapted from major TV libraries.',
      'BBC and Channel 4 formats were reworked for phones through an AI-assisted verticalization pipeline.',
      'Netflix took Good Mythical Morning same-day with YouTube.',
      'China signaled the next market fight: synthetic volume, tighter curation, and new ways to allocate risk.'
    ]
  },
  {
    title: 'Vertical Learns to Talk Back',
    href: '/page/news/vertical-learns-to-talk-back',
    date: 'Week of July 6 - July 12, 2026',
    dek: 'AI characters that answer back, prestige talent chasing an HBO of vertical, and Variety finally calling short drama a language.',
    image: withBase('/images/news/vertical-talks-back-banner.webp'),
    alt: 'Vertical Talks Back - Plot Party Weekly 2026 W28',
    signals: [
      'Character.AI shipped AI-animated vertical shows with post-episode character chat.',
      'Variety framed vertical as a third audiovisual language.',
      'Netflix is losing attention to TikTok, YouTube, and microdrama apps.',
      'Prestige-TV producers are pitching a premium, AI-assisted vertical tier.'
    ]
  }
]
</script>

<template>
  <div class="news-page">
    <header class="news-hero news-hero--index">
      <div class="news-hero__masthead">
        <p class="news-hero__eyebrow">Plot Party News</p>
        <p class="news-hero__date">Weekly microdrama market brief</p>
        <h1>AI Short Drama News, Microdrama Trends, and Creator Platform Signals</h1>
        <p class="news-hero__deck">
          A weekly digest tracking vertical drama, AI storytelling, interactive characters,
          creator platforms, and the business shifts shaping short-form entertainment.
        </p>
      </div>
    </header>

    <main class="news-layout news-layout--index">
      <section class="news-main" aria-label="Latest news issues">
        <div class="news-section-heading">
          <span>Latest Issues</span>
          <span>{{ issues.length }} issues</span>
        </div>

        <article v-for="issue in issues" :key="issue.href" class="news-issue-card">
          <a v-if="issue.image" class="news-issue-card__image-link" :href="issue.href" :aria-label="issue.title">
            <img :src="issue.image" :alt="issue.alt">
          </a>

          <div class="news-issue-card__body">
            <p class="news-story__date">{{ issue.date }}</p>
            <h2><a :href="issue.href">{{ issue.title }}</a></h2>
            <p>{{ issue.dek }}</p>
            <ul>
              <li v-for="signal in issue.signals" :key="signal">{{ signal }}</li>
            </ul>
            <a class="news-issue-card__cta" :href="issue.href">Read the full issue</a>
          </div>
        </article>
      </section>

      <aside class="news-sources" aria-label="About Plot Party News">
        <h2>About This Feed</h2>
        <p>
          Weekly reporting and analysis for AI video, microdrama, vertical series,
          and creator-platform strategy.
        </p>
      </aside>
    </main>

    <MarketingFooter />
  </div>
</template>
