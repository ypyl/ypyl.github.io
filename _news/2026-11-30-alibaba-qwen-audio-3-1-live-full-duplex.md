---
layout: post
title: "Alibaba Puts a Live Voice Model and a Background Reasoner in One Speech Endpoint"
date: 2026-11-30
categories: news
---

Alibaba added **Qwen-Audio-3.1-Live** to QwenCloud on 2026-11-30, a real-time full-duplex voice service that runs two models at once. A foreground voice model reads intent, speaks and manages turn-taking, while a configurable background reasoning model plans, calls tools and runs the actual task. The assistant keeps the conversation going while that work proceeds and folds progress and results into later turns.

Calls work in two modes. In **Client mode** the application owns the context, invokes its own agents or business workflows and hands results back to the foreground model. In **Responses mode** the service calls the background reasoning model and integrates what it returns. Both support function calling, and both accept text and audio in and return text and audio out.

Pricing is **$0.00071 per second of audio**, about $2.56 per hour of speech, against a 64K maximum input, 100,000 tokens per minute and 60 requests per minute.

[Qwen-Audio-3.1-Live model page](https://www.qwencloud.com/models/qwen-audio-3.1-live) · [Channel](https://t.me/ai_machinelearning_big_data)
