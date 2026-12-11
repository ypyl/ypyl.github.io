---
layout: post
title: "Astra Finds a Car Panel That Cuts Drag 12.8%, Then the Full-Car Simulation Undoes It"
date: 2026-12-10
categories: news
---

OpenAI published what its Forward Deployed Engineers and Mazda learned from running **Codex with Astra** against real crash-safety and aerodynamics work. In crash safety, the agent reshaped a crash can in Siemens NX, meshed it in HyperMesh and ran the impact simulations itself; after dozens of iterations it found a shape that, in simulation, **absorbed nearly twice the energy of the starting rectangular blank** while weighing less and passing the same peak force to the rest of the vehicle.

The aerodynamics run is the cautionary half. Astra reshaped the panel between the grille and the hood and, in about 24 hours, tested dozens of designs and found one with a **12.8% lower local pressure deficit**. A higher-fidelity whole-car simulation in STAR-CCM+ showed total drag had gone up: the faster air off the nose was redirected around the sides and disrupted the wake at the rear, costing more than the front gained. OpenAI then split **16 agents into four teams** over a shared message board, and one combined design came out of OpenFOAM at an estimated **9.3% lower drag** than the baseline CX-5.

Two results carry beyond Mazda. Astra built surrogates from 67 and 400 simulated cars that cut average drag-prediction error from **5.7% zero-shot to 1.14% and 0.95%**, ahead of NVIDIA's DoMINO surrogate on the same DrivAerML data, and with one it explored **over 1,200 designs in four hours** to find a predicted 8% drag reduction. The same tasks became training data for an internal model whose average score rose from **0.26 to 0.52** when given more reasoning time, while Astra stayed between 0.21 and 0.25. None of the drag figures have been measured on a car.

**Related:** [OpenAI Launches GPT-6 Astra](/news/2026/09/03/openai-launches-gpt-6-astra/)

[How Mazda and OpenAI are rethinking automotive design with Astra](https://openai.com/index/mazda-openai-automotive-design-astra/) · [Channel](https://t.me/ai_machinelearning_big_data)
