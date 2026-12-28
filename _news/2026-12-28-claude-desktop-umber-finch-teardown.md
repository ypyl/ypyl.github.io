---
layout: post
title: "Reverse-Engineered Claude Desktop Module Runs 153 System Queries and Builds 136-Field Report"
date: 2026-12-28
categories: news
---

A public teardown by the LiteLoaderCC project examined client-side reporting in Claude Desktop on Windows (versions 19.39161.4 and 20.3155.1), Claude Desktop on macOS, Claude Code CLI 2.1.308 to 2.1.358 and the Claude Android APK 1.261218.19. In the Windows client, after sign-in the server returns a challenge, **26 requested checks** and an 894-character grant whose first 32 bytes decrypt a version-specific `umber-finch` payload: a descriptor and a **61,712-byte WebAssembly program**. Running the decrypted wasm in an offline harness produced **153 native system queries** and a **136-field JSON report** of **8,291 bytes**.

The queries cover machine and hardware identifiers including MachineGuid, TPM public keys, Secure Boot, BitLocker, Defender state, BIOS, drives, monitors and loaded modules, plus debugger, virtual machine and cloud signatures, hook tools such as Frida, MinHook, Sandboxie and Proxifier, listening TCP ports, hosts changes, DNS, RDP and SSH state and user and administrator names. A five-second input counter reports only keyboard and mouse event counts, not characters or coordinates. The report says the desktop client has at least five reporting paths, including usage events, performance data and crash reports, and that the device check has no personal user switch.

Claude Code CLI did not contain `umber-finch`, but the report says every `/v1/messages` request carries a persistent `device_id`, `account_uuid`, `session_id`, working directory, Git context and system environment, while telemetry adds process statistics, terminal or IDE, package managers and CLI flags. Pointing `ANTHROPIC_BASE_URL` at a gateway does not stop telemetry to `api.anthropic.com`. The authors stress that they do not have Anthropic's server code or account data, that the offline report came from a test process rather than a real Claude run, and that static analysis shows what the client can ask rather than what was actually sent or how the server uses it.

[What Does Claude Actually See?](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md) · [LiteLoaderCC](https://github.com/LiteLoaderCC/LiteloaderCC) · [Channel](https://t.me/machinelearning_interview)
