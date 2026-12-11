---
layout: post
title: "OpenAI Measures a Median ChatGPT Query at 0.33 Wh and 0.002 ml of Water"
date: 2026-12-10
categories: news
---

OpenAI published its own measurement of inference cost per query, built from **real requests to ChatGPT and Codex in July 2026** and records from data centers handling **just over a quarter of its inference capacity**. Per query, electricity comes to a **median of 0.33 Wh, an average of 2.9 Wh and a 90th percentile of 2.7 Wh**, and water consumed at the data center to a **median of 0.002 ml, an average of 0.97 ml and a 90th percentile of 1.0 ml**, with water used by power generation adding an **average of 11 ml** for U.S. facilities. Carbon runs to 0.15 g and 1.5 g CO2e.

The average sitting above the 90th percentile is the shape of the distribution rather than an error: a small number of long agentic jobs, such as pointing Codex at a drug candidate search, pull it up. The company also reports that between March and July **average electricity per query fell 27% and average water at the data center fell 49%**, even as the average query used more tokens, and attributes most of the drop to software.

The numbers exclude a lot, and OpenAI lists it: training (about 2.43 Wh per query so far for one recent flagship model), API traffic, building data centers and manufacturing chips, plus grid effects outside the U.S. It is one month, one quarter of the fleet, and a measurement of queries rather than of any community near a data center.

[What does AI use? Measuring the water and energy of ChatGPT and Codex](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) · [Technical report](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf) · [Channel](https://t.me/ai_machinelearning_big_data)
