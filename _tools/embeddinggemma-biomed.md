---
name: EmbeddingGemma for Biomedicine
link: https://huggingface.co/google/embeddinggemma-biomed
category: AI Model
date: 2026-12-18
tags: [2026-12-18, embeddings, biomedical, open-weights, google, on-device, rag]
description: "Google DeepMind's open embedding model for health AI: 270M parameters for text only or 440M for text and images, all projected into one 768-dimensional space inside a 740M checkpoint that keeps EmbeddingGemma 2's 300M audio encoder, with an 8,192-token context that takes a full radiology report or four-view mammogram in one pass. Outperforms baselines on 32 of 33 primary biomedical benchmarks in the model card, surpasses MedSigLIP (nearly twice its active size) on 26 of 27 imaging and clinical text tasks, and leads all six single-cell linear-probe benchmarks over scFoundation and Geneformer. Weights run in about 550 MB text-only or 880 MB multimodal, compress under 200 MB with LiteRT-LM for phones, and load in Transformers, vLLM, SGLang, MLX, llama.cpp and Ollama under the HAI-DEF terms; Matryoshka truncation from 768 to 256 dimensions cuts index storage up to 3x."
---
