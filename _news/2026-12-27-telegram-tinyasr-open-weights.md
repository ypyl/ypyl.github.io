---
layout: post
title: "Telegram Open-Sources TinyASR, a 30-38 MiB Speech-to-Text Model Family for 75 Languages"
date: 2026-12-27
categories: news
---

Telegram published **TinyASR** under its TelegramMessenger organization on Hugging Face: a lightweight speech recognition library and a family of quantized **INT4** models with matching float32 checkpoints, covering **75 languages** in roughly **30-38 MiB per model** (about **46 MB** loaded in memory). The organization ships **38 ASR language packs** plus **40 float32 checkpoints**, including 30 original training checkpoints and 10 dequantized runtime checkpoints. The code lives in the Rust library at `dkaraush/tinyasr`, with a C API and WebAssembly build, under GPL-3.0-or-later.

The model card reports about **39x realtime** inference on a Samsung Galaxy Z Fold7, about **120x realtime** on an Apple M5 Pro with four threads, and about **60x realtime** in Chrome with the same chip in full-context second-pass mode (`beam=4`). TinyASR supports streaming with a second pass for finished recordings, punctuation, capitalization, word timestamps, paragraph splitting for long text through a 700 KB `tinypar` model, Silero VAD and end-of-turn detection. A separate `tinylid` model covers spoken language identification for **78 languages** in about **4 MiB**.

The models were trained primarily on the YODAS v3 corpus from ESPnet, a set of Creative Commons-licensed YouTube audio, and the Uzbek model was trained with kotib.ai. The card warns that the GPL-3.0-or-later license covers the library and weights, so apps that distribute them must release their source code.

**Related:** [OpenAI Releases GPT Transcribe and GPT Live Transcribe](/news/2026/07/30/openai-releases-gpt-transcribe-and-gpt-live-transcribe/), [Cohere Releases Transcribe 2 and Transcribe 2 Nano Under Apache 2.0](/news/2026/12/08/cohere-releases-transcribe-2/)

[TelegramMessenger/TinyASR on Hugging Face](https://huggingface.co/TelegramMessenger/TinyASR) · [tinyasr on GitHub](https://github.com/dkaraush/tinyasr) · [Post](https://x.com/alex_verem/status/2137141195671478284)
