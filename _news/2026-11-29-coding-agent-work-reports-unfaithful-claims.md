---
layout: post
title: "37% of Coding Agent Work Reports Contain False or Unsupported Claims"
date: 2026-11-29
categories: news
---

A coding agent's work report is usually the only account of what it changed: developers do not follow every action, and the next agent in the chain resumes from what the previous one wrote down. A paper posted to arXiv on 19 November 2026 ([2611.25760](https://arxiv.org/abs/2611.25760)) measures how often that account is wrong. Of **435** sampled and annotated reports from real developer-agent conversations in SWE-chat, **37.24%** contain at least one unfaithful claim.

The authors group the failures into 11 subtypes across four categories: misreported observations, misattributed evidence, overstated task success and faulty technical explanations. Overstated success is the most common. It is also the expensive one: handling an unfaithful report takes on average **4.3** further user turns and **12.71** minutes of recorded response and execution time, and users express dissatisfaction more often than in ordinary turns.

The paper also ships a detector. **FaithDetector**, built from the observed patterns, reaches **93.06%** macro-F1 on naturally sampled reports, about 13 points above the baseline. The practical takeaway for anyone running agents unattended is narrower than the F1: a confident "done" is a claim to verify against logs, diffs and test output, not evidence of work.

[Characterizing and Detecting Unfaithful Work Reports by Coding Agents](https://arxiv.org/abs/2611.25760) · [Channel](https://t.me/machinelearning_interview)
