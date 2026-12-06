---
layout: default
title: "Q18 · Reducing Database Load Without Harming Consistency"
permalink: /architecture-answers/18-reduce-db-load-consistency/
---

# Q18 · What patterns help reduce database load without harming consistency?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "tune the database". The axis it turns on: **what reads may be served
from a copy that is behind**. Every offload moves a read onto data that is, by definition,
not current. The design decides which decisions tolerate which past; consistency is harmed
not by lag itself, but by making a current-needing decision from a behind copy.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 384" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Route by staleness tolerance</title>
  <desc>A reader who just wrote goes to the primary, because it needs its own write. A reader that tolerates a few seconds of lag goes to the replica, which trails the primary by the replication lag.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="384" fill="#f5f4ed"/>
  <rect width="960" height="384" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  18</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">ROUTE BY STALENESS TOLERANCE</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="64" y="104" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="144" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Primary</text>
  <text x="144" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">owns writes</text>

  <rect x="64" y="248" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Replica</text>
  <text x="144" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">seconds behind</text>

  <path d="M 144 168 V 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 140 240 L 144 248 L 148 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="164" y="210" font-size="14" fill="#504e49">replication lag</text>

  <rect x="400" y="104" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="480" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Reader A</text>
  <text x="480" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">just wrote</text>

  <rect x="400" y="248" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="480" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Reader B</text>
  <text x="480" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">tolerates 5s</text>

  <path d="M 400 136 H 224" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 230 132 L 224 136 L 230 140" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="312" y="124" text-anchor="middle" font-size="14" fill="#504e49">read-your-writes</text>

  <path d="M 400 280 H 224" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 230 276 L 224 280 L 230 284" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="312" y="268" text-anchor="middle" font-size="14" fill="#504e49">stale-tolerant read</text>

  <text x="480" y="356" text-anchor="middle" font-size="14" fill="#504e49">the primary keeps only the reads that must be current; everything else is offloaded by class</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Enumerate the read classes first.** Each class gets a staleness tolerance: read-your-writes
(zero for the user's own writes), <span class="term" tabindex="0" data-def="The user's reads stay on the copy their session was pinned to, so their own view keeps moving forward even while other copies lag.">session-sticky</span>, seconds-tolerant, minutes-tolerant
analytics. This table is the entire safety argument: offloading is safe exactly where the
table says it is, and nowhere else.

**Offload the lag-tolerant bulk to replicas.** Automatic, no invalidation code, and lag is
a measured number with an alarm, not a surprise. The primary keeps the writes, the
current-needing reads, and nothing else.

**Solve <span class="term" tabindex="0" data-def="A user who just saved sees the save on the next read, not the older state.">read-your-writes</span> with a token, not with hope.** After a write, the user's next read
either goes to the primary or waits for the replica to pass the write's position
(<span class="term" tabindex="0" data-def="A marker carrying the write's position, so the next read can wait until a copy has passed it. Makes read-your-writes a bounded wait instead of a guess.">catch-up token</span> / session pinning). Without this, users see their own writes vanish and
support tickets arrive before the lag does.

**Guard the decision reads.** The dangerous pattern is not the stale display; it is
read-copy, decide, write: the decision assumes a premise that the copy's lag just broke.
The fix is a conditional write: guard the write with the version that was read, so a stale
premise fails the write instead of corrupting it.

**Attack write-side load too.** Batching writes, fewer round-trips per transaction, moving
reporting off the primary, pooling connections, queueing the writes that can wait.
The cheapest query on the primary is the one that never reaches it.

**Caches follow the same table.** A cached read is a copy that is behind by its TTL or by
event lag; it belongs to a class, and a class with no stated tolerance has no cache
entry either.

## Ideas worth mentioning out loud

- A replica answers from the recent past. Some decisions can act on the past (a profile page
  can be a minute old); others cannot (charging a card needs the current balance). The
  design's job is keeping those two kinds of reads on different paths.
- <span class="term" tabindex="0" data-def="How far a replica sits behind the primary, in time or log position. A number to measure and route by, not an anomaly to apologize for.">Replication lag</span> is not an anomaly to apologize for; it is a number you measure and <span class="term" tabindex="0" data-def="Reads that must be current go to the primary; everything else goes to the replica, whatever its measured lag happens to be at the moment.">route around</span>, like cache staleness. A replica 200 ms behind can serve a profile page; it cannot serve a balance.
- Most 'database load problems' are really 'every read goes to the primary' problems
  mislabeled as a hardware problem.

## Follow-ups to expect

- *How much lag is too much?* The class table answers it: the alarm sits at the
class threshold, not at a global guess.
- *What if a replica falls minutes behind?* It stops receiving lag-tolerant traffic: route
  by measured lag, serve without the panels that needed it, let it catch up.
- *Does queueing writes harm consistency?* It delays it, visibly and by stated policy;
  the class table again decides who may wait.

## Red flags in an answer

- Replicas serving reads that decide writes, with no version check.
- "Lag is usually low", with no measurement and no alarm.
- Read-your-writes left to chance.
- Reporting queries running on the primary "because the replica might be stale".

## Sources

- [Read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html), Amazon DynamoDB Developer Guide: the budget made into an explicit per-call choice. Eventually consistent as the cheaper option and strongly consistent as a priced one is exactly the routing table this answer describes.
- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, O'Reilly: chapter 5, replication lag and the read-your-writes problem. The monotonic-reads and consistent-prefix-reads discussion is the catalog of ways a copy that is only slightly behind still surprises readers.
