<script setup lang="ts">
// Studio & Canvas conversion banner (SEO 12/04 spec 01 §4). Same copy as the main site's
// components/marketing/studio-canvas-banner.tsx. Injected before a post's first H2 by the
// markdown-it rule in config.mts, and rendered again under the article in BlogPostLayout.
</script>

<template>
  <aside class="scb" aria-label="Create in Plot Party Studio and Canvas">
    <div class="scb-copy">
      <p class="scb-eyebrow">Plot Party Studio &amp; Canvas</p>
      <p class="scb-title">Create Multi-Shot AI Videos &amp; 9:16 Series in Plot Party</p>
      <p class="scb-text">Go from script to 60-episode microdramas in Drama Studio, or wire 13 frontier image &amp; video models (Seedance 2.5 4K, Kling 4.0, Veo 3.1, Midjourney) on an infinite AI Canvas.</p>
    </div>
    <div class="scb-actions">
      <a class="scb-primary" href="https://plotparty.ai/home?tab=studio">Open Drama Studio</a>
      <a class="scb-secondary" href="https://plotparty.ai/home?tab=canvas">Open Free Canvas</a>
      <a class="scb-link" href="https://plotparty.ai/tools/ai-video-canvas">Explore AI Video Canvas -&gt;</a>
    </div>
  </aside>
</template>

<style scoped>
.scb {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px 32px;
  margin: 36px 0;
  padding: 26px 28px;
  border-radius: 18px;
  background: radial-gradient(120% 140% at 100% 0%, rgba(255, 103, 40, .18), transparent 55%), #141416;
  color: #fafafa;
}
.scb p { margin: 0; }
.scb .scb-eyebrow { margin-bottom: 8px; color: #ff6728; font-size: 11px; font-weight: 600; letter-spacing: .14em; line-height: 1.4; text-transform: uppercase; }
.scb .scb-title { color: #fafafa; font-size: 21px; font-weight: 700; line-height: 1.3; letter-spacing: -.01em; }
.scb .scb-text { margin-top: 10px; color: #a1a1aa; font-size: 14px; line-height: 1.65; }
.scb-actions { display: flex; flex-direction: column; gap: 9px; min-width: 196px; }
.scb .scb-primary, .scb .scb-secondary {
  display: flex; align-items: center; justify-content: center;
  min-height: 42px; padding: 0 20px; border-radius: 999px;
  font-size: 14px; font-weight: 600; text-decoration: none; white-space: nowrap;
}
.scb .scb-primary { background: #ff6728; color: #fff; }
.scb .scb-primary:hover { background: #ff4a0d; }
.scb .scb-secondary { border: 1px solid rgba(255, 255, 255, .24); color: #fafafa; }
.scb .scb-secondary:hover { border-color: rgba(255, 255, 255, .55); }
.scb .scb-link { align-self: center; color: #d4d4d8; font-size: 13px; font-weight: 500; text-decoration: underline; text-underline-offset: 4px; }
.scb .scb-link:hover { color: #fff; }
.scb a:focus-visible { outline: 2px solid #ff6728; outline-offset: 3px; }
@media (max-width: 640px) {
  .scb { grid-template-columns: 1fr; padding: 22px 20px; }
  .scb-actions { min-width: 0; }
}
</style>
