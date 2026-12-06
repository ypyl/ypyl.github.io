---
layout: default
title: "Q10 · Exactly-Once or Effectively-Once Processing"
permalink: /architecture-answers/10-exactly-once-processing/
---

# Q10 · How do you design for exactly-once or effectively-once processing guarantees?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not a broker feature comparison. The axis it turns on: **which side of the
effect is deduplicated, the write or the delivery**. Exactly-once delivery is not a thing
anyone can sell you: retries, rebalances, and crashes make redelivery certain. Exactly-once
effects are a thing you can build: at-least-once delivery, plus a guard in front of every
write.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 352" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Guard at the write, not the delivery</title>
  <desc>A broker delivers a message twice. The consumer's guard at the effect recognizes the duplicate and the side effect is written once.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="352" fill="#f5f4ed"/>
  <rect width="960" height="352" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  10</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">GUARD AT THE WRITE</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="480" y="124" text-anchor="middle" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">DETECTION BEFORE THE EFFECT</text>

  <rect x="64" y="140" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Broker</text>
  <text x="144" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">at-least-once</text>

  <rect x="400" y="140" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="480" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Consumer</text>
  <text x="480" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">guard at the effect</text>

  <rect x="736" y="140" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="808" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Side Effect</text>
  <text x="808" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">written once</text>

  <path d="M 224 156 H 400" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 394 152 L 400 156 L 394 160" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="312" y="144" text-anchor="middle" font-size="14" fill="#504e49">delivery 1</text>
  <g opacity="0.65">
    <path d="M 224 184 H 400" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 394 180 L 400 184 L 394 188" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="312" y="204" text-anchor="middle" font-size="14" fill="#6b6a64">redelivery</text>

  <path d="M 560 172 H 736" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 730 168 L 736 172 L 730 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="480" y="304" text-anchor="middle" font-size="14" fill="#504e49">delivery cannot be deduplicated: retries, rebalances, and crashes make repeats certain</text>
  <text x="480" y="328" text-anchor="middle" font-size="14" fill="#6b6a64">the effect can: one guard, one write, in one atomic step</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Claim the honest name first.** <span class="term" tabindex="0" data-def="At-least-once delivery plus an idempotent write. The honest name for the guarantee, because delivery itself cannot be exactly-once.">Effectively-once</span>: at-least-once delivery plus an idempotent
effect. Anyone claiming exactly-once delivery is describing a closed system without failures,
retries, or clocks.

**Deduplicate by request, or by state.** By request: a key per operation, stored with its
outcome, for operations triggered from outside. By state: conditional writes ("apply only if
the source <span class="term" tabindex="0" data-def="A consumer's position in the log: the last record it processed. Committing it is what lets a restart resume instead of replaying from the start.">offset</span> is not yet processed"), for stream processing where the key is the position
in the log.

**The effect and the marker commit together.** "Already done" and "done" must land in one
atomic write, or a crash between them reintroduces the duplicate. In stream processing this
means committing the consumer offset with the output, in the same transaction, so a replay
recognizes its own work.

**Fence the <span class="term" tabindex="0" data-def="A consumer presumed dead that comes back, after a GC pause or a partition. It still believes it owns the partition it lost, so it writes its result again.">zombies</span>.** Every guard above assumes one active writer per key. A <span class="term" tabindex="0" data-def="Redistributing partitions among the consumers in a group, triggered by a member joining, leaving, or being presumed dead.">rebalance</span> can
make two: a consumer stalls in a long GC pause, its partition is reassigned, it wakes, and
writes its result as well. The key store cannot tell which of the two is current, so each
writer carries a <span class="term" tabindex="0" data-def="A number the store hands out per lock or producer generation and checks on every write, so a writer whose generation has been superseded is rejected even if it still thinks it owns the work.">fencing token</span> (a generation number) and the store rejects any write
from a superseded generation.

**Duplicates are not the only repeat.** Out-of-order arrival is the sibling problem: the
guard plus a per-key sequence or version decides whether a late, older event still applies.

**Test by killing processors mid-batch.** Assert the effect count after recovery. If the test
suite never crashes anything, it has never tested the guarantee.

## Ideas worth mentioning out loud

- "Delivery is a fact of the transport; <span class="term" tabindex="0" data-def="Deduplication happens where the state changes: the store recognizes the repeat and skips it, in one atomic step with the change itself. The broker cannot do this; it has no idea what your last write did.">deduplication is a property of the write</span>. Conflating them is how teams buy broker features instead of designing guards."
- The broker's "exactly-once API" is exactly this pattern, industrialized: transactional
  offsets plus fenced producers. It is worth using, and worth knowing it is not magic.
- The cost of the guarantee is a serialization point (the key store, the fencing store).
  Give it a timeout, a retry cap, and its own pool, like any other dependency on the path.

## Follow-ups to expect

- *Where does the guard live?* In the consumer, as close to the write as possible. A
  dedupe cache in front of the effect dies with the process; a store behind the write
  survives it.
- *What about two processors racing?* The unique constraint or the fencing token arbitrates:
  one write wins, the other reads the stored outcome.
- *When is at-least-once enough without any guard?* When the effect is naturally
  idempotent: a state-setting write, a delete by stable ID.

## Red flags in an answer

- "Our broker guarantees exactly-once", with no mention of the effect side.
- Deduplication in an in-memory cache, or on the consumer side only.
- No fencing: the zombie-writer double-write is left to luck.
- Offsets committed separately from the output they produced.

## Sources

- [You Cannot Have Exactly-Once Delivery](https://bravenewgeek.com/you-cannot-have-exactly-once-delivery/), Tyler Treat: the delivery-side half of the axis. Redelivery is how transports survive failures, so the guard belongs to the write.
- [Exactly-once Semantics is Possible: Here's How Apache Kafka Does It](https://www.confluent.io/blog/exactly-once-semantics-are-possible-heres-how-apache-kafka-does-it/), Confluent: the effect-side half. Transactional offsets and fenced producers are this answer's guard and zombie fencing, industrialized, and the post is honest that it is exactly that and not magic delivery.
