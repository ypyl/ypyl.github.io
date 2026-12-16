---
layout: post
title: "Google Ships Gemini Titanium, a Cyber Model That Found 140 Unknown Chrome Bugs"
date: 2026-12-16
categories: news
---

Google published **Gemini Titanium** on **2026-12-16**, a frontier cybersecurity model it prices at **$6 per million input tokens and $30 per million output**. At launch it goes to approved partners through a new **Fairwind Beacon** tier of its Fairwind Program, aimed at vetted critical-infrastructure operators, allied governments and authorized red teams. Titanium is being rolled into Google's CodeMender patching agent and into Wiz's Red Agent, and the blog is explicit that its cyber safeguards are configurable for this vetted access while chemical, biological, radiological and nuclear controls stay fixed.

The Chrome number is the loudest. Inside Chromium's multi-process C++ codebase the CodeMender pipeline found **5x more verified vulnerabilities** than competing models in its class, including **140 previously unknown** ones, and generated better patches than other leading models in **over 97%** of cases. In Wiz's evaluation, Titanium chained a buried route in a JavaScript file through an internal proxy allowlist bypass to unauthenticated cloud access in **15 minutes** inside one run, after **370+ prior agent-hours** had found zero critical issues. Mandiant reported it rebuilt **99.05%** of a standalone program byte-for-byte against under **1%** for the previous cyber model, and on a 9-computer test network with 37 planted vulnerabilities it reached all known privilege-escalation paths in under two hours.

Through an early testing program, five outside researchers had the model for **48 hours** and reported **more than 100 zero-days** on critical systems, all going through responsible disclosure. On published evaluations Titanium scores **92.2%** pass@1 on SEC-bench Pro, **63.5%** on ExploitBench PLUS Chrome arbitrary code execution and **100%** on the earlier ExploitBench V8, **14.6 points** above Gemini 4 Neon on WebExploitBench v1.2, **99.2%** on SRE-Bench, and cuts indirect prompt-injection attack success to **0.3%** at 15 attempts in Gray Swan's v2.0 benchmark against **2.3%** for Neon.

**Related:** [Google Slots Gemini 4 Neon Between Carbon and Hydrogen](/news/2026/11/19/google-releases-gemini-4-neon/), [Open-Weight Kimi K3.1 Pro Matches Claude Mythos 5 on AISI's Cyber Ranges](/news/2026/12/10/aisi-kimi-k3-1-pro-cyber-ranges/)

[Advancing frontier cyber defense with Gemini Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · [X post](https://x.com/googleai/status/2133231268032651678)
