---
layout: post
title: "Perplexity's Hydra 1 Flash Is an Open Model Trained to Run Agent Teams"
date: 2026-12-17
categories: news
---

Perplexity released **Hydra 1 Flash** under the **MIT** license on **2026-12-17**, an open-weights model post-trained with pure reinforcement learning so that several copies of it can work as a team on web research. Under the hood it is a **321B-parameter** mixture of experts with **8 of 288** experts active per token, built from **GLM-5.3-Flash**. Peers share the same policy weights, run web searches and code in a JavaScript sandbox, and coordinate asynchronously over a shared message board, with **no supervision on inter-agent messages**: the RL training used rank-32 LoRA and CISPO across about **212B tokens**, **12,000 sandboxes** and **1,000 NVIDIA GB300 GPUs** in around five days.

The scaling result is the claim to check. On the WANDR benchmark, going from one agent to four at high effort raises mean reward from **65.5%** to **80.6%** while modelled latency falls from **97** to **69.3 minutes**, and the harness generalises zero-shot to teams of 8 and 16 even though training topped out at four. As a single agent, the model improves over its GLM base by **more than 35 percentage points** at matched effort, outscores Claude Sonnet 5.5, and matches Claude Opus 5.5 at a lower cost per task, per the model card.

Independent numbers come from Vals AI under external harnesses. On **Legal Research Bench v2**, Hydra ranks first among open-weight models as of **2026-12-16**, scoring **55.77% at $0.09** against **47.60% at $0.23** for GLM-5.3-Flash; on **Finance Agent v2.1** it improves on the base model, **63.52% at $0.06** against **60.59% at $0.07**. The weights are FP8-GPTQ and the Rust harness and CLI are at github.com/perplexityai/hydra under MIT, with a technical report covering the training method.

[Perplexity Hydra 1 Flash model card](https://huggingface.co/perplexity-ai/hydra-1-flash) · [Channel](https://t.me/ai_machinelearning_big_data)
