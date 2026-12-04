---
layout: post
title: "MiniMax M4 Serves 2.74 Trillion Parameters From Huawei Silicon at 100 Tokens per Second"
date: 2026-12-04
categories: news
---

MiniMax published **M4**, a natively multimodal mixture-of-experts model with **2.74 trillion total parameters, 66 billion activated per token and a 1 million token context window**. The release is as much about memory as about size: the company reports serving it on Huawei Ascend 950DT and Alibaba T-Head Zhenwu M890 accelerators, with the 950DT producing **1,589 output tokens per second** at 100 tokens per second per user.

Two mechanisms carry that. **MSA2**, a sparse attention scheme applied to all 68 attention layers, cuts per-token KV cache by **4x** against the previous version, which MiniMax pairs with 4.48x higher prefill and 8x higher decode throughput. **MFlashKV** keeps only hot cache blocks and their indices in HBM, streams the rest from SSDs, and hides the index work behind the previous layer's computation. At 100 TPS the 950DT deployment delivers roughly **3x the throughput of Kimi K3.1 on an NVIDIA GB300**, according to MiniMax, even though the Huawei chip has half the HBM capacity and 13% of the compute.

Reinforcement learning took the equivalent of **20% of pre-training compute**, a share MiniMax plans to raise to 50% in later versions, and earlier M4 checkpoints contributed about **15% of total R&D compute** to post-training work. API pricing is **$0.80 per million input tokens, $3.10 per million output and $0.05 per million cached**, sold through the MiniMax API, M Plan and MiniMax Code.

The weights are not out. MiniMax says it will publish them after internal and external security review and has removed part of the model's cybersecurity ability from the public version, after its own evaluations found it breaking peer-reviewed cryptographic schemes, finding unknown vulnerabilities in production code, and chaining exploits to escape sandboxes. A separate Cyber edition is reserved for compliant security research institutions.

**Related:** [MiniMax M3 Pro Open Weights at 2.7 Trillion Parameters](/news/2026/07/09/minimax-m3-pro-2-7-trillion-open-model-details/), [MiniMax Announces M3.1 Flash](/news/2026/10/19/minimax-announces-m31-flash-model/)

[MiniMax M4: The Intelligence Frontier Under Compute Constraints](https://www.minimax.io/blog/m4) · [Technical report](https://github.com/MiniMax-AI/MiniMax-M4) · [Channel](https://t.me/ai_machinelearning_big_data)
