---
layout: post
title: "Google Research Agents Solve 19 of 20 NMR Structure Problems on First Try"
date: 2026-12-24
categories: news
---

Google Research published an agentic NMR structure elucidation system on **2026-12-23** that combines rule-based chemistry checks, 3D machine learning, physics-based NMR simulation and a multi-agent harness built on **Gemini 4 Argon** and Antigravity's `/teamwork`. On a 20-compound experimental benchmark from the public NMRBank database, with 18 problems from NMRGym's held-out test set, the agent team found the exact structure as its top guess in **19 of 20** cases (**95.0%**) and included it in its top three in all **20** (**100%**). Its mean top-1 Morgan Tanimoto similarity was **0.98**, with the single top-1 miss at **0.66**.

The benchmark was curated so that half the problems came from the subset that proved difficult for a single Gemini 4 Argon agent and half were randomly sampled from the rest. Google says the agent team nearly doubled the single-agent baseline and outperformed other frontier models tested, without looking up answers in external databases. In the loop, specialized agents propose candidate 2D layouts and 3D shapes, simulate their spectra and score the match against the lab data, while adversarial critics flag mismatches and send candidates back for revision before chemical-reasoning judges produce a ranked list with stereochemistry.

Google notes the test has only **20** compounds, half deliberately chosen from the hard subset, and publishes a technical report and an interactive workbench for reproducing the workflow. The authors are Hadi Tavassol and Eric First of Google Research.

**Related:** [Google's Antigravity Teamwork Agents Prove a 2013 Conjecture and Port a Video Decoder to Rust](/news/2026/11/15/google-antigravity-teamwork-results/)

[Transforming raw NMR spectra into precise molecular structures](https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/) · [Channel](https://t.me/ai_machinelearning_big_data)
