---
name: ParaTTT
link: https://arxiv.org/abs/2610.38255
category: Research Paper
date: 2026-12-19
tags: [2026-12-19, test-time-training, recurrent-neural-networks, parallelization, memory, mit]
description: "A method for parallelizing arbitrarily deep nonlinear test-time-training layers, the fast-weight memory that replaces linear recurrences, which until now needed sequential block-wise updates. ParaTTT iteratively refines the inner-loop gradient trajectory with three chunkwise-parallel passes per step and proves geometric convergence for a two-layer variant under contraction conditions. With two refinement steps at 4K context it evaluates the inner loop 38x faster than TTT-MLP at matched error, and the full 340M model trains 7.3x faster; 340M and 1.3B models match or exceed Gated DeltaNet and Mamba-2 and stay competitive with same-size Transformers. Revised 2026-12-16, code at github.com/ntumm120/paraTTT."
---
