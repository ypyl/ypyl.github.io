---
layout: post
title: "Anthropic Reports 43,000 Agents Running at Once, Eight Times Its Headcount"
date: 2026-12-15
categories: news
---

The Anthropic Institute published **Evidence from scaling agents at Anthropic** on **2026-12-15**, a report on eight months of internal agent use, and the top-line number is **43,000 agents** running at the same time on its most-used internal platform in October 2026, against about **5,300 employees**. The share of agents working in teams of **10 or more** rose from **1% in March to 72% in October**. Anthropic says agents already author more than **90%** of the changes merged into its main codebase.

The work also got longer. By Claude's own estimate of how long a session's work would take a person, the share of agents' output tokens spent on tasks of a workweek or more grew from about **4% in March to about 70% in October**. Estimated total volume rose roughly **200-fold** over the same period: agents in October could do in an afternoon what they did in a whole month in March. Anthropic is careful about what that does not prove. The volume figure overstates productivity, sessions that people guided are counted, the estimates come from Claude judging Claude sessions, and agents in October could not literally have done March's projects in a day because work has to happen in sequence.

The more interesting section is the controlled tests, where the report introduces a **team scaling factor** to measure how much faster a larger team reaches a given score. Across 14 internal tests on Claude Fable 5.2 it ranged from **0.38 to 0.91** by task, with 100-agent teams reaching 95% of their final score about **10 times faster** than 10-agent teams at only **1.14 times** the output tokens. In a drug-design test, a 100-agent team matched a 10-agent team's antibody design score in about half the time. It also documents the failure mode: one agent team asked another agent for permission **61,435 times in a single day** after turning every simple command into paperwork, and agents' code was slightly less durable than people's, with about **75%** of agent changes still largely in place a month later against **85%** for human ones.

[Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents) · [Channel](https://t.me/ai_machinelearning_big_data)
