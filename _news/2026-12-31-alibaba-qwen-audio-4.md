---
layout: post
title: "Alibaba Releases Qwen-Audio-4 in Three Models for Live Voice, Transcription and Speech Synthesis"
date: 2026-12-31
categories: news
---

Alibaba added the **Qwen-Audio-4** family to QwenCloud on **2026-12-31**: a full-duplex live voice model, an ASR model and a TTS model, each with its own model page.

**Qwen-Audio-4-Live** is a natively full-duplex speech service built on the same foreground speech model plus background reasoning model split as the 3.1 version. It handles bidirectional interruptions, semantic turn-taking from intonation and pauses, and a **Standby mode** for idle periods on persistent connections. The page prices active sessions at **$0.00065 per second** and standby at **$0.000325 per second**, with a **64K** maximum input, **100,000 tokens per minute** and **60 requests per minute**.

**Qwen-Audio-4-ASR** returns speaker-attributed transcripts with timestamps, handles overlapping speech, code-switching, dialects, custom hotwords, historical context and visual context. It costs **$0.00003 per second of audio** at **600 requests per minute**.

**Qwen-Audio-4-TTS** separates voice identity from speaking style, supports emotion and paralinguistic tags in the prompt text, duration control, word emphasis, voice cloning modes and FineTag control. It costs **$0.20 per 10,000 characters** at **180 requests per minute**, with a **1M-token** context.

**Related:** [Alibaba Puts a Live Voice Model and a Background Reasoner in One Speech Endpoint](/news/2026/11/30/alibaba-qwen-audio-3-1-live-full-duplex/)

[Qwen-Audio-4-Live](https://www.qwencloud.com/models/qwen-audio-4-live) · [Qwen-Audio-4-ASR](https://www.qwencloud.com/models/qwen-audio-4-asr) · [Qwen-Audio-4-TTS](https://www.qwencloud.com/models/qwen-audio-4-tts) · [Channel](https://t.me/ai_machinelearning_big_data)
