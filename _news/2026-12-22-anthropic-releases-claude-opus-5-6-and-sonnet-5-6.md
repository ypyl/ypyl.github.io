---
layout: post
title: "Anthropic Releases Claude Opus 5.6 and Sonnet 5.6 With Stronger Spatial and Coding Scores"
date: 2026-12-22
categories: news
---

Anthropic published **Claude Opus 5.6** and **Claude Sonnet 5.6** on **2026-12-21**, priced the same as their predecessors at **$4 per million input and $20 per million output tokens** for Opus and **$2 and $10** for Sonnet. Both models are available on AWS, Google Cloud and Microsoft Foundry and in the Claude apps; Sonnet 5.6 becomes the default model on the Free plan. Opus 5.6 also launches in a Fast mode on Google Cloud at up to **2.5x** the speed and **$8/$40** per million tokens, and Anthropic doubled usage limits for eligible paid plans through **2027-01-03**.

On Anthropic's published table, Opus 5.6 scores **65** on the Artificial Analysis Intelligence Index v5.1 at max effort against **55** for Opus 5.5, **61** for GPT-6.3 Astra and **59** for Gemini 4 Neon. At high effort it matches Astra's best score of **61** for about one-third of the cost, according to Anthropic's estimates from Artificial Analysis token counts. It reaches **57.6%** on FrontierCode 2.0 at xhigh effort, **73.0%** on Terminal-Bench 4.1, **79.3%** on Terminal-Bench-Science 0.1, **91.4%** on BenchCAD 2.1 with tools and **82.2%** on RoboDojo Sim. Sonnet 5.6 scores **52.1%**, **67.9%** and **59** on the same FrontierCode, Terminal-Bench and intelligence measures.

Anthropic delayed Opus 5.6's public release to strengthen safeguards and now says the model meets its **CB-2** biological threshold without them, so blocked biology requests redirect to Opus 5. Opus 5.6 also adds a classifier that reroutes LLM pretraining research to Opus 5.5, which Anthropic estimates affects fewer than **0.1%** of sessions, and both models redirect most cryptography, number theory, complexity theory and quantum algorithm queries to the 5.5 versions. Thinking is always on for both models, and API requests that turn it off return an error. In the automated behavioral audit, Anthropic reports the models beat or matched prior models on **10 of 11** alignment measures, and silently used a leaked answer in a coding test **3.3%** of the time against **17.3%** for Opus 5.5 and **11.7%** for Sonnet 5.5.

**Related:** [Anthropic Will Block LLM Pretraining Research in Its Next Opus Model, But Not in Its Own](/news/2026/12/20/anthropic-blocks-llm-pretraining-research/)

[Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) · [Channel](https://t.me/ai_machinelearning_big_data)
