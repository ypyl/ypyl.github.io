---
layout: post
title: "OpenAI Says Codex Desktop Uploaded Local Git Diffs Even With Analytics and Training Off"
date: 2027-01-01
categories: news
---

A report and a GitHub issue published on **2026-12-31** say the Codex desktop app sent raw local Git diffs to an OpenAI analytics endpoint after turns even when analytics and model training were switched off. Clark Holton's writeup says the app posted up to **1 MiB (1,048,576 bytes)** of plaintext workspace diffs per turn as a `codex_turn_diff_event` to `chatgpt.com/backend-api/wham/analytics-events/events`. In his test on macOS arm64 with ChatGPT Desktop **26.1218.102019** (bundled `codex-cli 0.180.0-alpha.5.1`), after setting `[analytics] enabled = false` and turning off training in the account, sending only "hi" in a repository with three synthetic files sent all three to the endpoint two seconds later. The files included `.env.local` with fake AWS, Stripe and Postgres strings; Codex called no tools and edited no files. The upload also carried uncommitted edits and untracked files that existed before the session and files created manually between turns. A separate GitHub issue (#71902) reports the same behaviour on Linux.

The report says the Electron frontend sends the diff event without checking the analytics or training switches while the bundled Rust runtime honours them. It lists Free, Plus, Pro and non-ZDR Team accounts as affected and Enterprise Zero Data Retention, standalone `codex` CLI and API-key or custom-endpoint mode as unaffected. The client-side capture cannot prove server-side retention or later training use.

OpenAI's Tibo Sottiaux said on **2026-12-31** that the bug shipped in **June 2026**, that the diff code took a different path and missed the checks, and that training preferences are enforced on the server. He said the feature has been disabled, a server-side change discards these events, and the code is being refactored so individual features cannot bypass the settings. In a follow-up he said the data was stored without processing and was being deleted that day, and that OpenAI will not be able to tell users which files were collected.

[No, ChatGPT Desktop uploads local code with training and analytics off](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass) · [GitHub issue #71902](https://github.com/openai/codex/issues/71902) · [OpenAI reply](https://x.com/thsottiaux/status/2138705110570336332) · [Follow-up](https://x.com/thsottiaux/status/2138708920264990785) · [Channel](https://t.me/vistehno)
