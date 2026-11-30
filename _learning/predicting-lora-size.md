---
name: Predicting LoRA size for any dataset
link: https://engram.com/blog/lora-size
category: Guide
date: 2026-11-27
tags: [2026-11-27, lora, fine-tuning, llm, information-theory, evaluation]
description: "Engram's method for picking a LoRA rank before training: measure the dataset's size in bits under the base model, then read the required rank off a measured capacity curve, within about 5% of the rank that fits 95% of the data. Also quantifies the trade: learning 10 KB of new information forgets roughly 12 KB of what the model already knew."
---
