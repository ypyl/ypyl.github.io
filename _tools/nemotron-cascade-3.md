---
name: Nemotron Cascade 3
link: https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B
category: AI Model
date: 2026-12-19
tags: [2026-12-19, mixture-of-experts, open-weights, agentic-coding, nvidia]
description: "NVIDIA's open 30B-parameter mixture-of-experts model for agentic coding, with about 3B parameters active per token and 128 routed experts (6 selected) across 52 layers mixing Mamba and attention, a 1M-token context limit, and post-training from NVIDIA-Nemotron-3-Nano-30B-A3B with Cascade RL plus multi-domain on-policy distillation over nearly 1 million coding environments. Its model card reports SWE Verified 75.7, SWE Pro V2 95.3, Terminal Bench 2.1 85.3, NL2Repo 55.6, CyberGym 74.5, AIME26 93.8 and GPQA-Diamond 84.8, competitive with Qwen4 35B-A3B and Inkling2 Mini 26B but behind Qwen4 on Terminal Bench 4.0 (19.1 vs 19.9). Works with mini-swe-agent, Claude Code, OpenCode and OpenHands, serves under vLLM, and is released under the OpenMDW 1.1 license."
---
