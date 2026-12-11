---
layout: post
title: "Google Releases Gemini Transcribe 1 and Live 1 for 8-Hour Audio"
date: 2026-12-11
categories: news
---

Google released two speech-to-text models on 2026-12-10. **Gemini Transcribe 1** is built for batch work: audio up to **8 hours in one request**, word-level timestamps, and separation of up to **8 speakers** on recordings shorter than 15 minutes, across **93 languages**. **Gemini Transcribe Live 1** streams in real time for voice agents and 8 kHz phone audio, across **88 languages**.

The accuracy figures Google publishes come from two leaderboards. On Artificial Analysis, Live 1 reaches a **2.6% streaming word error rate, ranked third overall**, and Transcribe 1 reaches **2.2% non-streaming, down from 2.6%** for Gemini 3.5 Transcribe. On Voice Arena, Live 1 ranks first for streaming on both word error rate and entity accuracy, and holds that lead across all seven evaluated accents.

Both models take up to **1,000 custom terms** per request to bias recognition toward names, ticker symbols and drug names, and return language tags so an application can route or format by locale. Transcribe 1 also processes pre-recorded audio about **30% faster** than its predecessor. Both are available now in Google AI Studio and the Gemini API, and Google says they are rolling out in the Gemini app and YouTube captions.

**Related:** [Cohere Releases Transcribe 2](/news/2026/12/08/cohere-releases-transcribe-2/), [Google Releases Gemini 4 Live and Live Translate](/news/2026/12/03/google-gemini-4-live-live-translate/)

[Accurate, robust transcription for real-world audio](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) · [Channel](https://t.me/ai_machinelearning_big_data)
