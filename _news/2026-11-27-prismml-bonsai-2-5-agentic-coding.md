---
layout: post
title: "PrismML's Bonsai 2.5 27B Keeps the 5.9 GB Footprint and Lifts SWE-bench Verified from 60.8% to 75.6%"
date: 2026-11-27
categories: news
---

PrismML [released](https://prismml.com/news/bonsai-2-5-27b) **Ternary Bonsai 2.5 27B** on November 24, an update to the ternary-quantized 27B model built on **Qwen3.8 27B** that keeps the earlier release's **5.9 GB** footprint. The work went into long chains of tool calls: the model completes tasks in fewer turns, uses fewer tokens, and loops and overthinking less often than Ternary Bonsai 2.

The gap to the full-precision base model narrowed on every agentic benchmark PrismML published. **SWE-bench Verified: 75.6%** against 60.8% for Bonsai 2 and 80.6% for Qwen3.8 27B. **AppWorld: 90.5** against 51.2 and 93.2. **DeepSWE v1.1: 27** against 0 and 30.1. **Terminal-Bench 2.1: 60.1** against 52.8 and 70.8. **τ³-Bench: 73.9**, which edges past the base model's 72.8. Two results do not improve: **BigCodeBench 60.3** against 57.2 but below the base model's 61.5, and **LiveCodeBench v6 83.0** against 83.8 for Bonsai 2.

Speed on a single H100 is **291 tokens/s** with MTP and 3,200 tokens/s prefill on a 2,000-token prompt; an RTX 4090 manages 204 tokens/s with MTP. Weights are **Apache 2.0** and run on NVIDIA and Intel GPUs through llama.cpp and on Mac, iPhone and iPad through MLX.

**Related:** [PrismML Releases Bonsai 27B: Extreme Compression for Local AI](/news/2026/07/16/prismml-bonsai-27b-extreme-compression/), [llama.cpp and GGML Reach 1.0](/news/2026/11/13/llama-cpp-and-ggml-reach-1-0/)

[Bonsai 2.5 27B announcement](https://prismml.com/news/bonsai-2-5-27b) · [Weights on Hugging Face](https://huggingface.co/collections/prism-ml/bonsai-25-27b) · [Channel](https://t.me/ai_machinelearning_big_data)
