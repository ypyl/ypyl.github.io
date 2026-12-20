---
layout: post
title: "Anthropic Will Block LLM Pretraining Research in Its Next Opus Model, But Not in Its Own"
date: 2026-12-20
categories: news
---

Anthropic co-founder and Responsible Scaling Officer **Sam McCandlish** wrote on **2026-12-18** that the company is expanding safeguards on Claude's use for AI research. Starting with its **next Opus model**, it will block work on LLM pretraining, tokenizers, model architectures, optimizers and scaling at all model sizes. Most reinforcement-learning and kernel work is not blocked yet, and ordinary coding and machine learning on non-LLM models are untouched. Blocked work falls back to an earlier Claude model automatically in the apps, with an opt-in for API developers, and Anthropic says the blocks will be visible.

The other half of the policy is a training change already live since **Fable 5.2** in November, which limits how fast publicly released models improve at pretraining methods, architectures and kernels by limiting what the model knows, rather than triggering on a request. Anthropic reports Fable 5.2 measured at least as high on honesty as a version trained without the changes, **1,137 vs 1,118 Elo**, with hallucination and coding differences within noise. It also admits a past mistake: a June safeguard that weakened responses without telling users was wrong, and changed to a visible fallback after feedback.

The stated motive is **compute multipliers**, algorithmic findings that cut the chips needed for a given capability and compound when stacked, which McCandlish argues are easy to find cheaply, spread through papers or job changes, and hard to recall once shared. The post also defends the asymmetry directly: Anthropic uses agents internally to build AI and its internal research models do not carry these limits. It says that when its own models find a multiplier the company can guard it and slow down, and when a released model helps someone else find one it cannot. It also says it delayed its next major pretraining run by at least **six weeks** for security and alignment work and is testing a **14-day** waiting period before using new frontier models on capabilities research. It concedes some legitimate and some unrelated work will be falsely blocked.

[Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research) · [Channel](https://t.me/vistehno)
