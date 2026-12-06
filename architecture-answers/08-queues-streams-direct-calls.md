---
layout: default
title: "Q8 · Queues, Streams, or Direct Calls"
permalink: /architecture-answers/08-queues-streams-direct-calls/
---

# Q8 · How do you decide when to use queues, streams, or direct calls?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "which broker". The axis it turns on: **whether the consumer needs history
and order, or only the work**. Three mechanisms move information, and they answer three
different questions asked by the receiver.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 368" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Queues, streams, or direct calls</title>
  <desc>A direct call requires both sides to exist at the same moment. A queue delivers work and the message is gone once acknowledged. A stream keeps an ordered, replayable log that late consumers can read from the beginning.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="368" fill="#f5f4ed"/>
  <rect width="960" height="368" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  8</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHAT THE RECEIVER NEEDS</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="200" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Direct Call</text>
  <rect x="128" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="200" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Caller</text>
  <text x="200" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">must both be up</text>
  <rect x="128" y="248" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="200" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Callee</text>
  <text x="200" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">answered now</text>
  <path d="M 200 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 196 240 L 200 248 L 204 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="200" y="344" text-anchor="middle" font-size="14" fill="#6b6a64">same moment, coupled failure</text>

  <text x="488" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Queue</text>
  <rect x="416" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="488" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Caller</text>
  <text x="488" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">fire and move on</text>
  <rect x="416" y="248" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="488" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Queue</text>
  <text x="488" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">work, ack, gone</text>
  <path d="M 488 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 484 240 L 488 248 L 492 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="488" y="344" text-anchor="middle" font-size="14" fill="#6b6a64">no history; acked work is gone</text>

  <text x="776" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Stream</text>
  <rect x="704" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="776" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Writer</text>
  <text x="776" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">appends facts</text>
  <rect x="704" y="248" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="776" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Log</text>
  <text x="776" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">ordered, replayable</text>
  <path d="M 776 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 772 240 L 776 248 L 780 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="776" y="344" text-anchor="middle" font-size="14" fill="#504e49">history and order are the product</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Route by the receiver's question.** "Answer me now": direct call, where the callee's
latency and failures become the caller's. "Give me something to do": queue. "Tell me
everything that happened": stream. The receiver's need decides; the brand of broker does not.

**Direct call: coupled moments.** Both sides must exist and be healthy at the same instant.
The callee's latency is your latency, and its failure is your failure to handle. Use it when
the answer is part of the caller's own answer (auth, reservation, validation).

**Queue: work only.** Delivered, acknowledged, gone. The consumer needs the task, not the
context, and nobody needs it twice: <span class="term" tabindex="0" data-def="A delivery guarantee: a message may arrive more than once, never zero times. Duplicates are certain; losses are not.">at-least-once</span> delivery plus consumers that tolerate a repeat.
Cheap to operate per message, but there is no going back: no replay, no late joiners, no
rebuilding state from it.

**Stream: history and order.** An ordered, replayable log of facts. Consumers keep their own
<span class="term" tabindex="0" data-def="Where a consumer has read up to in the log, kept by the consumer itself. That ownership is what makes replay, late joins and rebuilds possible.">cursor</span>, can join late, can re-read everything, and can rebuild a view from scratch. This is
what feeds read models, audit trails, and analytics. Heavier to operate, and it pays for
itself the first time you rebuild a consumer without asking the producers for anything.

**Ordering is a per-key contract.** A stream gives ordering within a partition or key; a
queue gives ordering within a subscription, at best. Neither gives global ordering for free,
and almost no business needs it either.

## Ideas worth mentioning out loud

- "A queue moves work; a stream moves truth. Confusing the two is how systems end up
  trying to rebuild their database from a to-do list."
- A stream can masquerade as a queue (<span class="term" tabindex="0" data-def="Workers splitting a log's partitions between them, each holding its own cursor. The log then behaves like a queue per partition, without losing history.">consumer groups</span>): decide which you are using, because
  the ops story differs: <span class="term" tabindex="0" data-def="How long the log keeps old records. It bounds how far back a late consumer can re-read.">retention</span>, lag monitoring, rebuilds.
- Direct calls inside a loop are fan-out done the slow way. A queue turns that loop into
  parallel consumers.

## Follow-ups to expect

- *Can a queue give ordering?* Within a <span class="term" tabindex="0" data-def="First in, first out: messages are delivered in the order they were queued, so a late one cannot overtake an early one.">FIFO</span> subset, yes; history, never. If the consumer
  ever needs to ask "what did I miss", it needed a stream.
- *Why not everything on the stream?* Direct answers and one-shot jobs pay stream overhead
  for nothing. Match the mechanism to the receiver's question.
- *What about the broker dying?* Queues and streams both need <span class="term" tabindex="0" data-def="High availability: replicas of the broker, so losing one node loses no messages and no service.">HA</span> replication; direct calls
  need explicit timeouts, capped retries, and their own pools instead.

## Red flags in an answer

- One mechanism chosen for every interaction.
- A stream used for fire-and-forget jobs, with retention and lag monitoring nobody watches.
- "Eventually consistent" reached by accident, because nobody decided what the receiver needs.

## Sources

- [The Log: What every software engineer should know about real-time data's unifying abstraction](https://www.linkedin.com/blog/engineering/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying), Jay Kreps: the case for the stream as a first-class design element, including why a log can play a queue but not the reverse.
- [Pattern: Messaging](https://microservices.io/patterns/communication-style/messaging.html), Chris Richardson, microservices.io: the queue's semantics, including the ordering caveats that make history and order the stream's distinguishing claim.
