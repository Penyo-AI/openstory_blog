---
title: "Claude Code·Cursor용 오픈소스 AI 대본 & 샷 분해 스킬: 아이디어 하나로 9:16 숏드라마 대본부터 프롬프트까지"
seoTitle: "Claude Code·Cursor 오픈소스 AI 대본·샷 분해 스킬 | Plot Party"
date: "2026-12-25"
lastUpdated: "2026-12-25"
readingTime: 4
layout: "blog-post"
titleTemplate: false
outline: "deep"
metaDescription: "VoltAgent/claude-code-skills 등재된 Plot Party 오픈소스 에이전트 스킬(script-writer, script-breakdown) 가이드. 9:16 숏드라마 대본부터 Seedance 2.6·Kling 4.5 샷 리스트까지."
excerpt: "VoltAgent/claude-code-skills 등재된 Plot Party 오픈소스 에이전트 스킬(script-writer, script-breakdown) 가이드. 9:16 숏드라마 대본부터 Seedance 2.6·Kling 4.5 샷 리스트까지."
coverImage: "/blog/images/blog/open-source-ai-screenplay-skills-claude-code-cursor-microdrama-2026.webp"
---

AI 숏드라마를 제작할 때 매번 긴 프롬프트로 60초 호흡과 컷 구성을 설명하는 과정은 번거롭습니다. AI 마이크로드라마 스튜디오 **[Plot Party](https://plotparty.ai/ko)**가 MIT 라이선스로 공개하고 **[VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills)**에 등재된 [PlotPartyAI/screenplay-skills](https://github.com/PlotPartyAI/screenplay-skills)(한국어 공식 허브: [Plot Party 에이전트 스킬](https://plotparty.ai/ko/skills))를 사용하면 터미널 안에서 바로 스튜디오급 대본과 샷 리스트를 뽑을 수 있습니다.

## 저장소 핵심 구성 (script-writer + script-breakdown)

| 구성 요소 | 핵심 기능 |
| --- | --- |
| [script-writer](https://plotparty.ai/skills/script-writer) | 짧은 시놉시스만으로 첫 3~5초 훅, 10~15초마다 이어지는 이야기 전환, 클리프행어를 갖춘 9:16 세로형 숏드라마 대본 작성(상세 페이지). |
| [script-breakdown](https://plotparty.ai/skills/script-breakdown) | 확정된 대본을 샷 번호, 프레이밍, 카메라 무빙 및 모델에 종속되지 않는 샷별 영상 프롬프트 표로 자동 분해(상세 페이지). |
| .claude-plugin & .mcp.json | Claude Code 마켓플레이스 즉시 설치 및 Plot Party OAuth 2.1 MCP(`https://plotparty.ai/mcp`) 연결 설정 제공. |

## 설치 방법 (Claude Code / Cursor)

Claude Code 세션에서 다음 명령을 실행합니다:

```text
/plugin marketplace add PlotPartyAI/screenplay-skills
/plugin install screenplay-skills@plotparty
```

Cursor 등 호환 에이전트에 설치하려면 터미널에서 `npx skills add PlotPartyAI/screenplay-skills`를 실행합니다.

(커스텀 커넥터를 사용할 수 있는 챗GPT·구글 제미나이 계정에서 Plot Party를 연결하려면 [챗GPT·제미나이 AI 영상 연동 가이드](https://plotparty.ai/ko/integrations/chatgpt-gemini)를 참고하세요.)

## MCP 연동으로 대본에서 영상 렌더링까지

생성된 샷 리스트는 Plot Party 원격 MCP(`https://plotparty.ai/mcp`, 설정법은 [MCP 가이드](https://plotparty.ai/guide/mcp)) 또는 [AI 숏드라마 제너레이터](https://plotparty.ai/ko/tools/ai-microdrama-generator)로 넘겨 [Seedance 2.6](https://plotparty.ai/ko/seedance/2.6), [Kling 4.5](https://plotparty.ai/ko/kling/4.5), [Meta Muse Video 2](https://plotparty.ai/muse-video/2)에서 일관된 캐릭터로 렌더링할 수 있습니다.

## 자주 묻는 질문 (FAQ)

### PlotPartyAI/screenplay-skills는 무료 오픈소스인가요?

네. MIT 라이선스로 공개되어 Claude Code, Cursor 등에서 스킬 자체를 무료로 설치·수정·활용할 수 있습니다. 영상 생성 비용은 별도입니다.

### 한국어 시놉시스와 대본 출력도 지원하나요?

네. 저장소에 한국어 README.ko.md가 포함되어 있으며 한국어 아이디어를 입력해 9:16 숏드라마 대본과 샷 분해표를 생성할 수 있습니다.
