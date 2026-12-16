---
layout: post
title: "Sakana Releases an Apache-2.0 Coding Agent Paired With the Fugu Max v2 Orchestrator"
date: 2026-12-15
categories: news
---

Sakana AI released **Sakana Code** on **2026-12-15**, an open-source coding agent whose core engine and CLI are under **Apache-2.0**, with a macOS desktop app and a CLI for macOS and Linux. Alongside it came **Fugu Max v2**, an orchestration model that splits a task across open, closed and custom models and picks one for each stage. The two are designed as a pair: Sakana says its harness is tuned around Fugu, and the stated goal is a loop in which execution signals from the harness improve the model while the model refines the harness.

The harness is built to be swapped out. The control loop, toolset, middleware and UI are plugins, system prompts are editable templates, and custom middleware can run as WebAssembly inside the harness. Beyond code, the agent is aimed at documents, datasets and spreadsheets turned into cited reports and charts, and it can pull single files from Google Drive without full-drive access. Fugu Max v2 is also sold through the API at **$1 per million input tokens, $4.50 output and $0.10 cached**; new accounts get $10 in credits until 2027-01-31.

The numbers are Sakana's own. On eight benchmarks run under the harness-agnostic protocol from Artificial Analysis and OpenRouterBench, the company says Fugu Max v2 beats **GPT-6.2 Astra**, **Gemini 4 Neon** and **Claude Fable 5.2** on Terminal-Bench 4.0, SWE-Atlas-QnA and DeepSWE, in some cases at an order of magnitude lower cost per task, and comes within a few points on Terminal-Bench-Science 0.1 at one-tenth to one-thirtieth of their cost. For the harness itself, Sakana reports that Sakana Code with Fugu Max v2 reached the highest average resolve rate among the tested harnesses at the xhigh setting, **75.4% at $0.57 per task**, and that with the model fixed at GPT-6.2 Sol, Sakana Code scored higher than Codex. Those are vendor results without third-party replication yet; the release's headline charts were not published as text.

[Sakana Code and Fugu Max v2: Closing the Loop for Evolving Agents](https://sakana.ai/sakana-code-release/) · [Channel](https://t.me/ai_machinelearning_big_data)
