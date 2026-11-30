---
layout: post
title: "MCP Servers Can Now Ship Skills, Run Background Tasks and Ask for Confirmation"
date: 2026-11-27
categories: news
---

Two years after launching the Model Context Protocol, Anthropic [shipped](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) three extensions to it on November 24. **Skills over MCP** is in public beta: a server can publish step-by-step instructions alongside its tools, and Claude loads a skill only when a task needs it, so the guidance does not sit in context. It arrives on by default for Pro, Max and Ultra plans, needs an admin to enable it on Team, and is coming to Enterprise. Shopify, HubSpot and Atlassian have published skills; Carta's is listed as coming soon.

**Tasks** lets a server run a long operation or a full agent loop in the background while Claude keeps working, and **Elicitation** lets a server pause mid-call to ask for a form or a confirmation before it spends money or deletes data. Both are now generally available on Pro, Max and Ultra and are rolling out to Team and Enterprise. **File Uploads**, which passes PDFs, spreadsheets and images to a server without routing them through the context window, is next.

All three live in the open MCP spec and its extensions, so a supporting server works in any compatible client. Anthropic puts the current ecosystem at over **700 million monthly SDK downloads and more than 10,000 MCP connectors** for Claude, and says loading tool definitions on demand cuts their context use by more than 85% in multi-server setups.

**Related:** [MCP Migrates to a Stateless Architecture](/news/2026/07/30/mcp-migrates-to-stateless-architecture/), [Code Mode: The Better Way to Use MCP](/news/2025/09/26/code-mode-the-better-way-to-use-mcp/)

[Anthropic: Skills over MCP, Tasks and Elicitation](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) · [Channel](https://t.me/ai_machinelearning_big_data)
