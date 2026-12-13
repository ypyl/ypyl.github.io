---
layout: post
title: "Google Researchers Prove the Symmetric q-Stability Conjecture and Check It in Lean 4"
date: 2026-12-12
categories: news
---

A paper submitted on **2026-12-07** proves the symmetric q-stability conjecture for Boolean functions at both critical endpoints, **q = 1/2** and **q = 9**, for every correlation in [-1, 1], with an exact characterization of the extremizers: only dictators and anti-dictators achieve equality for non-zero correlation. Interpolating between those endpoints resolves the conjecture for all **q in [1/2, 9]** apart from q = 1, and recovers the balanced Courtade-Kumar inequality as q approaches 1.

Both endpoints are sharp, and the paper shows it from opposite directions. Below q = 1/2, odd Majority beats dictators for every q, so the interval cannot extend downward. On the integer side, the Mossel and O'Donnell correlation distillation problem was known only up to q = 5; at **q = 10** three-bit majority beats dictators, which makes **q = 9** the ceiling. The authors also prove an unbalanced order-1/2 Tsallis mutual information inequality for correlations with absolute value in [9/10, 1].

The formal side is the part worth checking. All q = 1/2 and q = 9 theorems and the balanced consequences are verified in **Lean 4** with no `sorry`, no `native_decide` and standard axioms only, and the q = 9 certificates are independently cross-checked in exact rational and Arb arithmetic. The proof repository is public. The authors are Adel Javanmard, Vahab Mirrokni and David P. Woodruff, so this is a paper by researchers rather than a model writing the proof on its own.

**Related:** [GPT-6.2 Astra and the Janisch Conjecture in Lean](/news/2026/11/27/gpt-6-2-astra-janisch-conjecture-lean/), [A Lean Proof of the Riemann Hypothesis Claim in 76,000 Lines](/news/2026/11/27/lean-proof-riemann-hypothesis-76000-lines/)

[A Proof of the Symmetric q-Stability Conjecture for Boolean Functions on [1/2,9]](https://arxiv.org/abs/2612.11578) · [Channel](https://t.me/vistehno)
