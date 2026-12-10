---
layout: default
title: "Q20 · High-Volume Write Workloads"
permalink: /architecture-answers/20-high-volume-writes/
---

# Q20 · How do you handle high-volume write workloads?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "shard everything". The axis it turns on: **how much durability and
ordering the write can give up**. Every knob on the write path trades throughput against a
guarantee somebody has to name: the acknowledgment point buys durability with caller
latency, batching buys throughput with delay, and ordering is usually bought for no reason
at all.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 424" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>The ack point is the dial</title>
  <desc>A write moves through a buffer, a write-ahead log, and a replica quorum. The acknowledgment can be sent at any of the three points: early is fast but losable, late is durable but slow.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="424" fill="#f5f4ed"/>
  <rect width="960" height="424" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  20</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">THE ACK POINT IS THE DIAL</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="400" y="104" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="480" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Ack to Client</text>
  <text x="480" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">choose the point</text>

  <rect x="64" y="280" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Write</text>
  <text x="128" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">arrives</text>

  <rect x="256" y="280" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="328" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Buffer</text>
  <text x="328" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">batch, in memory</text>

  <rect x="496" y="280" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="568" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">WAL</text>
  <text x="568" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">on-disk log</text>

  <rect x="736" y="280" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="816" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Quorum</text>
  <text x="816" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">replicated</text>

  <path d="M 192 312 H 256" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 250 308 L 256 312 L 250 316" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 400 312 H 496" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 490 308 L 496 312 L 490 316" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 640 312 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 308 L 736 312 L 730 316" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <path d="M 328 280 V 224 H 424 V 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 420 176 L 424 168 L 428 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 568 280 V 200 H 488 V 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 484 176 L 488 168 L 492 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 816 280 V 184 H 544 V 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 540 176 L 544 168 L 548 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="328" y="368" text-anchor="middle" font-size="14" fill="#6b6a64">ack here: fast, lost on crash</text>
  <text x="568" y="368" text-anchor="middle" font-size="14" fill="#6b6a64">ack here: crash-safe</text>
  <text x="816" y="368" text-anchor="middle" font-size="14" fill="#6b6a64">ack here: node-loss safe</text>

  <text x="480" y="404" text-anchor="middle" font-size="14" fill="#504e49">the ack point is the dial: durability is bought with caller latency, throughput with risk</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**The acknowledgment point is the durability dial.** Ack after quorum <span class="term" tabindex="0" data-def="The call that forces bytes onto the physical disk. Without it, a crash can lose what the application thought it wrote.">fsync</span>: the write
survives the loss of a node; the caller pays the round-trips. Ack after the <span class="term" tabindex="0" data-def="Write-ahead log: the on-disk record of changes written before the data pages, so a crash replays exactly what committed.">WAL</span> append:
crash-safe on one node, node-loss is a risk. Ack from memory: maximum throughput, and the
data dies with the process. Clickstream can ack from memory; money acks after <span class="term" tabindex="0" data-def="A majority of replicas (or a named minimum) having written the record. Until the quorum confirms, the write is not yet guaranteed to survive a node loss.">quorum</span>; most
things live in between, and the choice must be written down per data class.

**Batching is where throughput actually comes from.** <span class="term" tabindex="0" data-def="Several waiting writes share one disk flush, so the flush's fixed cost is paid once for the batch.">Group commit</span>, batched flushes, size
or time windows: the cost of a write is mostly fixed overhead, so amortizing it across a
batch is the first-order win. The price is added latency, bounded by the batch window.

**Ordering: buy per-key, refuse global.** Almost every workload needs "events for this key,
in order" (so partition by key), and almost none need a global sequence. Global
ordering caps throughput at one serialization point for no business-visible benefit. If
someone demands it, make them name the decision that breaks without it.

**Shape the storage for writes.** <span class="term" tabindex="0" data-def="Inserts only, never updates in place: no random writes on the hot path, and old versions age out instead of being overwritten.">Append-only</span> inserts beat in-place updates on hot tables;
partition by time or key so no single structure takes all writes; index minimally, because
every index is a write tax. The schema is a write-path decision, not just a read-path one.

**<span class="term" tabindex="0" data-def="Cap what the front door accepts to what the drain rate can clear, then reject the call the moment the queue is full. The bound turns overload into a visible error, while an unbounded buffer turns it into hidden latency and then loss.">Bound the intake</span>.** Bounded queues, reject early, and never use the disk as an unbounded
buffer: "disk full, and the queue kept accepting" is the worst failure mode to discover
during the load event that caused it. Backpressure, rejecting work early instead of
queueing it without a bound, is part of the write design.

**Idempotency is still on the ticket.** Batching and retries multiply duplicates:
every acked path must be replayable, and at-least-once is the honest delivery model all
the way down.

## Ideas worth mentioning out loud

- "High-volume writes trade three things against each other: durability, ordering, latency.
  The data class picks the trade: clickstream buys throughput, money buys durability."
- The <span class="term" tabindex="0" data-def="One logical write becoming several physical ones: every index, every synchronous replica, every per-record flush. Why a schema that looks fast turns out slow.">write amplifiers</span> are the silent killers: indexes, synchronous replicas, fsync per
  record. Removing one is worth more than adding a shard.
- Test the ack point claim by killing the process: whatever the vendor slide says, the
  crash test decides what was durable.

## Follow-ups to expect

- *Is disabling fsync ever acceptable?* For data you are willing to lose: telemetry,
  caches, intermediate state. Name the class, and never let money ride on it.
- *How big should a batch be?* The latency floor decides: big enough to amortize, small
  enough that the added wait stays under the latency that class tolerates.
- *What about write-heavy and read-heavy at once?* Split the paths: the write shape
  and the read shape stop sharing structures.

## Red flags in an answer

- Maximum durability applied uniformly, including throwaway data.
- Global ordering with no named decision that needs it.
- An unbounded write buffer; the disk used as a spool of hope.
- Heavy indexes on the hot ingest table.
- No idempotency on a path that retries.

## Sources

- [Write-Ahead Logging (WAL)](https://www.postgresql.org/docs/current/wal-intro.html), PostgreSQL documentation: the middle rung of the durability ladder, from the engine that implements it, with the cost of fsync stated as the reason it is not free.
- [Apache Kafka documentation, producer configuration](https://kafka.apache.org/documentation/), Apache Software Foundation: the ack-point dial in its rawest form, acks 0, 1, and all, with the durability and throughput consequences of each stated per configuration knob.
