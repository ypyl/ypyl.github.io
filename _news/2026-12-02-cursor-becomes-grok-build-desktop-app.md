---
layout: post
title: "Cursor Becomes the Grok Build Desktop App, With the Agents Window Rewritten"
date: 2026-12-02
categories: news
---

SpaceXSI and Cursor put their coding products under one brand on 2026-11-30. Cursor is now the **Grok Build desktop app**, the existing Grok Build TUI becomes its companion terminal product and runs Cursor's agent harness underneath, and the rest of the line is Grok for chat, Grok Bot for general knowledge work, Grok API for voice and image, and Grok Origin for an agent-first repository.

The release rewrites the **Agents Window**, the main interface for coding with agents, moving heavy work into separate worker threads and dropping the IDE's VS Code internals. The company says switching between long agent chats, which took up to a few seconds, now feels instant, and that the window is **3x more responsive** and handles dozens or hundreds of agents in parallel; those figures are SpaceXSI's own, with no benchmark or hardware given. The rewrite was done inside Grok Build Projects over weeks rather than the planned months, by a small team of engineers, PMs and designers working in one shared project.

Alongside it: Projects rebuilt for several team members with shared context, hosted Apps publishable by URL, an Agents SDK on the same harness, computer use on local machines and cloud VMs, and agents over SSH that keep working with the laptop closed. The TUI imports Claude Code settings with `/import-claude` and resumes previous Claude Code or Codex sessions. Tags of `@Cursor` in Slack, GitHub, Linear and Jira become `@Build` from **2026-12-07**, while command-line and API automations calling `agent` keep working unchanged. The post closes with a 2027 plan for 10 GW of additional compute and the first Starmind satellite.

**Related:** [Spacex Acquires Cursor Maker Anysphere in $60B Deal](/news/2026/06/17/spacex-acquires-anysphere-cursor/), [OpenAI Disconnects Cursor from Its APIs After SpaceX Acquisition](/news/2026/09/01/openai-disconnects-cursor-from-apis/), [FCC Authorizes Up to a Million Starmind Satellites for Data Centers in Space](/news/2026/11/27/fcc-authorizes-million-starmind-satellites/)

[Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build) · [Channel](https://t.me/ai_machinelearning_big_data)
