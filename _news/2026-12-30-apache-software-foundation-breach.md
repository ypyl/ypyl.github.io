---
layout: post
title: "Apache Software Foundation Breached via Public Syncope Demo"
date: 2026-12-30
categories: news
---

The Apache Software Foundation says it identified unauthorized access to parts of its internal infrastructure on **2026-12-08**, tracing it to a publicly accessible Apache Syncope demo instance that handed out administrator credentials for testing. The foundation says a component Syncope includes by default let an administrator execute commands on the server, an issue fixed in Syncope **4.1.5** and **4.2.0** and tracked as **CVE-2026-149407**.

The access covered some internal systems, backups and credentials stored there. Apache says it has replaced potentially exposed credentials, taken the demo instance offline and closed the access paths used. It says it does not believe any ASF project's source code or releases were affected, and has contacted the projects and parties that need to take action.

[Apache Software Foundation Security Notice](https://infra.apache.org/blog/security-notice-2026.html) · [Post](https://x.com/TheHackersNews/status/2138102883245854910)
