---
layout: post
title: "LuminaBench Ties Every Lean Proof to a Paper and an Independent Python Check"
date: 2026-11-30
categories: news
---

The LuminaBench [solved-conjectures](https://github.com/LuminaBench/solved-conjectures) repository now carries **17 results** under the MIT licence, and each one ships as a paper PDF, a Lean proof, an exact-arithmetic Python check and a full audit transcript. Two entries landed on 2026-11-30: a connected 38-vertex graph whose cover-ideal regularity exceeds the h-polynomial degree by 18, where Conjecture 12.4 of arXiv:2602.10376v1 allows only 17, and a counterexample at denominator 901/8220 where the irreducible cubic `q^3 - q + 1` takes the value one at one, refuting a proposed lower bound.

The verification routine is the part worth copying. A second model family audits the Lean statement against the source definitions, quantifiers and boundary cases. Lean 4.33.1 rebuilds each proof against a pinned Mathlib revision with zero warnings. `#print axioms` has to come back with only `propext`, `Classical.choice` and `Quot.sound`. A standalone Python program then rechecks the concrete cases using exact arithmetic. The newest entry names **claude-opus-5-5-medium** as its statement auditor, while the repository does not say which model produced the proofs.

The results answer published conjectures from arXiv papers on Sun's congruences, Lucas zero counts, spectral graph bounds and Apéry spectra, filed as Proof, Counterexample, Disproof, Exact Classification or Family Theorem. The commit history also records one withdrawal on 2026-11-27, a Domb-Lucas entry dropped because Calderon had already documented the example.

[Solved conjectures](https://github.com/LuminaBench/solved-conjectures) · [Channel](https://t.me/vistehno)
