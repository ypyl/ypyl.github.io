---
layout: post
title: "Anthropic's AI Found a Quantum Algorithm That Breaks RingLWE, Aaronson Says"
date: 2026-11-30
categories: news
---

Scott Aaronson [reported on 2026-11-30](https://scottaaronson.blog/?p=10405) that Anthropic is about to publish a paper titled **Quasi-Polynomial Quantum Algorithms for Integral Lattices and Module Lattices of Small Rank Over Power-of-Two Cyclotomic Rings**. Assuming the result holds, **RingLWE and ModuleLWE can no longer be considered quantumly hard**: the AI found a quasipolynomial, n^polylog(n) time quantum algorithm for the two structured lattice problem families that NIST's post-quantum standards lean on.

The constants are bad enough that the algorithm stays impractical even given a scalable quantum computer able to run Shor. Aaronson expects the field to fall back on generic, less structured lattice problems that need larger keys, the trade-off he says he argued for when NIST finalised its standards in 2022.

The title escaped before the paper did: Charles Hoskinson tweeted a cryptographic hash of it as a commitment, and Michael DeBono recovered the title by guessing plausible candidates with Gemini and Fable. Aaronson puts three limits on the danger. The attack needs a quantum computer, the constants are huge, and the ModuleLWE schemes in use are not used in isolation. He has no specific information about the other cryptographic breaks being rumoured, and the paper itself was not public when he wrote.

**Related:** [Anthropic's Mythos Finds Mathematical Weaknesses in Cryptographic Algorithms](/news/2026/07/29/anthropic-mythos-cryptographic-weaknesses/)

[Now It Can Be Told](https://scottaaronson.blog/?p=10405) · [Channel](https://t.me/ai_machinelearning_big_data)
