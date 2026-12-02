---
layout: post
title: "Amazon Releases Ergo, an Open-Weights 1.1 Trillion Parameter Coding Model"
date: 2026-12-02
categories: news
---

Amazon's Frontier Model Research team released **Ergo** on December 1 under the Amazon Ergo Open-Weights License, a mixture-of-experts model with **1.1 trillion parameters** and **55 billion active per token**, a 1M-token context window, 128K maximum output and a June 2026 knowledge cutoff. Weights ship in three precisions on Hugging Face: MXFP4 at 626 GB, MXFP8 at 1.17 TB and BF16 at 2.22 TB. Input is text only.

Ergo scores **74.2** on DeepSWE against 77.9 for Kimi K3.1 Pro, 71.3 for Opus 5.5 and 71.2 for GPT-6 Astra, and Amazon ranks it first among U.S. open-weights models on all seven coding benchmarks it reports. The comparison is not uniform: Kimi still leads Terminal-Bench 4.0 at 63.3 against Ergo's 46.2 and Terminal-Bench Science 0.1 at 35.7 against 21.3, and on Amazon's held-out FMR-Bench the closed Opus 5.5 reaches 85.3 against Ergo's 65.4.

Serving runs on Trainium3 in Bedrock at more than **400 output tokens per second** for **$1 per million input tokens and $3 per million output**, with zero data retention. On FMR-Bench's AI SWE the model averages 14.3 minutes and $1.41 per task against Kimi's 21.7 minutes and $1.58. A Turbo mode on Trainium3SR reaches 2,200 tokens per second in limited preview, with pricing unannounced. On the blog's tables, rows marked independent come from public leaderboards and the rest are Amazon's own runs.

**Related:** [Moonshot Publishes Kimi K3.1 Pro Weights](/news/2026/11/04/moonshot-publishes-kimi-k3-1-pro-open-weights/), [Microsoft Prices MAI Code 2 at 40 Percent of GPT-6.1 Sol](/news/2026/11/19/microsoft-ignite-mai-code-2-and-licensed-weights/)

[Introducing Amazon Ergo](https://www.aboutamazon.com/amazon-ergo) · [Weights](https://huggingface.co/Amazon-FMR/Ergo) · [Channel](https://t.me/ai_machinelearning_big_data)
