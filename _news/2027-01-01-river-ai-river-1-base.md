---
layout: post
title: "River AI Releases River-1-Base, a 2.66T-Parameter Open-Weight Model Built by Four People in 60 Days"
date: 2027-01-01
categories: news
---

River AI released **River-1-Base** on **2026-12-31**, a **2.66-trillion-parameter** open-weight foundation model that activates **52.8B parameters per token** (**50.4x sparsity**) with a native **1M-token context**. The Mixture-of-Experts architecture routes every layer across **1,536 experts**, and the model was trained on **15.42 trillion tokens**.

The company says a team of **4** built the model in about **60 days** on **2,304 NVIDIA GB300 GPUs**, with a run of roughly **1.38 million GB300 GPU-hours** and an estimated all-in cost of about **$7.5 million** at an example $5.45 per hour market rate. River AI reports **57.3% MFU** sustained BF16-equivalent and **97.7% rolling 24-hour goodput**, and says the model outperforms base and post-trained models built with 2x to 10x more pretraining compute.

Weights are on Hugging Face under the **river-open-model-license**. The model card states River-1-Base is a pretrained base checkpoint, not an instruction-tuned or chat model, and expects raw document or code completion prompts.

[Introducing River-1-Base](https://river.ai/river-1-base) · [River-1-Base on Hugging Face](https://huggingface.co/riverai-org/River-1-Base) · [Channel](https://t.me/machinelearning_interview)
