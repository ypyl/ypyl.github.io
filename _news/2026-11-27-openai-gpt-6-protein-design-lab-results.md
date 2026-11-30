---
layout: post
title: "OpenAI's GPT-6 Models Design Proteins Without Specialized Biology Models, and 35 of 322 Bind in the Lab"
date: 2026-11-27
categories: news
---

OpenAI [published](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) results on November 24 from lab tests of proteins designed by **GPT-6.2** using reasoning and code alone, with no specialized biology model generating the structures. The preprint is titled *GPT-6 as a Universal Foundation Model for Protein Biology: Beyond Specialized Models*.

With research partner Onava, 322 minibinders designed by GPT-6.2 were made and tested against five targets: **35 (10.9%) showed evidence of binding**, split as 5 for PD-L1, 3 for IL-7Rα, 1 for TrkA, 8 for VEGF-A and 18 for IL-17A. Where GPT-6.2 also supplied the amino acid sequence for three unpublished shapes, **14 of 107 designs (13.1%) bound**. Redesigning the binding loops of six small antibodies kept binding in **128 of 182 designs (70%)** to IL-4Rα, and **179 of 272 fragments (66%)** of five therapeutic antibodies held their target after about half of each loop was rewritten.

The limits are stated in the post. Specialized models still selected candidates before anything reached the bench: Boltz-2, OpenDDE and ESMFold2 filtered designs, SolubleMPNN supplied sequences for the first experiment, and ProteinMPNN provided the baseline sequence for the second. OpenAI says the work does **not** establish zero-shot end-to-end de novo design, and that predicting a complete structure from a sequence remains well behind dedicated structure models. Binding is also the only property tested: specificity, stability and biological activity are open.

**Related:** [OpenAI Launches GPT-Rosalind](/news/2026/04/19/openai-launches-gpt-rosalind/), [OpenAI Puts GPT-Rosalind Behind a Biodefense Access Tier](/news/2026/05/30/openai-gpt-rosalind-biodefense/)

[OpenAI: GPT-6 protein design](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) · [Channel](https://t.me/ai_machinelearning_big_data)
