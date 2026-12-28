---
layout: post
title: "Microsoft Shares Mitigations for Unpatched SMB 3.1.1 Flaw CVE-2026-126983"
date: 2026-12-28
categories: news
---

Microsoft published advisory **ADV260003** warning about an unpatched high-severity vulnerability in the **Server Message Block (SMB)** network file-sharing protocol, tracked as **CVE-2026-126983**. The flaw is in how AES-128-GMAC signing reuses nonces when an SMB session is bound to an additional connection. Microsoft says an attacker who can intercept a victim's SMB traffic on a session that negotiated the AES-GMAC signing algorithm could forge validly signed SMB requests and responses for that session, letting them read, modify or delete shared files without valid credentials in high-complexity man-in-the-middle attacks. The Samba security team, which reported the issue, says the nonce reuse is a problem in the protocol as specified in MS-SMB2 and affects other implementations including Windows.

Microsoft says it is working on security updates for clients on Windows 23H2 or later and for Windows Server 2022 and Windows Server 2025. Until a patch ships, it lists temporary mitigations: enforce SMB encryption, which blocks clients without SMB 3.0 or later; force fallback to AES-CMAC signing, which can trigger a **0x27** bug check on SMB over RDMA systems; disable SMB Multichannel, with performance loss in multi-NIC and RDMA environments; and restrict SMB traffic on TCP **445** to trusted network segments. Microsoft recommends applying each option according to the environment, installing the security update when released and reviewing whether mitigations should remain.

[Microsoft ADV260003](https://msrc.microsoft.com/update-guide/vulnerability/ADV260003) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/) · [Samba advisory](https://www.samba.org/samba/security/CVE-2026-126983.html) · [Channel](https://t.me/habr_com_news)
