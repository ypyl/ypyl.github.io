---
layout: post
title: "DeepSeek Ships V4.1-Flash-1214 Under MIT, Terminal-Bench 4.1 Jumps From 39.2 to 61.1"
date: 2026-12-14
categories: news
---

DeepSeek released **DeepSeek-V4.1-Flash-1214** on **2026-12-14**, an open-weights update built on V4.1-Flash and the earlier 1017 checkpoint, published on Hugging Face under the **MIT** license with a **763B**-parameter checkpoint and a **1M**-token context window. The headline change is agentic coding and long-horizon tasks: on the model card's own table, **Terminal-Bench 4.1** goes from **39.2** to **61.1**, **Terminal-Bench Science 0.1** from **11.3** to **46.5**, **SWE-sweep** from **4.9** to **13.1**, **OSWorld V2.1** from **74.9** to **83.3**, and **THU-ResearchMath** from **42.7** to **65.7**.

The mechanism behind the wall-clock gain is **parallel tool calling**: the model issues several tool calls at once instead of one after another, which cuts round trips and wait time without growing the total output length, according to the card. DeepSeek also publishes a Rust `deepseek-recipe` library for encoding prompts and parsing responses across thinking, tool calls and images, so the chat format can be reproduced outside the reference code.

The limits are on the same table. Against proprietary models it is mixed, not ahead: **GPT-6.2 Sol** scores **86.2** on THU-ResearchMath against DeepSeek's 65.7, and **Claude Opus 5.5** takes OSWorld at **87.2** against 83.3. DeepSeek says the 1214 release is on par with open models several times its size but still trails the leading proprietary ones, and it notes that its coding-agent scores were run in the Claude Code harness while the starred OSWorld figures come from the offline 82-task subset.

**Related:** [DeepSeek Begins Testing V4.1 Flash](/news/2026/09/08/deepseek-begins-testing-v4-1-flash/)

[DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) · [Channel](https://t.me/ai_machinelearning_big_data)
