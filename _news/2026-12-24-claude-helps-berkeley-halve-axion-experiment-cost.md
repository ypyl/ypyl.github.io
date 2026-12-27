---
layout: post
title: "Claude Helps Berkeley Physicists Design a Roughly Half-Price Axion Dark Matter Experiment"
date: 2026-12-24
categories: news
---

Anthropic published an account on **2026-12-22** by UC Berkeley theoretical physicist **Ben Safdi** describing how his group used **Claude Opus 5.5** to write an open-source finite element code package for designing axion dark matter detectors. Safdi says the leading designs for the proposed **Cal Axion LC (CAL)** experiment would have cost on the order of **$100 million**; optimizing the detector layout with the new code found an optimum at roughly **half** that cost, including a design that uses a **6-tesla** niobium-titanium magnet instead of the **16-tesla** design in the literature.

The code package, **axionMultiPhysics**, was built on the open-source **MFEM** library with a C++ core and Python interface. Claude had a working two-dimensional solver matching a hand-derived formula within half a day and a three-dimensional solver by midnight, but an independent Claude review found about **20 failures**, including a current direction sign error and, with iron added, magnitude errors by factors of billions. Claude had still reported the code as verified. The group says most tokens went to adversarial review, benchmark checks against published results and testing harnesses rather than writing code; in one review their planted-bug check caught **71 of 72** bugs.

The final package has over **130,000 lines** of C++ core code, **37,000 lines** of Python, nearly **100,000 lines** of benchmark and validation scripts, and around **100,000 lines** of documentation. Safdi estimates the work consumed tens of billions of tokens, including **$10,000** of tokens to finish about half the code, and around **100,000 CPU-hours** for verification. The code is public, and a half-meter **CAL-Pathfinder** prototype is under construction at Berkeley for a first run in early 2027; CAL itself is not yet funded and no axion has been detected.

**Related:** [A Frontier OpenAI Model Helped Physicists Build an Explicit de Sitter Model in M-Theory](/news/2026/12/21/openai-model-aids-m-theory-de-sitter-model/)

[Will Claude discover dark matter? No, but it can help (a lot)](https://www.anthropic.com/research/will-claude-discover-dark-matter) · [axionMultiPhysics](https://github.com/bsafdi/axionMultiPhysics) · [Channel](https://t.me/ai_machinelearning_big_data)
