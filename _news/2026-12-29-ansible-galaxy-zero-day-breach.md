---
layout: post
title: "Ansible Galaxy Breached via Zero-Day and Taken Offline"
date: 2026-12-29
categories: news
---

An attacker exploited a zero-day vulnerability in Ansible Galaxy on **2026-12-07** to run code on the registry's production servers, with no collection install or playbook run required. Lava Security says the attack lasted just over **16 minutes** and uploaded **six collections in 14 versions** between **09:02 and 09:18 UTC**. Lava found the activity on **December 26** and reported it to Red Hat the same day; the Ansible Community team publicly confirmed the incident on **December 28**, and Galaxy has been offline since.

The uploaded code targeted Galaxy's cloud and cluster credentials, its database and users' GitHub OAuth tokens. Galaxy's own AWS access key pair and production database password were exposed in a public import log, though Lava says the attacker's attempts to create a new AWS key and assume other roles were denied. In one collection, a Python documentation fragment read the environment variables of other running processes and printed them to standard error, which the import log captured.

Lava warns that compromising the registry could put every collection on Galaxy at risk, including releases teams had already reviewed and pinned. Red Hat says Galaxy will remain offline during the investigation.

[Ansible Galaxy Registry Breach: Full Technical Details](https://lava.security/blog/ansible-galaxy-zero-day-breach) · [Post](https://x.com/TheHackersNews/status/2137750331937505758)
