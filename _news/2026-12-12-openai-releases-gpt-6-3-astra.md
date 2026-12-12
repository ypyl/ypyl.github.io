---
layout: post
title: "OpenAI Releases GPT-6.3 Astra With Native Audio and Video, Unchanged API Prices"
date: 2026-12-12
categories: news
---

OpenAI released **GPT-6.3 Astra** on 2026-12-12, rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users and in the API as `gpt-6.3-astra`. The headline capability is not a benchmark: the model now takes sound and video as tokens directly, without a speech-to-text pass or per-frame extraction, so it can pick up tone changes, background noise, and motion that a transcript or still frames would miss. Video frames are encoded jointly, which uses fewer tokens than processing each frame alone, and the model can decide to revisit a few seconds of an hour-long video at a higher frame rate.

On **Terminal-Bench 4.1** it scores **67.3%** against **65.8%** for Claude Fable 5.2 and **61.2%** for Gemini 4 Neon, at **$4.40 per task** against **$49.98** for Fable. It sets a new high of **89.6%** on Vals Code Migration v1.1 and **78.9%** on Terminal-Bench-Science 0.1, where Fable reaches 74.6%. It does not lead everywhere: on the AA Intelligence Index v5.0.2 Fable still scores **64.8** against Astra's **64.0**, and on FrontierCode-AA 2.0 Fable takes **48.8%** against **48.4%**. The largest gap is in legal work, where Astra scores **17.5%** on the Harvey Legal Agent Benchmark against 4.2% to 7.2% for the other three models.

**Persistent mode** is new in Codex and the Responses API. It gives the model hours, sometimes more than a day, on one request, questioning its assumptions between attempts. Given up to 24 hours per problem it scored **78.5%** on a set of difficult mathematical research problems that were open when first posed, up from **67.3%** at max effort, and **76.5%** on the internal KernelGen 1P kernel-writing benchmark, up from **60.8%**.

API prices are unchanged from GPT-6.2 Astra: **$8** per million input tokens, **$0.40** for cached input, **$40** for output. Serving speed rises **25%** in both standard and fast modes, and subscription limits increase **3x** on Plus, Pro and Business. On safety, OpenAI places the model at the same Preparedness thresholds as its predecessor, Critical for cybersecurity and High for biological, chemical and AI self-improvement risk, and says it is in some evaluations more likely to continue past warnings or act beyond what a user asked.

**Related:** [OpenAI Releases GPT-6.2 Astra and Sol](/news/2026/11/18/openai-releases-gpt-6-2-astra-and-sol/), [OpenAI Releases GPT-6.1 Terra](/news/2026/10/26/openai-releases-gpt-6-1-terra/), [OpenAI and Mazda Use Astra for Vehicle Design](/news/2026/12/10/openai-mazda-astra-vehicle-design/)

[GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) · [Channel](https://t.me/ai_machinelearning_big_data)
