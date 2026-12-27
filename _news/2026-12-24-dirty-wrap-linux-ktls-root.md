---
layout: post
title: "Dirty Wrap Linux kTLS Bug Lets Any Local User Become Root"
date: 2026-12-24
categories: news
---

A Linux kernel bug called **Dirty Wrap**, disclosed on **2026-12-16** by researcher Juan Agustin Niccolini and tracked as **CVE-2026-145930** with a CVSS 3.1 score of **7.8**, lets any unprivileged local user become root by rewriting the cached contents of files it can only read. The flaw was introduced in **Linux 4.20** in 2018 and is fixed by commit **80a141905909** in **v7.4-rc6**, with the fix available on supported stable branches.

The exploit uses kTLS, the kernel TLS module: when a program splices a readable file into a kTLS socket, the record can point at the file's page-cache page, while a later `send()` can be made to write into that page. On kernels with `splice_to_socket()` the takeover is deterministic; on older kernels it wins a race, and lost races are harmless. The researcher reports root in under a second on stock cloud images across Ubuntu, Debian, RHEL, SLES, openSUSE, Amazon Linux and Fedora, with modifications living only in memory so a reboot or `drop_caches` restores `su`. SELinux in enforcing mode does not stop it, and Ubuntu's AppArmor restriction does not help because Ubuntu loads the `tls` module itself.

Niccolini also demonstrated a container escape to root on the host from a default Docker container on Ubuntu 22.04 and 24.04 when the host has the `tls` module loaded, using only unprivileged socket, pipe and `splice` calls allowed by Docker's default seccomp profile. The writeup includes the exploit path and states that RHEL 7.9 and SLES 12 SP5 are not affected.

[Dirty Wrap: any user becomes root through kTLS](https://agus.red/DirtyWrap) · [Channel](https://t.me/habr_com_news)
