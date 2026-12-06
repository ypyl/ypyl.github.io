---
layout: default
title: "Q5 · Synchronous vs Asynchronous Communication"
permalink: /architecture-answers/05-sync-vs-async-communication/
---

# Q5 · How do you choose between synchronous and asynchronous communication?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "which is faster". The axis it turns on: **what the caller can do while it
waits, and who owns the failure when nobody is waiting**. Sync couples the outcome to a
present owner. Async frees the caller and simultaneously creates a failure that arrives when
its owner has already left.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Who owns the failure</title>
  <desc>In synchronous communication the caller blocks and the failure returns to a waiting caller. In asynchronous communication the caller returns immediately, work sits in a queue, and failures land in retry policy and a dead-letter queue (DLQ) because no one is waiting.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="400" fill="#f5f4ed"/>
  <rect width="960" height="400" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  5</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHO OWNS THE FAILURE</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <!-- Sync row -->
  <text x="64" y="96" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">SYNC</text>
  <rect x="64" y="104" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Caller</text>
  <text x="144" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">blocked, waiting</text>

  <rect x="736" y="104" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="808" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Dependency</text>
  <text x="808" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">must answer now</text>

  <path d="M 224 136 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 132 L 736 136 L 730 140" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <path d="M 808 168 V 204 H 144 V 174" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 140 174 L 144 168 L 148 174" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="480" y="192" text-anchor="middle" font-size="14" fill="#1B365D">failure returns to the caller</text>
  <text x="480" y="232" text-anchor="middle" font-size="14" fill="#6b6a64">the failure is delivered to someone who is still there to receive it</text>

  <!-- Async row -->
  <text x="64" y="272" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">ASYNC</text>
  <rect x="64" y="280" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Caller</text>
  <text x="144" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">returns immediately</text>

  <rect x="320" y="280" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="392" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Queue</text>
  <text x="392" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">holds the work</text>

  <rect x="576" y="280" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="648" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Consumer</text>
  <text x="648" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">processes later</text>

  <rect x="768" y="280" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="840" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Retry / DLQ</text>
  <text x="840" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">dead-letter queue</text>

  <path d="M 224 312 H 320" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 314 308 L 320 312 L 314 316" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 464 312 H 576" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 570 308 L 576 312 L 570 316" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 720 312 H 768" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 762 308 L 768 312 L 762 316" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="440" y="380" text-anchor="middle" font-size="14" fill="#6b6a64">no one is waiting: retry, backoff, and the DLQ own the failure, by policy</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**The caller's time is the first question.** If the caller can do nothing useful until the
answer arrives (an authorization check, the stock level at checkout), the wait is inherent:
sync. If the caller can proceed without it (receipt generation, analytics events, email), the
wait is artificial: async. Choosing per interaction, not per system, is the core skill; most
services legitimately use both.

**Sync couples failure to a present owner.** The caller is standing there when the error
arrives, so handling is immediate and explicit: retry, compensate, show the user. The price
is paid in blocked capacity, in timeouts, and in <span class="term" tabindex="0" data-def="Your throughput now depends on the dependency's. When it slows, your workers block and your capacity drops, though your own code changed nothing.">load coupling</span>: the dependency's slowness
becomes your slowness, because your workers wait on it.

**Async decouples time and failure at once.** The queue absorbs both load and waiting. The
price is that when the work fails, nobody is waiting: ownership must be assigned in advance
by policy. Retries with a cap, backoff, a <span class="term" tabindex="0" data-def="Where a message goes after its retries are spent, so it waits for a person instead of vanishing.">dead-letter queue</span>, an alarm on queue depth.
"Fire and forget" is not async design; it is failure denial.

**Consistency shifts with the choice.** Sync preserves a shared view of this moment ("yes,
reserved"). Async accepts staleness and convergence. This is a business call: whether
"reserved, probably" is something the product can sell.

**Async moves the hard problems to the consumer.** <span class="term" tabindex="0" data-def="A delivery guarantee: a message may arrive more than once, never zero times. Duplicates are certain; losses are not.">At-least-once</span> delivery brings duplicates
and ordering: consumers become <span class="term" tabindex="0" data-def="Produces the same result whether the message arrives once or five times. The consumer-side price of at-least-once delivery.">idempotent</span>, ordering becomes a design statement (a <span class="term" tabindex="0" data-def="First in, first out: a queue that delivers in the order it received, so a late message cannot overtake an early one.">FIFO</span> per
key, a partitioned stream), not an accident.

## Ideas worth mentioning out loud

- "Sync: the failure has an owner because someone is standing there. Async: the owner must be
  named before the first failure. Choose by asking who will be standing there."
- A queue converts a latency problem into a backlog problem. You still have to solve the
  backlog.
- Choosing async to avoid designing failure handling gets it exactly backwards: async is more
  failure design, not less.

## Follow-ups to expect

- *What about user-facing latency?* The sync path inherits the slowest dependency; the async
  path costs only an enqueue. That is the argument for async on any non-critical step of a
  request path.
- *When is sync mandatory?* When continuing on unconfirmed state corrupts the system:
  reservations, authorizations, payments.
- *Doesn't async lose ordering?* Only if undeclared. A FIFO per key or a partitioned stream
  gives ordering as a contract.

## Red flags in an answer

- "Fire and forget" with no <span class="term" tabindex="0" data-def="Shorthand for dead-letter queue: where a message waits for a person instead of disappearing.">DLQ</span> and no retry policy.
- Async chosen to hide a dependency's failures rather than own them.
- One mode for every interaction in the system.
- The queue treated as a reliability feature by itself, with nothing behind it.

## Sources

- [Pattern: Messaging](https://microservices.io/patterns/communication-style/messaging.html), Chris Richardson, microservices.io: the asynchronous side of the choice, including the at-least-once consequences that make the failure policy mandatory rather than optional.
- [Timeouts, retries, and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter), AWS Builders' Library: the sync side's failure bill. Retries against a struggling dependency are how a queue-shaped problem gets answered with a retry storm.
