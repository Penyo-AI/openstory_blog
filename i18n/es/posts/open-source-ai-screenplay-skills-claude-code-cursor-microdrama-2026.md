---
title: "Agent Skills Open-Source de Guion y Desglose de Planos para Claude Code y Cursor (2026)"
seoTitle: "Skills Open-Source de Guion IA para Claude Code | Plot Party"
date: "2026-12-25"
lastUpdated: "2026-12-25"
readingTime: 4
layout: "blog-post"
titleTemplate: false
outline: "deep"
metaDescription: "Instala los Agent Skills open-source de Plot Party (script-writer y script-breakdown, listados en VoltAgent) para crear guiones 9:16 y listas de planos."
excerpt: "Instala los Agent Skills open-source de Plot Party (script-writer y script-breakdown, listados en VoltAgent) para crear guiones 9:16 y listas de planos."
coverImage: "/blog/images/blog/open-source-ai-screenplay-skills-claude-code-cursor-microdrama-2026.webp"
---

Crear microdramas verticales 9:16 exige ritmo cinematográfico: un gancho en los primeros 3–5 segundos y un avance narrativo cada 10–15 segundos y un desglose técnico listo para motores de video IA. Por eso [Plot Party](https://plotparty.ai/es) publicó [PlotPartyAI/screenplay-skills](https://github.com/PlotPartyAI/screenplay-skills) bajo licencia MIT, incluido en [VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills) (ver hub oficial en [Plot Party Agent Skills](https://plotparty.ai/skills)).

## Qué Incluye el Repositorio

- [script-writer](https://plotparty.ai/skills/script-writer): Convierte una premisa breve en un guion vertical cronometrado de 60–120 segundos por defecto con gancho inicial y cliffhanger.

- [script-breakdown](https://plotparty.ai/skills/script-breakdown): Genera la lista completa de planos con encuadre, movimiento de cámara y un prompt visual por plano, sin atarlo a un modelo concreto.

- Integración MCP lista (.mcp.json): Conecta el servidor MCP remoto `https://plotparty.ai/mcp` (documentación en [Guía MCP](https://plotparty.ai/guide/mcp)) para pasar del desglose al render en [Plot Party](https://plotparty.ai/es/tools/ai-microdrama-generator).

## Instalación en Claude Code y Cursor

Ejecuta estos comandos en una sesión de Claude Code:

```text
/plugin marketplace add PlotPartyAI/screenplay-skills
/plugin install screenplay-skills@plotparty
```

Para Cursor y otros agentes compatibles, ejecuta `npx skills add PlotPartyAI/screenplay-skills` en la terminal.

(¿Tu cuenta de ChatGPT o Google Gemini admite conectores personalizados? Consulta la [guía de conector ChatGPT y Gemini](https://plotparty.ai/integrations/chatgpt-gemini).)

Una vez aprobado el desglose, renderiza cada plano en [Seedance 2.6](https://plotparty.ai/es/seedance/2.6) (hasta 4K; modo omni con hasta 50 referencias en total: 30 imágenes, 10 videos y 10 audios) o [Kling 4.5](https://plotparty.ai/es/kling/4.5) (borrador 480p y master 1080p hasta 45s) dentro de un único flujo.

## Preguntas Frecuentes (FAQ)

### ¿Son gratuitos los Agent Skills de Plot Party?

Sí. PlotPartyAI/screenplay-skills es código abierto bajo licencia MIT y se puede usar en Claude Code, Cursor y otros agentes compatibles sin pagar por los skills. La generación de video se cobra por separado.

### ¿Puedo escribir mis guiones en español usando estos skills?

Sí. Puedes pasar tu sinopsis en español a script-writer y script-breakdown para obtener guiones verticales y listas de planos; los prompts visuales se redactan en inglés por defecto. Luego puedes renderizar y doblar en [Subtítulos y Doblaje con IA](https://plotparty.ai/es/tools/ai-subtitles-and-dubbing).
