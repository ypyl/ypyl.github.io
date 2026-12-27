---
layout: post
title: "Ant Group Open-Weights Ling-3.3-Flash With 1M Context and 41 on AA Index"
date: 2026-12-26
categories: news
---

Ant Group's inclusionAI published **Ling-3.3-flash** on Hugging Face on **2026-12-26** under the **MIT** license, a native multimodal mixture-of-experts model with **560B total parameters** and **25B active per token** that accepts text, image and video input in a **1M-token** context window. Its architecture has 72 Transformer layers, 63 KDA attention layers plus 9 CSA layers, 512 routed experts and one shared expert with 8 activated per token. At the same parameter scale as Ling-3.2-flash, the model scores **41** on the **Artificial Analysis Intelligence Index v5.1.1**, up 11 points from 30.

The model card reports larger gains on scientific and agentic benchmarks: Terminal-Bench-Science 0.1 rises from **19.1% to 39.0%**, HLE Diamond from **18.5 to 37.1**, and AutomationBench-AA from **64.4 to 78.7**. On GDP.pdf it meets every requirement on **38.0%** of tasks against 24.8% for the previous model, and on AA-Omniscience it cuts the hallucination rate from **34.7% to 20.8%** while accuracy rises from **31.8% to 34.0%**. The model card lists SGLang and vLLM recipes including a DSpark speculative decoding draft model for 1M-context serving on 8 H20-3E or H200 GPUs or 4-GPU Blackwell nodes.

Ant Group also published **Ling-Harness**, an MIT-licensed long-horizon terminal coding agent harness built on pi, with deterministic output guards, context compaction fidelity and verification loops.

**Related:** [Tencent Opens 770B Hy4 Weights Under a License That Gates Large Model-as-a-Service Providers](/news/2026/11/23/tencent-opens-hy4-weights-under-custom-license/)

[Ling-3.3-flash on Hugging Face](https://huggingface.co/inclusionAI/Ling-3.3-flash) · [Ling-Harness on GitHub](https://github.com/inclusionAI/Ling-Harness) · [Channel](https://t.me/ai_machinelearning_big_data)
