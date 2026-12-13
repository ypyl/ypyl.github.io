---
layout: post
title: "WeaveLayer Beats vLLM and SGLang on Throughput, Built by One Engineer Directing Agents"
date: 2026-12-12
categories: news
---

A single-author paper posted on **2026-12-02** describes WeaveLayer, an inference framework one engineer develops by directing coding agents, and reports it leading the official vLLM and SGLang numbers on the same benchmark. On **DeepSeek-V4.1-Flash** under InferenceX AgentX on **NVIDIA GB300**, it beats vLLM by a median **144%** and SGLang by **70%** in throughput per GPU at equal interactivity in aggregated serving, and by **15%** and **21%** in disaggregated serving.

The method is the interesting part. Changes are written, independently reviewed, debugged and refactored by agents, and no human reviews them line by line. The engineer keeps direction, architecture and code taste, and reviews the modules he cares about. The design makes that workable: AI acts as the compiler, code is the intermediate representation, and a model is a weave of self-contained operators, so most changes stay local to one operator instead of rippling through the serving stack.

The framework is also not tied to language models. It serves vision-language, speech and video models through the same operator abstraction, and the author says the throughput ceiling rises further with its own aggregated configurations: **80%** more peak throughput and **21%** more peak interactivity than the best vLLM or SGLang result, at matched precision under the benchmark's rules. The benchmark ran two months after the model's release, so the comparison is against production frameworks that had time to tune.

[WeaveLayer: A General-Purpose Inference Framework Designed to Be Built by Coding Agents](https://arxiv.org/abs/2612.03253) · [Channel](https://t.me/machinelearning_interview)
