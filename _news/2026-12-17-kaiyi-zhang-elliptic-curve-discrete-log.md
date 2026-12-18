---
layout: post
title: "A Postdoc and GPT-6.3 Astra Claim a Faster Elliptic-Curve Discrete Log, Asymptotically"
date: 2026-12-17
categories: news
---

Scott Aaronson wrote up **2026-12-16** an advance by **Kaiyi Zhang**, a postdoc in theoretical computer science at Tsinghua University, who used **GPT-6.3 Astra** to search for better classical algorithms for discrete logarithms, including over elliptic curve groups such as the ones Bitcoin signatures rely on. The headline paper gives an algorithm for discrete log on elliptic curves over a finite field Fq with running time **O(exp((sqrt(12)+o(1)) sqrt(ln q ln ln q)))**. Pollard's rho, the previous publicly known best for this setting, took about **sqrt(q)** time, so the new bound is asymptotically much lower, in line with factoring and ordinary discrete log rather than the old square-root security margin of elliptic curves.

The practical caveat is decisive for now. Zhang says the constant factors make the new algorithm uncompetitive at **256-bit** curves: he loosely estimates **about 2^151 operations** for the new method against **about 2^128** for Pollard's rho, so Bitcoin is not in immediate danger. Aaronson's point is how little improvement would change that, and he asks why Bitcoin is not treating migration to a more secure signature scheme, lattice-based or at least **384-bit** elliptic curves, as urgent. OpenAI banned Zhang's account in line with its policy on cryptanalytic research, according to the post, after the discoveries were made.

Two claims in the post are labelled as suspicion, not fact. Zhang says he believes frontier labs including OpenAI and Anthropic have long since found better attacks and simply have not published them; Aaronson notes the labs may also hold an algorithm closer to q^(1/3), which he says was what speculation over the past weeks assumed. Zhang's own recommendations are to move to longer keys, such as RSA-3072 or the P-384 curve, in the short term and to post-quantum schemes later.

[Kaiyi Zhang's (and GPT's) advance on elliptic curve discrete log](https://scottaaronson.blog/?p=10496) · [Channel](https://t.me/ai_machinelearning_big_data)
