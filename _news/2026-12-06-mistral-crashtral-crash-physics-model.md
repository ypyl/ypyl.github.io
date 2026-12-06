---
layout: post
title: "Mistral Trains a 1.5B Physics Model to Predict Crash Deformation in Seconds"
date: 2026-12-06
categories: news
---

Mistral published [Mistral Crash Dynamics, or Crashtral](https://mistral.ai/news/mistral-crash-dynamics/), its first physics foundation model and the next entry in the Forged family alongside Timestral and Clipstral. It predicts in seconds how a vehicle structure deforms in a frontal impact and carries what it learns from one vehicle to another. The company ships it as an early preview, with open weights on Hugging Face in **January 2027**.

The evidence that the model learned crash physics rather than memorized vehicles is the comparison against per-vehicle specialists. Mistral trained three sizes from **29 million to 1.5 billion parameters** on **more than 40,000 full-vehicle simulations across eight vehicle designs**; at 1.5 billion parameters a single model covers all eight and beats eight same-compute specialists by **2.7% on displacement and 4.8% on plastic strain**, and matches them on stress.

The serving numbers set out what a production mesh needs: the architecture handles meshes of over **20 million nodes**, one NVIDIA H200 fine-tunes on a 30-million-node mesh, four H200s reach 60 million, and Mistral extrapolates to 100 million nodes on four B200s. Stellantis is evaluating the model against its own crash reference data. The research claim beyond the model is that full-vehicle crash simulation follows scaling laws: at every size, more training compute lowers the error, and one model generalizes across vehicles and simulation fidelities.

**Related:** [Mistral Releases Timestral, a CPU-First Time Series Forecasting Family](/news/2026/10/20/mistral-releases-timestral-time-series-models/)

[Introducing Mistral Crash Dynamics](https://mistral.ai/news/mistral-crash-dynamics/) · [Channel](https://t.me/ai_machinelearning_big_data)
