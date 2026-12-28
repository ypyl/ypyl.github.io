---
layout: post
title: "GitHub Opens Event Streams Preview and Adds gh event listen to Its CLI"
date: 2026-12-27
categories: news
---

GitHub opened **Event Streams** in preview on **2026-11-17**, a way for developers, agents and automation to receive pull request updates without polling. An agent subscribes to a pull request, keeps a connection open and receives events when a review is submitted, new commits are pushed, a merge conflict appears, the pull request is merged or closed, or its check suites change. No public webhook endpoint is required, so an agent can receive events while running on a laptop.

Event Streams is available in preview on all GitHub plans once a request is approved on its waitlist. With GitHub CLI **v2.105.0**, `gh event listen` takes a pull request URL and the events to watch, creates the subscription, opens the stream and prints each event as a line of JSON. It exits after the first event by default, and accepts `--count`, `--follow`, `--timeout`, `--jq` and `--template`. Subscriptions can be managed directly with `gh event subscription create`, `list`, `view` and `delete`, and commands such as `gh pr create`, `gh pr view`, `gh run view`, `gh run watch` and `gh api` now suggest `gh event listen` instead of polling.

Both the `gh event` commands and Event Streams are in preview and may change.

[GitHub Event Streams is now in preview](https://github.blog/changelog/2026-11-17-github-event-streams-is-now-in-preview) · [Wait for pull request events with GitHub CLI](https://github.blog/changelog/2026-11-20-wait-for-pull-request-events-with-github-cli) · [Post](https://x.com/ashleywolf/status/2137217589348815064)
