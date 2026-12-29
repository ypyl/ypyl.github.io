---
layout: post
title: "Sber's GreenVLA 2.0 Pairs a 5B Vision-Language Model With a Flow-Matching Action Expert"
date: 2026-12-28
categories: news
---

Sber Robotics Center presented **GreenVLA 2.0** and **GreenVLA 2.0 Lite** on **2026-12-28**, with a project page and technical report dated November 2026. The flagship model has **5B parameters** and the Lite variant **1.5B**. Both pair a hybrid **Qwen3.5** vision-language backbone with a continuous **flow-matching action expert** and use a unified **128-dimensional action space** shared across eight embodiment families, including humanoids, bimanual arms, delivery robots and vehicles.

Sber says the pretraining corpus contains nearly **60,000 hours** of physical demonstrations across eight domains, including **27,054 hours** of multi-camera driving logs, with egocentric human video making up **20.3%** of the sampling mixture. A learned **World Critic Model** scores trajectory progress on multi-view video and proprioception, filtering regressions while keeping corrective retries so the model learns to recover from failed grasps. The project page says simulation policy benchmark evaluation is in progress and reports higher shelf-grasping success with **4x fewer** fine-tuning steps than GreenVLA 1.0; it does not state that weights are open.

[GreenVLA 2.0: Generalist Pretraining across Physical AI](https://greenvla.github.io/greenvla-2.0/) · [Channel](https://t.me/ai_machinelearning_big_data)
