---
layout: post
title: "Coding Agents Beat a Best-of-18 Compressor Oracle on 42 of 49 Files by Writing Decompressors"
date: 2026-12-30
categories: news
---

A Google Research paper submitted to arXiv on **2026-12-27**, **Data Compression via Coding Agents** by Yaniv Leviathan, treats compression as a programming task: an autonomous coding agent reads the input file and writes a self-contained decompressor program tailored to that file. Across **49** real files, the method beat an oracle that picked the best of **18** general-purpose and domain-specific compressors for each file on **42 of 49** files, cutting aggregate compressed size by **23.7%** (from **253.9 MB** input to **29.7 MB** versus **39.0 MB** for the oracle) and decoding **5.1x faster** overall. The decode step does not need a model, only the generated program.

On the complete **212 MB Silesia Corpus**, the agent won **11 of 12** files and compressed the corpus to **21.89 MB** at **0.826 bits per byte**, against **27.94 MB** for the oracle and **27.33 MB** for the best published unbounded per-file open-source results. On **14** unseen late-2026 files it won **12 of 14**, reducing aggregate size by **35.0%** with decode **5.0x faster**. Compression improved with the time budget, from 10 minutes to 4 hours, and from Gemini 3.5 Flash-Lite (1 of 49 wins) to Gemini 4 Hydrogen (36 of 49) and Gemini 4 Neon (42 of 49). The paper's main trade-off is compute cost: the agent spent up to four hours searching for a compact program for one file.

[Data Compression via Coding Agents](https://arxiv.org/abs/2612.43157) · [Channel](https://t.me/machinelearning_interview)
