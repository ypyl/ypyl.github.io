---
layout: post
title: "Google's MedGemma 2 Splits Into a 26B Server Model and an Offline 4B One"
date: 2026-12-04
categories: news
---

Google released **MedGemma 2** on 2026-12-03, built on Gemma 4, in two sizes: **MedGemma 2 26B**, a mixture-of-experts model activating 4 billion parameters for server and local hosting, and **MedGemma 2 E4B**, sized for phones, tablets and laptops with fully offline inference at the point of care.

The release targets clinical workflows rather than question answering. Google lists three capabilities developers can build on: querying and reasoning over electronic health records through **FHIR**, generating code that evaluates clinical scores in the developer's own environment, and retrieving source passages from PubMed or a hospital's own protocols so a clinician can verify a citation.

Both checkpoints are available now on Hugging Face, LiteRT-LM, llama.cpp, Ollama, Unsloth and MLX, and Google Cloud customers can deploy them through the Gemini platform. Google credits the 2025 MedGemma release with **more than 10 million downloads**, **over 1,000 derivative models** and a paper in Nature Medicine, and names Jacaranda Health's maternal health SMS platform in Tanzania and AIIMS New Delhi's outpatient triage and dermatology screening work as deployments. The company states that clinical use requires validation and oversight by clinicians.

**Related:** [DeepMind's CellGemma Picks CAR T Sensitizers and the Lab Confirms Them](/news/2026/12/02/deepmind-cellgemma-predicts-cell-responses/)

[Introducing MedGemma 2](https://blog.google/innovation-and-ai/technology/health/medgemma-2/) · [Channel](https://t.me/ai_machinelearning_big_data)
