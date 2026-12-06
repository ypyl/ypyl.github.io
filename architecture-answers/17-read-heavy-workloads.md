---
layout: default
title: "Q17 · Designing Read-Heavy Workloads"
permalink: /architecture-answers/17-read-heavy-workloads/
---

# Q17 · How do you design read-heavy workloads for maximum throughput?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "add a cache". The axis it turns on: **where the read is answered from,
and what the invalidation costs**. Every layer between the write and the read buys
throughput by selling staleness and by charging an invalidation fee on every write. The
design is the routing table between them.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 320" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>The read ladder</title>
  <desc>A request is answered at the cheapest layer within its staleness tolerance. On cache miss it falls through to the replica, then to the origin database, each step fresher and more expensive.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="320" fill="#f5f4ed"/>
  <rect width="960" height="320" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  17</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">THE READ LADDER</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="64" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="136" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Request</text>
  <text x="136" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">how stale is OK</text>

  <rect x="280" y="136" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="352" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Cache</text>
  <text x="352" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">TTL stale</text>

  <rect x="496" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="568" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Replica</text>
  <text x="568" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">seconds behind</text>

  <rect x="712" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="784" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Origin DB</text>
  <text x="784" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">fresh, full price</text>

  <path d="M 208 168 H 280" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 274 164 L 280 168 L 274 172" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 424 168 H 496" fill="none" stroke="#504e49" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 490 164 L 496 168 L 490 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="460" y="156" text-anchor="middle" font-size="14" fill="#504e49">on miss</text>
  <path d="M 640 168 H 712" fill="none" stroke="#504e49" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 706 164 L 712 168 L 706 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="676" y="156" text-anchor="middle" font-size="14" fill="#504e49">on miss</text>

  <text x="136" y="240" text-anchor="middle" font-size="14" fill="#6b6a64">staleness tolerance</text>
  <text x="352" y="240" text-anchor="middle" font-size="14" fill="#6b6a64">cheap; stale as the TTL</text>
  <text x="568" y="240" text-anchor="middle" font-size="14" fill="#6b6a64">no invalidation, lag only</text>
  <text x="784" y="240" text-anchor="middle" font-size="14" fill="#6b6a64">always right, always slow</text>

  <text x="480" y="296" text-anchor="middle" font-size="14" fill="#504e49">answer at the cheapest layer that is fresh enough; every layer you keep is paid for in invalidation</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Make reads cheap where they are born before adding layers.** Indexes that match the
query, <span class="term" tabindex="0" data-def="An index holding every column the query needs, so the database answers from the index and never opens the table.">covering indexes</span> that answer it, <span class="term" tabindex="0" data-def="A stored query result: the table already reduced to the columns and rows the page needs, so the read selects instead of joining.">projections</span> that select the page's shape instead of
the entity. The cheapest read is the one the database does not have to work for.

**Route each <span class="term" tabindex="0" data-def="A group of reads that share one freshness requirement. Classified by how old an answer may be, not by which table it comes from: two reads of the same row can sit in different classes.">read class</span> to the cheapest layer inside its <span class="term" tabindex="0" data-def="The maximum age of an answer at which the read is still correct enough. A product decision, not an engineering one: what breaks trust if it is minutes old.">staleness tolerance</span>.** The tolerance
comes from the product: profile pages tolerate minutes, prices tolerate seconds,
payment status tolerates nothing. The <span class="term" tabindex="0" data-def="The table mapping each read class to its layer, TTL and invalidation rule. Reviewed like an API contract: the infrastructure is generated from or checked against it.">routing table</span> is the design; the infrastructure is
just the enforcement of it.

**Caches serve the shared and the hot.** Shared answers (catalogs, configs, rendered
fragments) and hot keys, with one request refreshing the key while the rest wait, and
<span class="term" tabindex="0" data-def="Expiries spread by a random offset instead of a fixed TTL, so a fleet never drops the same keys at the same instant. Without it every instance sees the key vanish together and stampedes the origin.">TTLs jittered</span> so a fleet never expires together. Per-request data does not
belong here no matter how read-heavy the system is.

**Replicas serve everything that tolerates <span class="term" tabindex="0" data-def="How far a replica sits behind the primary. Measurable and routable: reads that tolerate it go to the replica, the rest stay on the primary.">lag</span>.** They cost nothing in invalidation logic:
lag is automatic, measurable, and routed around. Most read-heavy systems under-use
their replicas because their read path never split its classes.

**<span class="term" tabindex="0" data-def="A prebuilt copy of data shaped for one query, fed by events from the service that owns it. Read from the copy instead of joining at query time; rebuild is a replay.">Read models</span> serve the queries whose shape is far from the write shape.** Search, feeds,
dashboards: prebuilt, <span class="term" tabindex="0" data-def="Data copied into the shape the query wants, accepting that a change now touches several places. Write cost paid for read speed.">denormalized</span> views fed by events from the service that owns the data. The
invalidation cost is the pipeline itself: a rebuild is a replay, not a scramble. This is
where the heaviest read paths end up, and it is the honest version of <span class="term" tabindex="0" data-def="Command query responsibility segregation: writes and reads use separate models, so each is shaped for its own job instead of compromising on one table.">CQRS</span> without the
ceremony word.

**Measure the ladder, not just the hit rate.** p99 per read class, hit rate with a
staleness check, and origin <span class="term" tabindex="0" data-def="Queries per second: the request rate the origin actually receives. The number your caching exists to keep down.">QPS</span> as the number you defend. A cache with a 95% hit rate that
serves a stale price is a liability with good statistics.

## Ideas worth mentioning out loud

- "Read-heavy design is a routing problem: every read class has a staleness tolerance, and
  the architecture is the table that maps tolerances to layers."
- The write path pays the invalidation bill that the read path collects. If the write rate
  is also high, the cache may cost more than it saves: run the arithmetic.
- The strongest move is often changing the question: serving a precomputed answer instead
  of computing one per request.

## Follow-ups to expect

- *What about <span class="term" tabindex="0" data-def="A read that must see the caller's own committed write: the cache or replica it hits has to have passed the write's position, or the read goes to the primary.">read-your-writes</span>?* Route the user's next read to the layer that has their
  write: the primary, or a replica that has caught up past the write's position.
- *Denormalization means update anomalies?* Yes: that is the price, paid in the projection
  pipeline instead of at read time. It is the right trade for read-heavy.
- *When does a read need the primary?* Money and invariants: anything a decision then writes
  against, which takes a conditional write to stay safe.

## Red flags in an answer

- Every read hits the primary.
- One cache key space with no per-class tolerance or invalidation story.
- A read model with no rebuild path.
- Throughput numbers quoted without the staleness tolerance they were bought with.

## Sources

- [Scaling Memcache at Facebook](https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf), Nishtala et al., NSDI 2013: the read ladder operated at the largest scale, including the lookaside and write-through choices made per data class.
- [CQRS](https://martinfowler.com/bliki/CQRS.html), Martin Fowler: the read-model pattern, with the counterweight this answer borrows: Fowler warns it fits specific read shapes and is harmful as a default. The heaviest-read-paths bullet should be read with that caveat attached.
