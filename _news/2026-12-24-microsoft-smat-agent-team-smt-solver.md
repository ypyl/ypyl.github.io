---
layout: post
title: "Microsoft's SMAT Agent Team Builds an SMT Solver That Beats All Five SMT-COMP 2026 Winners"
date: 2026-12-24
categories: news
---

A Microsoft Research paper submitted to arXiv on **2026-12-21** introduces **Self-Managing Agent Teams (SMAT)**, a multi-agent setup in which every member can recruit, pause, resume or retire teammates and curate the shared context, with no fixed roles, team size or central orchestrator. The authors are Xinglang Zhang, Hang Li, Donglin Bai, Yiqiu Guo and Xueting Han. Across ProgramBench, SWE-sweep and Terminal-Bench 4.1, the paper reports that SMAT beats independent runs, orchestrator-led teams and fixed-size decentralized teams at no greater cost, including beating 32-agent teams by **8.9 points** at **43% lower cost** on ProgramBench.

In the paper's SMT solver challenge, SMAT used **GPT-6.3 Astra** through the GitHub Copilot CLI at high reasoning effort, started from one agent and an empty repository, and built a solver inside a **three-hour** deadline. The team peaked at **147 active members** in under **19 minutes** and outscored the winning solvers from all five **SMT-COMP 2026** tracks on the authors' local evaluation, with a median score advantage of **86.8%**. The run cost **$4,595.80** at list prices. Across **103,768** test inputs, the authors report no incorrect answers or invalid certificates, with **24,132** unsat cores and **18,627** models validated by independent checkers.

The authors state that they could not reproduce the competition's hardware and time limits, so they ran SMAT's solver and the winning cvc5 and Bitwuzllob submissions on the same local machine with identical inputs, limits and checkers. They also stripped answer labels and renamed symbols before each run.

[Self-Managing Agent Teams Achieve Collective Intelligence](https://arxiv.org/abs/2612.34628) · [Channel](https://t.me/machinelearning_interview)
