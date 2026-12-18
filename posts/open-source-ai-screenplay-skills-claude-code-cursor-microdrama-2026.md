---
title: "Open-Source AI Screenplay & Script Breakdown Skills: From Logline to 9:16 Microdrama Shot Lists (2026)"
seoTitle: "Open-Source AI Screenplay Skills for Microdramas (2026)"
date: "2026-12-18"
lastUpdated: "2026-12-18"
readingTime: 4
layout: "blog-post"
titleTemplate: false
outline: "deep"
description: "Turn rough story ideas into 9:16 microdrama scripts, asset bibles, and shot prompts with Plot Party's open-source Agent Skills for Claude Code and Cursor."
author: "Sophia Xing"
tags: ["Screenwriting", "Microdrama", "AI Workflow"]
keywords: "ai screenplay skills, claude code screenplay skill, ai script breakdown storyboard, microdrama script to video mcp"
coverHeadline: "AI SCREENPLAY SKILLS"
coverImage: "/blog/images/blog/open-source-ai-screenplay-skills-claude-code-cursor-microdrama-2026.webp"
---

Asking a general-purpose chatbot to "write a short drama script and video prompts" almost always produces two problems: slow theatrical exposition that loses mobile viewers in the first three seconds, and drifting character descriptions that change an actor's face and outfit in every shot.

We’ve released [PlotPartyAI/screenplay-skills](https://github.com/PlotPartyAI/screenplay-skills) under the MIT license—a pair of [Agent Skills](https://github.com/PlotPartyAI/screenplay-skills) designed for the scriptwriting and breakdown workflows used by [Plot Party](https://plotparty.ai/).

Whether you work in Claude Code, Cursor, OpenAI Codex, Gemini CLI, Claude Desktop, or inside [Plot Party Drama Studio](https://plotparty.ai/tools/ai-microdrama-generator), these skills turn a one-line premise or webnovel chapter into a shootable 9:16 screenplay, a locked asset bible, and model-ready shot prompts.

## What Is Inside PlotPartyAI/screenplay-skills?

The repository ships two modular SKILL.md packages plus reference templates and worked examples:

### 1. script-writer — High-Retention Microdrama & Screenplay Authoring

- 5 Operating Modes: CREATE (premise to series bible + episodes), ADAPT (novel chapter or Webtoon story to vertical drama), CONTINUE (next episodes matching existing cast IDs), REWRITE (revise an existing draft), and FORMAT (clean screenplay formatting without altering plot).

- 3–5-Second Opening Hook & Paywall Cliffhangers: Defaults to 60-to-120-second vertical episodes around immediate visual tension, concise spoken dialogue, and unresolved episode-ending turns tailored for platforms like ReelShort, DramaBox, TikTok, and YouTube Shorts.

- Stable Series Bible Contract: Assigns persistent IDs (C1, C2...) with dense visual anchors so downstream breakdown tools can reuse the same character descriptions.

### 2. script-breakdown — Asset Bible, Numbered Shot List & Per-Shot Prompts

- Script Fidelity: The breakdown is designed to preserve exact script events and dialogue verbatim while segmenting prose or scenes into continuous time-and-location blocks.

- Reusable Asset IDs (C1, L1, P1): Extracts recurring characters (including wardrobe variants like C1-b), interior/exterior locations, props, and a global visual Style Lock.

- Shot Table & Optional JSON/CSV Export: Outputs shot size, camera angle, movement, physical action, dialogue, duration, and self-contained prompts ready for [Seedance 2.5 4K](https://plotparty.ai/seedance/2.5-4k), [Kling 4.5](https://plotparty.ai/kling/4.5), [Meta Muse Video 2](https://plotparty.ai/muse-video/2), and [Google Veo 3.1](https://plotparty.ai/alternatives/veo).

## 1-Command Installation for Claude Code, Cursor, Codex & Gemini CLI

Install both skills across any Agent Skills-compatible coding or creative assistant:

```text
npx skills add PlotPartyAI/screenplay-skills
```

Or inside Claude Code's plugin marketplace:

```text
/plugin marketplace add PlotPartyAI/screenplay-skills
/plugin install screenplay-skills@plotparty
```

For Claude Desktop / Claude.ai, zip either skills/script-writer or skills/script-breakdown and upload it under Settings → Capabilities → Skills.

## Pair With Plot Party Remote MCP for Cost-Gated Video Generation

The standalone skills create text files and do not submit Plot Party video jobs. Any AI assistant or API charges are separate. When you are ready to turn your shot list into character-locked keyframes and MP4 clips directly from your agent:

- Connect Plot Party's hosted OAuth 2.1 endpoint (`https://plotparty.ai/mcp`) following the [Plot Party MCP Setup Guide](https://plotparty.ai/guide/mcp):

Use the setup guide’s command for your specific client.

- Ask your agent to check your workspace credit balance and prepare reference sheets and [9-grid storyboards](https://plotparty.ai/tools/ai-storyboard-generator) only after you’ve reviewed the quoted cost and approved the generation. Apply that approval step to every paid job, including reference sheets, storyboards, and videos.

- Prefer a visual node editor? Paste your generated breakdown straight into the [AI Video Canvas](https://plotparty.ai/tools/ai-video-canvas), localize finished episodes in 40 languages via [AI Video Dubbing & Audio](https://plotparty.ai/tools/ai-video-dubbing-and-audio), or browse completed series on [Plot Party License](https://plotparty.ai/license).

## Frequently Asked Questions

### Are PlotPartyAI/screenplay-skills free for commercial microdrama studios?

Yes. The repository is released under the MIT License on [GitHub](https://github.com/PlotPartyAI/screenplay-skills) and allows commercial use. Retain the copyright and permission notices in copies or substantial portions.

### Which AI video models work with the generated shot prompts?

The prompt schema separates shot framing, camera movement, persistent character visual anchors, location lighting, dialogue, and style locks—making it compatible with [Seedance 2.5 4K](https://plotparty.ai/seedance/2.5-4k), [Kling 4.5](https://plotparty.ai/kling/4.5), [Meta Muse Video 2](https://plotparty.ai/muse-video/2), [HappyWan Prime](https://plotparty.ai/happywan/prime), and Veo 3.1.
