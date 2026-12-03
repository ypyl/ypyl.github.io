---
layout: post
title: "NSA Tells National Security Systems to Move to Post-Quantum Cryptography Now"
date: 2026-12-03
categories: news
---

The NSA published an [advisory on 2026-12-01](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) telling owners, operators and vendors of National Security Systems to "immediately accelerate the transition to post-quantum cryptography". The trigger it names is not a quantum computer: "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use." The advisory does not name the affected algorithms or the companies beyond that phrase.

The concrete asks are CNSA 2.0, an inventory of cryptographic dependencies covering public-key algorithms, digital signatures and firmware validation, and transition plans that include replacing hardware. Firmware signatures and hardware roots of trust get priority because their algorithms may be impossible to update across a device's service life, which turns a missed acquisition decision into a fleet-wide problem. Cryptographic agility, meaning spare processing power, memory and capacity for future algorithm swaps, is listed as a procurement requirement.

The companion document, *Immediate Actions to Push Toward Post-Quantum*, sequences the work as inventory, risk assessment, then triage and implementation, and reminds organizations that adversaries are already collecting encrypted traffic to decrypt later. The timing is not subtle: Scott Aaronson reported on 2026-11-30 that Anthropic's AI found a quantum algorithm breaking RingLWE and ModuleLWE, the structured lattice families NIST's standards lean on, and the NSA advisory landed the next day.

**Related:** [Anthropic's AI Found a Quantum Algorithm That Breaks RingLWE, Aaronson Says](/news/2026/11/30/anthropic-quantum-algorithm-ringlwe/), [Twenty-One Cryptographers Set Up a Cryptanalysis Incident Group](/news/2026/11/29/cryptography-incident-review-group/)

[NSA: Immediate Actions to Push Toward Post-Quantum](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) · [Channel](https://t.me/ai_machinelearning_big_data)
