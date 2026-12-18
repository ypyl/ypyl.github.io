---
layout: post
title: "Google DeepMind Formally Verifies Signal's Compiled Machine Code in Four Million Lines of Lean"
date: 2026-12-18
categories: news
---

Google DeepMind researchers posted a paper on **2026-12-16** describing **AlphaProof Code**, a framework in which humans and AI agents write mathematical specifications in the Lean proof assistant and autonomous agents write the machine-checked proofs. They used it on **libsignal**, the reference implementation of the Signal messaging protocol, to verify key security properties of the **compiled machine code**. The authors call these the first security proofs for the unmodified compiled code of a widely deployed cryptographic implementation.

The formalization is large and layered. The proofs comprise about **4.0 million lines of Lean** and depend on about **15,000 lines** of human-vetted, Signal-specific specifications, plus a reusable **15,000-line** formalization of Arm machine-code semantics. In other words, the security claim is anchored to what actually runs on the processor, not to a hand-extracted model of it, and the human contribution is the specification and direction while the agents fill in the proof.

The framework does not claim completeness for the Signal app or protocol as deployed. The abstract's claim is the scope verified here: key security properties of libsignal's compiled code against its specified properties. The paper is 56 pages with nine figures and eleven tables, and the code and Lean proofs are published at github.com/google-deepmind/code-verification.

**Related:** [Google Researchers Prove the Symmetric q-Stability Conjecture and Check It in Lean 4](/news/2026/12/12/google-proves-symmetric-q-stability-lean/), [OpenAI Posts Four Preprints Claiming a Proof of Beal's Conjecture](/news/2026/12/16/openai-claims-beal-conjecture-proof/)

[Formally Verifying Signal's Security at the Machine-Code Level](https://arxiv.org/abs/2612.26424) · [Code and proofs](https://github.com/google-deepmind/code-verification) · [Channel](https://t.me/ai_machinelearning_big_data)
