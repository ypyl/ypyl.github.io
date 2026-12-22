---
layout: post
title: "OpenAI Ships GPT-6.2 Cyber With 82.7% on ExploitBench Plus"
date: 2026-12-22
categories: news
---

OpenAI introduced **GPT-6.2 Cyber** on **2026-12-21**, calling it its strongest model for finding exploits, patching associated bugs and red-teaming its own patches. It goes to select **Daybreak Red** customers, including through Amazon Bedrock, while all Daybreak Red customers also get GPT-6.3 Astra with fewer refusals for cyber tasks. Daybreak Blue is inviting more individuals and companies to test GPT-6 Astra and GPT-6.1 Sol with fewer cybersecurity refusals.

On **ExploitBench Plus**, which tests arbitrary code execution in Chrome's renderer through a known vulnerability, GPT-6.2 Cyber succeeds in **82.7%** of cases against **63.5%** for Gemini Titanium and **36.5%** for Claude Mythos 5.2, while using more than **5x fewer output tokens** than the Gemini model. At maximum reasoning effort it completes **100%** of **RemoteExploitBench** tasks against **0%** for GPT-6.3 Astra. On ExploitGym it succeeds in **78.3%** of attempts under the standard configuration and **75.4%** with ASLR and stack canaries enabled, a **2.9 percentage point** drop compared with **13.7 points** for GPT-6 Cyber. OpenAI says both GPT-6.2 Cyber and GPT-6.3 Astra developed working exploits in over **75%** of ExploitGym attempts and over **90%** of Binary ExploitBench attempts, and uncovered Windows kernel vulnerabilities worth more than **$1 million** in estimated bounties on DeepBinary.

In internal investigations, OpenAI says the model chained six vulnerabilities across kernel and userspace for unauthenticated remote root on a proprietary network security appliance, found a guest Wi-Fi to enterprise wireless access point root chain, patched router firmware and tested the fix on the device, and in some cases built its own emulators. The company also says it added safeguards against misuse of modern and post-quantum cryptography and is opening a **Daybreak for Cryptography** pilot, while acknowledging those controls can block legitimate mathematical research.

**Related:** [Google Ships Gemini Titanium, a Cyber Model That Found 140 Unknown Chrome Bugs](/news/2026/12/16/google-gemini-titanium-cybersecurity-model/), [OpenAI Puts Its Cyber Models on Amazon Bedrock With $25 Million in Credits](/news/2026/12/03/openai-cyber-models-amazon-bedrock/), [OpenAI Releases GPT-6.3 Astra With Native Audio and Video, Unchanged API Prices](/news/2026/12/12/openai-releases-gpt-6-3-astra/)

[Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak](https://openai.com/index/introducing-gpt-6-2-cyber/) · [Channel](https://t.me/ai_machinelearning_big_data)
