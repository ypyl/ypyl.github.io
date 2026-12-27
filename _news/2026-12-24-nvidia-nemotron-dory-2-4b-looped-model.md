---
layout: post
title: "NVIDIA Releases Nemotron Dory2.0 4B, a Looped Model That Teaches Itself"
date: 2026-12-24
categories: news
---

NVIDIA published **Nemotron-Labs Dory2.0 4B** on **2026-12-22**, a **4B-parameter** dense hybrid language model whose shared **24-layer** recurrent block can run up to **four times per token** without adding parameters. The 52-layer model combines Gated DeltaProduct layers with full attention, supports contexts up to **256K tokens**, and ships with open weights in **BF16, NVFP4 and GGUF** formats. Going from one to four loops raises AIME25 from **74.8 to 94.6**, SWE-bench Verified from **47.1 to 65.5**, and the average over NVIDIA's 13 benchmarks from **43.3 to 58.6**, while generating **44% fewer output tokens** at four loops than at one.

The model is trained with **depth distillation**, in which the model at a higher loop count teaches the same model at a lower one. NVIDIA says this raised the one-loop average from **38.5 to 43.3** and narrowed the gap between one and four loops from **19.6 to 15.3 points**. It also adds adaptive-delta loop updates and loop conditioning so each layer knows where it sits in the requested loop budget. At two loops, NVIDIA estimates a lower cost per solved task than at one loop on **10 of 13** benchmarks, and last-loop KV caching keeps attention KV memory at its one-loop size for any loop count. The company says all benchmark scores were measured by NVIDIA with a consistent harness.

**Related:** [Z.ai Releases GLM-5.4, Its First Flagship Built on a Loop Transformer](/news/2026/11/23/zai-releases-glm-5-4-loop-transformer/), [The Information Reveals Astra's Recurrent Depth Architecture and Hidden Reasoning Concerns](/news/2026/09/02/openai-astra-recurrent-depth-architecture-revealed/)

[Dory2.0 4B: A Looped Language Model That Teaches Itself](https://research.nvidia.com/labs/nemotron/dory2.0/) · [Channel](https://t.me/ai_machinelearning_big_data)
