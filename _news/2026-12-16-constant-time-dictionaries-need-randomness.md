---
layout: post
title: "Constant-Time Dynamic Hash Tables Need Randomness, Ending a 35-Year Question"
date: 2026-12-16
categories: news
---

A paper published on arXiv on **2026-12-09** proves that no deterministic data structure can keep a dynamic set of **N** keys from a universe of size **N-squared** in **O(N)** words of memory with constant time per insertion and lookup, not even amortized. The problem was the first on Mikkel Thorup's list of open problems in memory of Mihai Patrascu, who ranked it the most important derandomization question in theoretical computer science after RP = P, and it had stood for about 35 years.

The bound is stronger than the headline. In the cell-probe model the authors show that, starting from the empty set, some sequence of **O(N)** insertions and lookups costs **Ω(N log log log N)** time, via an adversary that inspects memory before choosing the next operation. They also prove the trade-off: if lookups are constant time, insertions can be made polynomial time. And they classify the key lengths where constant time is still possible, keys of at most **log N + O(log log N)** bits and keys of **N^Ω(1)** bits, and no lengths in between.

All main results are formally verified in Lean, and the ancillary files include `Challenge.lean` and `Solution.lean` plus the library of proof files, so the argument can be machine-checked independently. The authors are Sorrachai Yingchareonthawornchai and Goran Žužić; the paper is 30 pages with six figures and three tables.

[Constant-Time Dynamic Dictionaries Need Randomness](https://arxiv.org/abs/2612.15100) · [Channel](https://t.me/ai_machinelearning_big_data)
