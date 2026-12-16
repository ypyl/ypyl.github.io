---
layout: post
title: "Go Tells Contributors to Understand Every Line and Bars AI as Co-Author"
date: 2026-12-16
categories: news
---

The Go team published new contribution rules on **2026-12-14** for the LLM era, after total change lists to the project **more than doubled** over the previous three months against the same stretch a year earlier, with the rate still accelerating. "Casual" contributions, defined as GitHub PRs or people with zero landed CLs in the previous six months, **tripled**, while their rate of landing **halved to 30%**. The team's diagnosis is that generation became cheap, so the value of a contribution shifted from the code to whether it is worth reviewing.

The policy puts accountability on people. Contributors must self-review everything they send, including commit messages, docs and bug reports, and curate any LLM-generated material; match the project's coding and documentation style; be able to explain **every line of code changed**; and **not list AI tools as co-authors** because only humans can sign the CLA. Bug reports and fixes must say why they matter and what their impact is, and change descriptions must open with a concise summary, preferably written by hand. Maintainers may close contributions that do not meet these expectations without review, and can ban repeat offenders.

The post reasons that human review is not replaceable in foundational software the way black-box testing can be enough for prototypes, because simplicity, legibility and long-term maintainability are core Go values that LLMs lack the judgment to balance alone. The team is also exploring an `AGENTS.md` for the repository and self-attestation for new contributors, and points to similar rules from Flutter, LLVM and the Bytecode Alliance. It closes by noting that the stance will probably need revisiting as models improve.

[Go Contributions in the LLM Era](https://go.dev/blog/llm-era) · [Channel](https://t.me/ai_machinelearning_big_data)
