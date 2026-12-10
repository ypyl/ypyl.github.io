---
layout: default
title: "Q19 · Hot Partition Problems"
permalink: /architecture-answers/19-hot-partitions/
---

# Q19 · How do you approach hot partition problems?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "rebalance harder". The axis it turns on: **whether the hotspot is a
key, a tenant, or a time window**. The three shapes have different causes and different
fixes; the expensive mistake is applying one fix to all three, or adding nodes when the
problem is that nothing spreads.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Diagnose the shape first</title>
  <desc>A hot partition is diagnosed as one of three shapes: a hot key, fixed by sharding and merging; a hot tenant, fixed by isolation; or a hot time window, fixed by salting the buckets.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="360" fill="#f5f4ed"/>
  <rect width="960" height="360" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  19</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">DIAGNOSE THE SHAPE FIRST</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="400" y="104" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="480" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Hot Partition</text>
  <text x="480" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">diagnose the shape</text>

  <path d="M 480 168 V 200" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 160 200 H 800" fill="none" stroke="#504e49" stroke-width="1.5"/>

  <rect x="80" y="248" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="160" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Hot Key</text>
  <text x="160" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">fix: shard + merge</text>
  <path d="M 160 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 156 240 L 160 248 L 164 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <rect x="400" y="248" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="480" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Hot Tenant</text>
  <text x="480" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">fix: isolate by tier</text>
  <path d="M 480 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 476 240 L 480 248 L 484 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <rect x="720" y="248" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="800" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Hot Window</text>
  <text x="800" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">fix: salt the buckets</text>
  <path d="M 800 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 796 240 L 800 248 L 804 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="480" y="336" text-anchor="middle" font-size="14" fill="#504e49">a key is scattered, a tenant is isolated, a window is salted; adding nodes spreads none of them</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Diagnose before fixing, because the fixes are not interchangeable.** A key hotspot means
one item absorbs the traffic; a tenant hotspot means one customer outgrew their slice; a
time-window hotspot means the current bucket takes all the writes. Monitor per-partition
load and alert on <span class="term" tabindex="0" data-def="The busiest partition's load measured against the average. The average is the number that keeps looking healthy while one partition burns.">skew (max/mean)</span>, because the average is exactly the number that looks
fine while one partition burns.

**Hot key: <span class="term" tabindex="0" data-def="Every lookup has to hit all N subkeys in parallel and merge the answers, so the read is no faster than its slowest shard and one lagging shard delays every caller.">scatter and merge</span>.** Split the hot key into N subkeys (<span class="term" tabindex="0" data-def="Appending a random number to a key so its writes land on N different partitions instead of one. Reads must then gather all N back.">salted</span>), read all N in
parallel and merge, and the load spreads across partitions. Cheaper for read-hot keys:
cache the <span class="term" tabindex="0" data-def="The one record every request touches: a famous account's profile, a single product page. The hot key made concrete, named after the account whose popularity lands all of its reads on one partition.">celebrity</span>, or add read-only replicas of that item. The scatter trick is
for write-hot keys, where no cache saves you.

**Hot tenant: isolate by tier.** One large customer should not share partitions with the
long tail: move them to dedicated shards, give noisy neighbors quotas, and let the tiering
be explicit so the next large customer is a routing change, not an incident. The customer
usually pays for their tier; make the isolation a feature.

**Hot window: <span class="term" tabindex="0" data-def="Three answers to the always-hot newest bucket: accept it as normal, buy headroom for it, or salt it into N sub-buckets. Cost and complexity rise left to right, and only the third changes the key.">accept, provision, or salt</span>.** In time-partitioned data the newest bucket is
always the hottest; that is normal and needs headroom, plus <span class="term" tabindex="0" data-def="Old partitions move to cheaper, slower storage on a retention schedule. Queries still reach them, just slower and for less money, while the newest partitions stay on fast disks.">hot/cold tiering</span> so old
partitions stop costing. A pathological spike (a flash event landing in one minute) is
salted like a hot key: write to N sub-buckets of the current window and merge on read.

**Re-keying is the last resort with a plan.** If the partition key itself is the defect
(low <span class="term" tabindex="0" data-def="How many distinct values a column has. Low cardinality (status, country) makes a poor partition key; high cardinality (user id, order id) spreads evenly.">cardinality</span>, bad hash input), re-keying means a migration: <span class="term" tabindex="0" data-def="Writing to the old and new place at once during a migration, so both stay current until the cutover, with a plan for writes that land in between.">dual-write</span> or backfill,
consistent hashing to limit the blast radius, and a rollback. Choose keys with the traffic
shape in mind from the start: high cardinality, stable under the real query
patterns.

## Ideas worth mentioning out loud

- "The average partition load is a lie during a hotspot: the system has one full box and
  several bored ones, and scaling out buys more bored boxes."
- Ask which celebrity it is: read-hot or write-hot. One answer is a cache, the other is
  an architecture change.
- Skew monitoring is cheaper than the fix: max/mean per partition, trended, catches the
  hotspot before the users do.

## Follow-ups to expect

- *Doesn't salting break lookups by key?* Reads must <span class="term" tabindex="0" data-def="One lookup becomes N: the caller asks every salted subkey at once and merges the answers itself, because no single partition holds the whole value any more.">scatter-and-gather</span> for that key. Salt
  only the keys that need it, not the whole space.
- *Consistent <span class="term" tabindex="0" data-def="A hashing scheme where adding or removing a node moves only the keys that belong to that node, instead of reshuffling every key across the ring.">hashing</span> fixes this?* It fixes rebalance cost, not skew: a celebrity key
  still lands on exactly one node no matter how you hash.
- *How do you provision the hot tail for time-series?* Headroom on the newest partition
  and automatic tiering down; the hot window is expected, not an anomaly.

## Red flags in an answer

- "Add more nodes", offered before any shape is diagnosed.
- Salting everything, including keys read by direct lookup.
- No per-partition metrics, only fleet averages.
- A re-key proposed with no migration plan and no rollback.

## Sources

- [Scaling DynamoDB: How partitions, hot keys, and split for heat impact performance](https://aws.amazon.com/blogs/database/part-3-scaling-dynamodb-how-partitions-hot-keys-and-split-for-heat-impact-performance/), AWS Database Blog: key-shaped and window-shaped hotspots from the vendor whose customers hit them at the largest scale, including their own scatter strategy for hot attributes.
- [Caching challenges and strategies](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies), AWS Builders' Library: the hot-key treatment, including the observation that the fix differs for read-hot and write-hot keys.
