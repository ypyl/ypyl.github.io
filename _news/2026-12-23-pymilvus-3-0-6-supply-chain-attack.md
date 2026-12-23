---
layout: post
title: "PyMilvus 3.0.6 Compromised on PyPI to Steal Cloud and AI Developer Credentials"
date: 2026-12-23
categories: news
---

Socket's Threat Research Team found a supply chain attack in `pymilvus@3.0.6`, the official Python SDK for the Milvus vector database, published to PyPI on **2026-12-22 at 07:24:24 UTC**. Socket's AI Scanner flagged the release in **3 minutes and 30 seconds**. The package receives more than **800,000 weekly downloads** and **3.3 million monthly downloads**, according to PyPI download statistics cited by Socket.

Socket traces the payload to a commit from the project's `sre-ci-robot` account that added **163 lines** of malicious Python to the start of `pymilvus/__init__.py`. The code runs on import in a background thread and collects environment variables, `/proc/1/environ`, AWS credentials, Git and GitLab tokens, HashiCorp Vault tokens, shell histories, and authentication data for Claude Code, OpenAI Codex, Gemini CLI, OpenCode and OpenClaw. It then attempts to send the data over unencrypted HTTP to a hardcoded endpoint.

Socket found an implementation error in the credential collection routine that raises a Python exception before the network request is reached. The company says the defect appears to prevent successful exfiltration and has not confirmed any successful credential theft. `pymilvus@3.0.6` is no longer available on PyPI, but Socket warns that copies may persist in package caches, mirrors and container images; version `3.0.5`, published **2026-12-15**, is clean.

**Related:** [Malicious Code Found in LiteLLM PyPI Release 1.82.8](/news/2026/03/24/litellm-pypi-supply-chain-attack/)

[PyMilvus Supply Chain Attack Targets Cloud and AI Developer Credentials](https://socket.dev/blog/pymilvus-compromise) · [Post](https://x.com/SocketSecurity/status/2135304122588893365)
