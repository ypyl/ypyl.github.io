---
layout: post
title: "Cohere Releases Transcribe 2 and Transcribe 2 Nano Under Apache 2.0"
date: 2026-12-08
categories: news
---

Cohere released two open-weight speech recognition models under **Apache 2.0**: **Transcribe 2** at 2B parameters and **Transcribe 2 Nano** at 450M, both trained from scratch on 14 languages. Russian is not one of them.

On the seven English datasets of the Hugging Face Open ASR Leaderboard, Transcribe 2 records **4.39% word error rate**, 1.87 points better than Cohere's March 2026 model and 3.45 points better than Whisper large-v3. Across six European languages it reaches **2.55%**, against 2.79% for Microsoft MAI-Transcribe-2 and 2.45% for ElevenLabs Scribe v3, and on CHiME-6, distant microphones in multi-speaker rooms, it records **13.26%**, which Cohere puts 38% below Scribe v3. The 450M Nano model reaches 5.22% on English.

Both add automatic language detection from **4-second** segments, a verbatim mode that keeps fillers and repetitions and a clean mode that drops them, and word timestamps accurate to **10 ms** through transformers or 80 ms in vLLM. The encoder also works as a forced aligner, giving timings for audio that is already transcribed.

**Related:** [Microsoft Ships Its First Streaming Transcription Model and Multilingual Voice Models](/news/2026/10/03/microsoft-mai-transcribe-2-streaming-mai-voice-2-1/), [Nvidia Releases Nemotron 3.5 Transcribe for 40 Languages](/news/2026/10/29/nvidia-releases-nemotron-3-5-transcribe/)

[Cohere Transcribe 2](https://cohere.com/blog/transcribe-2) · [Weights](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) · [Channel](https://t.me/ai_machinelearning_big_data)
