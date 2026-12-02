---
layout: post
title: "DeepMind's CellGemma Picks CAR T Sensitizers and the Lab Confirms Them"
date: 2026-12-02
categories: news
---

Google DeepMind released **CellGemma** on December 1 under Apache 2.0, a model built on Gemma 4 E4B and trained on more than **564 million cell states** that predicts how human cells shift gene activity in response to small-molecule drugs, cytokines, CRISPR edits and patient tumor treatments, including combinations of genetic changes. It is one sixth the size of DeepMind's 27B model from last year and runs on a single workstation GPU.

Three design choices carry the result. Nearly **20,000 dedicated tokens** give each human gene a single unit instead of fragments, so a cell is encoded as an ordered list of its active genes. Each prediction is conditioned on molecular structure for chemical drugs, or on local protein networks for genetic and cytokine targets. Output is restricted to the genes that move relative to the population average, instead of the thousands of unchanged background genes. DeepMind reports that the last choice captures nearly **50% more true biological signal** than a statistical average and makes CellGemma the only model in its study to beat that average across all **32 benchmark evaluations**.

The predictions then went to the bench. DeepMind ran more than a million virtual simulations across a genome-wide screen of nearly 20,000 genes and a chemical screen of 15,000 drugs to find compounds that raise **GPNMB**, the antigen its CAR T therapy targets. In thyroid cancer cell lines with low or undetectable GPNMB, several prioritized drugs raised surface protein levels, and pretreating the cells before co-culture let GPNMB CAR T cells clear them where CAR T alone could not. DeepMind describes the result as a laboratory proof of concept, not a therapy.

**Related:** [OpenAI's GPT-6 Models Design Proteins Without Specialized Biology Models](/news/2026/11/27/openai-gpt-6-protein-design-lab-results/)

[CellGemma](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/) · [Model card](https://gemma.ai/models/cellgemma/model-card/) · [Channel](https://t.me/ai_machinelearning_big_data)
