---
layout: post
title: "Anthropic Posts Rattle, a Rust-Like Language That Proves Programs Down to x86 Bytes"
date: 2026-12-19
categories: news
---

Anthropic's public repository surfaced a research preview called **Rattle** on **2026-12-19**, a Rust-like, dependently typed programming language whose goal is end-to-end verification of general-purpose programs down to the bytes of the executable that runs on the processor. Contracts are written in **AnTT**, a dependent type theory and proof assistant built for the project, and the compiler lowers a program's intermediate representation to an x86-64 Linux binary through verified backends, each of which has to prove it preserves the program's semantics. The compiler is bootstrapped directly from AnTT, and the repository is under **Apache-2.0**.

The targets are as notable as the guarantees. On debug builds Rattle aims for **10x faster** compilation than Rust and **under 100 ms** from an edit to a binary in incremental mode, and its self-hosted O3 backend is meant to be competitive with LLVM O3. The demos in the repository include a verified **zlib** that the authors say decompresses whole files about **1.5x faster** than libdeflate in preliminary tests, a verified ray tracer proved from the physics through floating point, SIMD and threads, and **more than 230,000 theorems** of Lean's Mathlib translated and checked in AnTT. A separate **x86-model** in Lean and AnTT boots Linux from reset to a shell on four processors and runs GCC, Python, Java, nginx and Doom, and the same checker has also checked a translated **1.4 GB** AnTT term from a Lean proof of the Generalized Riemann Hypothesis.

The warnings are as explicit as the claims. Rattle is not security audited and should not be used to verify untrusted code; both Rattle and AnTT have known holes; the proofs end at a formal model of x86 and Linux whose match with the real ones is tested, not proved; the trusted base assumes the processor and kernel have no bugs and no debugger is attached; and the frontend's compilation to MIR is trusted because the surface language has no defined semantics yet. Anthropic's stated reason for the work is a future where LLMs write most code and formal verification is how correctness is kept. The repo had **16.8k stars** when read on 2026-12-19.

[Rattle](https://github.com/anthropics/rattle) · [Channel](https://t.me/ai_machinelearning_big_data)
