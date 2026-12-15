---
layout: post
title: "At TU/e, AI Agents Recheck a Complete Chip Design in Under Three Hours"
date: 2026-12-13
categories: news
---

Researchers at Eindhoven University of Technology and its AI Systems Institute designed a complete neuromorphic chip with AI agents working at every step, from the hardware logic to the final manufacturability checks. The chip pairs a small **RISC-V RV32I core** with an on-chip asynchronous spiking neural network accelerator built as a **64x64x64 spiking tile**, aimed at audio, event-sensor and biomedical signals, and it is the recheck loop that the agents compress: after a design change, a full re-verification finishes in **under three hours**, a job the university says takes a specialist months.

The design is clean on design-rule checks and layout-versus-schematic, and passed three-corner gate-level timing simulation in the **IHP 130 nm SG13S** process. It has not been fabricated or tested in hardware; tape-out is planned for early 2027. The agents run on open-weight models hosted at the university, which keeps sensitive design data inside its own environment: Spike-1, four NVIDIA DGX B200 systems with **32 Blackwell GPUs** in a data center in Finland.

The university is explicit that this is speed, not better design. The agents handle searching long simulation logs for the one point where a circuit is stuck, and trying many candidate fixes at once, while a human expert makes every critical decision. Whether agents will outperform experts on the design itself is, in the words of associate professor Federico Corradi, an open question. The speedup has not been measured in a controlled study yet, and the team plans one. The work received a Best Paper Award and is presented by PhD candidate Zhanbo Shen at MCSoC 2026 in Shanghai.

[AI agents running on supercomputer dramatically accelerate the design of next-generation chips](https://techxplore.com/news/2026-12-ai-agents-supercomputer-generation-chips.html) · [Channel](https://t.me/vistehno)
