---
layout: post
title: "SQLite 3.54.1 Is the Last Release Written Entirely by Humans, Hipp Says"
date: 2026-12-08
categories: news
---

SQLite's creator D. Richard Hipp says **version 3.54.1 was 100% human written** and "will be the last release like that", in an interview published on 2026-12-04. The pressure is the bug tracker: his team used to handle **three or four reports a day**, and this autumn some days brought **more than forty**, many of them AI-generated reports about things a person would never hit or about behaviour the machine misread from the documentation.

Hipp now hands reports to AI agents and argues with each patch they propose. Tightly supervised, the team works through **about twenty bugs a day**; letting agents run open-loop "did not work out well", he says, and they run only on throwaway virtual servers. A typical fix is one or two lines of code against thirty or forty lines of new tests, and the agents write the tests.

The claim dates the change rather than the code: SQLite's own chronology lists **3.55.0 on 2026-12-07** as the current release, so the next release of the library that runs in every phone and in the Airbus A350 flight software is the first outside it.

[The Last Human Release of SQLite](https://hackernoon.com/the-last-human-release-of-sqlite) · [SQLite release chronology](https://www.sqlite.org/chronology.html) · [Channel](https://t.me/habr_com_news)
