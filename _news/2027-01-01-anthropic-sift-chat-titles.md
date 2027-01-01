---
layout: post
title: "Anthropic Says It Sent Claude Chat Titles to Fraud Vendor Sift for 2.5 Years"
date: 2027-01-01
categories: news
---

Anthropic said it unintentionally sent **chat, project and artifact titles** to **Sift**, its fraud-prevention vendor, and in limited cases shared mobile location data. Sift does not use the title data to train its models, according to Anthropic, and is deleting the relevant data. Full conversations were not shared.

The affected surfaces are **Claude on the web and Claude Desktop on all plans from June 2024 to December 2026**, **Claude Code on the web from January to May 2026**, **Claude Code on Claude Desktop from January to December 2026**, and **Claude Duet on the web and Desktop from September to December 2026**. Titles were not shared from the Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, Claude Code in the terminal, Claude Desktop in third-party mode or Claude for Government.

Anthropic says most chat titles are auto-generated summaries but can also quote prompts word-for-word and can be edited by users. Page addresses may have been shared when a user opened Claude from a link with a pre-filled prompt, and on Claude Console they may have included search text, usage filters or the start of a prompt from a shared Playground link. For users who gave the mobile app location access, Sift may have collected device location from apps released between **September 2025 and July 2026**. Anthropic asks mobile users to install app version **1.260709** or later and to refresh web tabs or restart Claude Desktop.

**Related:** [Anthropic Confirms Claude Fraud-Prevention Test Ran on Desktop and Mobile](/news/2026/12/29/anthropic-claude-fraud-prevention-test/), [Reverse-Engineered Claude Desktop Module Runs 153 System Queries and Builds 136-Field Report](/news/2026/12/28/claude-desktop-umber-finch-teardown/)

[Chat titles and location data erroneously shared with our fraud prevention provider](https://support.claude.com/en/articles/19350237) · [Channel](https://t.me/ai_machinelearning_big_data)
