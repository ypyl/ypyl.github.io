---
layout: post
title: "Alibaba Opens Qwen4-35B-A3B Weights With 3 Billion Active Parameters"
date: 2026-12-04
categories: news
---

Alibaba published **Qwen4-35B-A3B** on Hugging Face under **Apache 2.0**, the first open checkpoint in the Qwen4 family and the one built on the architecture of the 2.4 trillion parameter Qwen4-Max. The model card lists **35 billion parameters with 3 billion activated per token**, plus **20 billion n-gram embedding parameters** and 2 billion for multi-token prediction, chosen from **256 experts with 8 routed and one shared expert active**.

The architecture is 40 layers alternating Gated DeltaNet linear attention with Qwen Sparse Attention, a 10 million entry bigram and trigram table read at layer 2, and a native context of **1,048,576 tokens**. Reasoning is controlled through `reasoning_effort` at four levels, `xhigh`, `high` (the default), `low` and `off`.

Serving support is listed for Hugging Face Transformers, vLLM, SGLang and TokenSpeed, with a managed endpoint on Qwen Cloud under the name `qwen4-35b-a3b`. The 3 billion active parameters cut compute per token, not the memory footprint: the full 35 billion parameter weight set still has to fit, and the n-gram table adds the 10 million entry lookup layer.

**Related:** [Alibaba Ships Qwen4-Max with 2.4 Trillion Parameters and 62% Lower Cost per Task](/news/2026/11/16/alibaba-releases-qwen4-max/)

[Qwen4-35B-A3B model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) · [Channel](https://t.me/ai_machinelearning_big_data)
