import DefaultTheme from 'vitepress/theme'
import { Fragment, h } from 'vue'
import { useData } from 'vitepress'
import BlogPostLayout from './components/BlogPostLayout.vue'
import InlineStudioCallout from './components/InlineStudioCallout.vue'
import BlogFaq from './components/BlogFaq.vue'
import type { Theme } from 'vitepress'
import MarketingHeader from './components/MarketingHeader.vue'
import BlogPostHeader from './components/BlogPostHeader.vue'
import BlogPostFooter from './components/BlogPostFooter.vue'
import PlotPartyCta from './components/PlotPartyCta.vue'
import BlogTrackingConsent from './components/BlogTrackingConsent.vue'
import StudioCanvasBanner from './components/StudioCanvasBanner.vue'
import WorkflowCta from './components/WorkflowCta.vue'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  Layout: () => {
    const { frontmatter, page } = useData()
    const isPost = frontmatter.value.layout === 'blog-post'
    const layout = isPost ? h(BlogPostLayout) : h(DefaultTheme.Layout, null, {
        'layout-top': () => h(MarketingHeader),
        'doc-before': () => h(BlogPostHeader),
        'doc-after': () => h(BlogPostFooter)
      })
    return h(Fragment, [layout,
      isPost || /^(?:i18n\/[a-z]{2}\/)?index\.md$/.test(page.value.relativePath) ? h(BlogTrackingConsent) : null
    ])
  },
  enhanceApp({ app }) {
    // Available inside any markdown post as <PlotPartyCta />
    app.component('PlotPartyCta', PlotPartyCta)
    app.component('InlineStudioCallout', InlineStudioCallout)
    app.component('BlogFaq', BlogFaq)
    // Injected before each post's first H2 by the markdown-it rule in config.mts
    app.component('StudioCanvasBanner', StudioCanvasBanner)
    // Injected after each post's second H2 section by the markdown-it rule in config.mts
    app.component('WorkflowCta', WorkflowCta)
  }
}

export default theme
