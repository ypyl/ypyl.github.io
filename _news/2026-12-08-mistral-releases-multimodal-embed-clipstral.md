---
layout: post
title: "Mistral Releases Multimodal Embed, a 1.24B Model for Image, Video and Text Retrieval"
date: 2026-12-08
categories: news
---

Mistral released **Mistral Multimodal Embed**, also called **Clipstral**, on 2026-11-30: an open-weight model under **Apache 2.0** that puts images, video clips and multilingual text into one embedding space. At **1.24B parameters** it is built from a 409M vision transformer, a 50M spatio-temporal video encoder and a 783M text encoder.

The comparison covers **14 open encoders on 37 benchmarks**. Mistral says Clipstral has the strongest image and video retrieval among open models up to **4B parameters**, and on XM3600 image-text retrieval it reaches **59.7 R@1 across 36 caption languages**, holding 57.8 in the 35 non-English languages where several English-focused baselines fall below 15.

The gap it targets is preprocessing rather than size: earlier open encoders cap text at 32 to 77 tokens, mostly handle English only, and many skip video, while Clipstral takes images and clips at native resolution and aspect ratio. Weights and the technical report are on Hugging Face.

**Related:** [Mistral Trains a 1.5B Physics Model to Predict Crash Deformation in Seconds](/news/2026/12/06/mistral-crashtral-crash-physics-model/)

[Mistral Multimodal Embed](https://mistral.ai/news/mistral-multimodal-embed/) · [Weights](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B) · [Channel](https://t.me/vistehno)
