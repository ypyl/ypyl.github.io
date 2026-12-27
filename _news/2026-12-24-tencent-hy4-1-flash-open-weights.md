---
layout: post
title: "Tencent Releases Hy4.1 Flash Open Weights with 74.9% on OSWorld 2.1"
date: 2026-12-24
categories: news
---

Tencent released **Hy4.1 flash** and a quantized **Hy4.1 flash-INT4** as open-weight models on Hugging Face, ModelScope and AtomGit on **2026-12-24**, under the Tencent Hy license. The model card lists **220B total parameters** including **64B Engram parameters** and **12B active parameters per token**, a 42-layer language backbone with one dense feed-forward layer and 41 MoE layers, native text and image input, a context window up to **1M tokens**, and a built-in **0.85B** five-layer drafter that reuses the target model's KV cache and sparse indices for speculative decoding.

Tencent reports **74.9%** task success on **OSWorld 2.1**, **6.8 points** above Hy4 flash, with support for computer use in its WorkBuddy harness. It says Hy4.1 flash is better at tasks such as editing slides, working with documents and spreadsheets, and turning a single prompt into a frontend, including SVG graphics, 2D animations and code-generated images. The card names multi-app coordination and specialized professional workflows as active areas for improvement, and says Hy4.1 flash is priced the same as Hy4 flash with Hy4 pricing unchanged. vLLM and SGLang support is listed alongside Transformers deployment.

**Related:** [Tencent Releases Hy4-Preview, 770B Open-Weight MoE Model](/news/2026/08/28/tencent-releases-hy4-preview-open-weights/), [Tencent Opens 770B Hy4 Weights Under a License That Gates Large Model-as-a-Service Providers](/news/2026/11/23/tencent-opens-hy4-weights-under-custom-license/)

[Tencent Hy4.1-flash on Hugging Face](https://huggingface.co/tencent/Hy4.1-flash) · [GitHub](https://github.com/Tencent-Hunyuan/Hy4.1-flash) · [Channel](https://t.me/ai_machinelearning_big_data)
