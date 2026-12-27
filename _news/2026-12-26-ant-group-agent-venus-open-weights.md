---
layout: post
title: "Ant Group Open-Weights Agent-Venus Computer-Use Models With 85.9% on OSWorld-Verified"
date: 2026-12-26
categories: news
---

Ant Group's inclusionAI released the **Agent-Venus** family of open-weight multimodal mixture-of-experts agents on Hugging Face on **2026-12-25** under the Qwen Community License 1.0. The larger **Agent-Venus-125BA6B** has **125B total parameters** with **6B active per token** and is built on **Qwen3.8-Flash-Next**; the smaller **Agent-Venus-35BA3B** has **35B total** and **3B active** on base model Qwen4-35B-A3B. The models are trained for tool use, files, browsers and desktop applications.

On the 20 capability benchmarks published in the model card, Agent-Venus-125BA6B ranks first outright on **17 of 20** and shares first place with the 35B model on Skill-Use at **76.3%**. On **OSWorld-Verified**, the 125B model scores **85.9%** and the 35B model **83.1%**, against **78.6%** for GLM-5.3-Flash, **75.2%** for DeepSeek-V4.1-Flash-1017 and **74.2%** for the base Qwen3.8-Flash-Next. Across 10 behavioral safety benchmarks, the cards report **85.6** for the 125B model and **81.6** for the 35B model, both above the highest baseline score of **80.5**. The model cards list inference recipes for Transformers, vLLM and SGLang.

**Related:** [DeepSeek Ships V4.1-Flash-1214 Under MIT, Terminal-Bench 4.1 Jumps From 39.2 to 61.1](/news/2026/12/14/deepseek-v4-1-flash-1214-open-weights/), [Tencent Opens 770B Hy4 Weights Under a License That Gates Large Model-as-a-Service Providers](/news/2026/11/23/tencent-opens-hy4-weights-under-custom-license/)

[Agent-Venus-125BA6B on Hugging Face](https://huggingface.co/inclusionAI/Agent-Venus-125BA6B) · [Agent-Venus-35BA3B](https://huggingface.co/inclusionAI/Agent-Venus-35BA3B) · [Channel](https://t.me/ai_machinelearning_big_data)
