---
layout: default
title: "Q15 · Caching Layers Without Stale Data and Thundering Herds"
permalink: /architecture-answers/15-caching-l1-l2/
---

# Q15 · How do you design caching layers (L1/L2) to avoid stale data and thundering herds?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "add Redis". The axis it turns on: **how stale a read is allowed to be,
and what happens when a key expires under load**. The staleness tolerance decides what may be
cached at all, and the expiry behavior decides whether the cache protects the origin or
stamps it: expire one hot key and every instance hits the database at the same moment.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>The thundering herd</title>
  <desc>Three instances each hold an L1 cache in front of a shared L2. When a hot key expires, all three miss together and hit the origin simultaneously: single-flight and jittered TTLs are the fixes.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="400" fill="#f5f4ed"/>
  <rect width="960" height="400" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  15</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">EXPIRY UNDER LOAD</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="64" y="96" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">L1, ONE PER INSTANCE</text>

  <rect x="64" y="104" width="128" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="126" text-anchor="middle" font-size="14" fill="#504e49">Instance 1</text>
  <rect x="64" y="192" width="128" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="214" text-anchor="middle" font-size="14" fill="#504e49">Instance 2</text>
  <rect x="64" y="280" width="128" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="302" text-anchor="middle" font-size="14" fill="#504e49">Instance 3</text>

  <rect x="400" y="168" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="472" y="198" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">L2 Cache</text>
  <text x="472" y="218" text-anchor="middle" font-size="14" fill="#6b6a64">shared, one TTL</text>

  <rect x="736" y="168" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="800" y="198" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Origin</text>
  <text x="800" y="218" text-anchor="middle" font-size="14" fill="#6b6a64">the real cost</text>

  <path d="M 192 120 H 296 V 186 H 400" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 394 182 L 400 186 L 394 190" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 192 208 H 400" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 394 204 L 400 208 L 394 212" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 192 296 H 296 V 224 H 400" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 394 220 L 400 224 L 394 228" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <path d="M 544 186 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 182 L 736 186 L 730 190" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 544 208 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 204 L 736 208 L 730 212" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 544 230 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 226 L 736 230 L 730 234" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="640" y="252" text-anchor="middle" font-size="14" fill="#504e49">same key expires: all miss together</text>

  <text x="480" y="352" text-anchor="middle" font-size="14" fill="#504e49">single-flight: one request refreshes, the rest wait for it</text>
  <text x="480" y="376" text-anchor="middle" font-size="14" fill="#6b6a64">jitter the TTL: the herd must not expire as one</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**No staleness tolerance, no cache.** Per data class, name the number: prices tolerate seconds,
profiles tolerate minutes, stock answers must be current. If the business cannot name a
number, caching that data is not a design, it is a bet with the product's money.

**Two layers, two jobs.** L1 in-process: microseconds, per instance, bounded small, evicted
by size; it exists to absorb hot keys without network hops. L2 shared: milliseconds, one
copy for the fleet, survives instance restarts. L1 always sits in front of L2, never the
reverse, and L1 entries carry a shorter <span class="term" tabindex="0" data-def="Time to live: how long the store keeps the entry before it expires and the next read goes to the layer behind it.">TTL</span> than L2 so the fleet converges.

**TTL is the safety net, not the mechanism.** Invalidation by event or write-through is the
mechanism (write the DB, then bust or update the key); the TTL catches what the mechanism
misses. Order matters: update the source, then the cache, never cache-first.

**The <span class="term" tabindex="0" data-def="The thundering herd: one expiry wakes every waiter at the same instant, so N instances send the same miss to the origin together. A synchronization problem that looks like a traffic spike.">herd</span> is the failure mode.** When a hot key expires, every instance misses together
and the origin receives the same query N times at once. Three fixes, in order of strength:
<span class="term" tabindex="0" data-def="One request per key refreshes it while the rest wait for that result. Turns a herd into a single query, at the cost of latency for everyone who waited.">single-flight</span> (one request refreshes, the rest of the herd waits for its result), jittered
TTLs (instances expire at different times), and <span class="term" tabindex="0" data-def="The cache refreshes a hot key before it expires, with a probability that rises as expiry nears, so instances never expire the same key at the same instant.">probabilistic early refresh</span> (refresh before
expiry under load).

**Do not cache what cannot be shared.** Per-request, per-user-session data in a shared cache
is complexity nobody asked for, with a latency story attached.

**Version the keys, not the payloads.** `user:17:v2` beats clever in-place payload evolution:
a deploy that changes shape reads a new key, and old entries age out by TTL instead of
poisoning readers.

## Ideas worth mentioning out loud

- "A cache is a trade: faster reads for answers that are old by a known amount. Name the
  amount per data class, or do not cache the class at all."
- Hit rate is a vanity metric next to staleness violations and origin <span class="term" tabindex="0" data-def="Queries per second: the request rate the origin actually receives. The number the cache exists to keep down.">QPS</span> during expiry
  events. Measure the herd directly: origin QPS at the moment a hot key expires.
- Cold start is the same herd with a different cause: warm the hot keys before traffic
  (precompute at deploy), or single-flight absorbs the start too.

## Follow-ups to expect

- *Why not invalidate everything on deploy?* It is a deliberate herd. Invalidate per class,
  with the herd protections on.
- *<span class="term" tabindex="0" data-def="On a miss, the cache loads the value from the origin and keeps it. The default pattern for read-heavy data, because the read path never has to write.">Read-through</span>, <span class="term" tabindex="0" data-def="The cache is updated as part of the write, not on the next read. Write-behind queues that update and accepts a small loss window.">write-through</span>, or write-behind?* Read-through for read-heavy, write-through
  when the cache must track writes, write-behind only when a bounded loss window is
  acceptable and stated.
- *How do you find the hot keys?* Access logs and cache hit counters by key, top-N
  monitored; the herd finds you anyway, but finding it first is cheaper.

## Red flags in an answer

- "TTL of a few minutes, seems fine."
- Caching per-request or per-user data in the shared layer.
- L1 with no size bound.
- Cache updated before the source of truth.
- No jitter or single-flight on a hot key.

## Sources

- [Caching challenges and strategies](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies), AWS Builders' Library: TTL jitter, the thundering herd, and protecting the origin, from the team operating DynamoDB and CloudFront. The delayed expiration and jitter recommendations here are theirs.
- [Scaling Memcache at Facebook](https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf), Nishtala et al., NSDI 2013: the largest documented shared-cache deployment, and the leases mechanism that answers the herd at the cache itself. Evidence that expiry under load is a first-class design problem, not a footnote.
