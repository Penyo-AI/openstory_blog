---
title: "オープンソースAI脚本＆ショット分解スキル（Claude Code・Cursor対応）：あらすじから9:16ショートドラマ制作まで"
seoTitle: "Claude Code・Cursor対応 AI脚本スキル(OSS)入門｜Plot Party"
date: "2026-12-25"
lastUpdated: "2026-12-25"
readingTime: 4
layout: "blog-post"
titleTemplate: false
outline: "deep"
metaDescription: "VoltAgentのリストに掲載されたPlot PartyオープンソースAgent Skills（script-writer・script-breakdown）を解説。Claude CodeやCursorから9:16ショートドラマ脚本とショット一覧を自動生成。"
excerpt: "VoltAgentのリストに掲載されたPlot PartyオープンソースAgent Skills（script-writer・script-breakdown）を解説。Claude CodeやCursorから9:16ショートドラマ脚本とショット一覧を自動生成。"
coverImage: "/blog/images/blog/open-source-ai-screenplay-skills-claude-code-cursor-microdrama-2026.webp"
---

AI動画制作の現場では「脚本のテンポ設計」と「モデル別ショット分解」を毎回ゼロからプロンプトで書く手間が大きなボトルネックになっています。AIマイクロドラマスタジオ [Plot Party](https://plotparty.ai/ja) は、実務で使える2つのオープンソースAgent SkillsをMITライセンスで公開しました：[PlotPartyAI/screenplay-skills](https://github.com/PlotPartyAI/screenplay-skills)（[VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills) にも掲載、日本語公式ページは [Plot Party Agent Skills 日本語ハブ](https://plotparty.ai/ja/skills)）。

## PlotPartyAI/screenplay-skills に含まれる機能

| コンポーネント | 役割 |
| --- | --- |
| script-writer | 1段落のあらすじから、冒頭3〜5秒のフック・10〜15秒ごとの展開・クリフハンガーを備えた9:16縦型脚本（標準60〜120秒）を作成（詳細は [Script Writer Skill](https://plotparty.ai/skills/script-writer)）。 |
| script-breakdown | 確定脚本をカット番号・画角・カメラワーク・生成モデルを問わず使えるショットごとの映像プロンプト付きショット一覧へ分解（詳細は [Script Breakdown Skill](https://plotparty.ai/skills/script-breakdown)）。 |
| .claude-plugin/marketplace.json & .mcp.json | Claude Codeプラグイン直導入と、Plot Party OAuth 2.1 リモートMCP（`https://plotparty.ai/mcp`）へのシームレスな連携を同梱。 |

## 導入手順（Claude Code / Cursor）

Claude Codeのセッション内で、以下のコマンドを実行します：

```text
/plugin marketplace add PlotPartyAI/screenplay-skills
/plugin install screenplay-skills@plotparty
```

Cursorなどの対応エージェント向けには、ターミナルで `npx skills add PlotPartyAI/screenplay-skills` を実行します。

(ChatGPTやGoogle Geminiで対応アカウントからPlot Partyを操作したい場合は、[ChatGPT・Gemini連携ガイド](https://plotparty.ai/ja/integrations/chatgpt-gemini) を参照してください。)

## MCP連携で脚本から映像化へ

ショット一覧ができたら、Plot Partyのホスト型MCPエンドポイント `https://plotparty.ai/mcp`（設定手順は [Plot Party MCPガイド](https://plotparty.ai/guide/mcp)）または [AIマイクロドラマジェネレーター](https://plotparty.ai/ja/tools/ai-microdrama-generator) で素材やショットを確認してから、[Seedance 2.6](https://plotparty.ai/ja/seedance/2.6)・[Kling 4.5](https://plotparty.ai/ja/kling/4.5)・[Meta Muse Video 2](https://plotparty.ai/muse-video/2) を使った一貫性ある9:16エピソード制作へ進めます。

## よくある質問（FAQ）

### PlotPartyAI/screenplay-skills は無料で商用利用できますか？

はい。MITライセンスのオープンソースとしてGitHubで公開されており、商用利用も可能です。コピーや実質的な部分を再配布する際は著作権表示と許諾文を残してください。動画生成の利用料は別です。

### 日本語のプロンプトや脚本出力にも対応していますか？

はい。リポジトリに日本語版 README.ja.md を同梱しており、日本語のあらすじから縦型ショートドラマ脚本とショット分解を出力できます。
