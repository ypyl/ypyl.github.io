---
layout: default
title: "Q16 · Vertical vs Horizontal Scaling"
permalink: /architecture-answers/16-vertical-vs-horizontal-scaling/
---

# Q16 · What are the signals that a system needs vertical scaling vs horizontal scaling?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "cloud says scale out". The axis it turns on: **which resource is
saturated, and whether the workload can be split at all**. Scaling is a direction chosen
against a measured constraint; the wrong direction buys hardware and changes nothing.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 384" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>The saturated resource decides</title>
  <desc>CPU-bound workloads can be split across instances. Memory-bound workloads hit a vertical ceiling or need the leak fixed. State-bound workloads cannot scale out until the state is split or removed.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="384" fill="#f5f4ed"/>
  <rect width="960" height="384" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  16</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">THE SATURATED RESOURCE DECIDES</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="64" y="104" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">CPU-bound</text>
  <text x="144" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">compute saturates</text>
  <path d="M 224 136 H 288" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 282 132 L 288 136 L 282 140" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="288" y="104" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="368" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Scale Out</text>
  <text x="368" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">more instances</text>
  <text x="480" y="142" font-size="14" fill="#6b6a64">splittable: each instance takes a share</text>

  <rect x="64" y="184" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="214" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Memory-bound</text>
  <text x="144" y="234" text-anchor="middle" font-size="14" fill="#6b6a64">heap, buffers, cache</text>
  <path d="M 224 216 H 288" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 282 212 L 288 216 L 282 220" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="288" y="184" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="368" y="214" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Scale Up</text>
  <text x="368" y="234" text-anchor="middle" font-size="14" fill="#6b6a64">bigger box / fix leak</text>
  <text x="480" y="222" font-size="14" fill="#6b6a64">vertical hits a ceiling; a leak never heals</text>

  <rect x="64" y="264" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="294" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">State-bound</text>
  <text x="144" y="314" text-anchor="middle" font-size="14" fill="#6b6a64">one writer, one disk</text>
  <path d="M 224 296 H 288" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 282 292 L 288 296 L 282 300" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="288" y="264" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="368" y="294" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Split the State</text>
  <text x="368" y="314" text-anchor="middle" font-size="14" fill="#6b6a64">partition by key</text>
  <text x="480" y="302" font-size="14" fill="#6b6a64">unsplittable state caps the whole fleet</text>

  <text x="480" y="356" text-anchor="middle" font-size="14" fill="#504e49">the saturated resource picks the direction; measure before buying either</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Diagnose the constraint before choosing a direction.** CPU, memory, I/O, connections,
locks: which one saturates first under load? <span class="term" tabindex="0" data-def="Horizontal scaling: more instances of the same size. It converts a capacity problem into a partitioning problem, which is why splittability decides whether it works.">Scaling out</span> a memory-bound system multiplies
the leak; scaling up a CPU-bound system wastes the money a second instance would have
spent better. The saturation measurement is the entire basis of the decision.

**<span class="term" tabindex="0" data-def="Whether the workload can be divided across machines at all: independent requests, state that partitions by key, no invariant demanding a single writer. It decides scale-out before instance count does.">Splittability</span> is the real question for scale-out.** The workload splits if requests are
independent, state is shareable or partitionable by key, and no single-writer invariant
demands one owner. Stateless services split trivially; stateful ones split only after the
state is partitioned or moved out of the request path (session store, cache, database).

**Vertical is a legitimate, temporary answer.** No code change, minutes of work, and the
right move for a state-bound single node or a small load. Its costs are the ceiling (the
biggest box exists), the <span class="term" tabindex="0" data-def="One machine means one outage point: when it fails, everything on it fails, and no amount of CPU or RAM removes that.">single failure domain</span>, and price growth that stays linear while the
box grows quadratically. Buy it knowingly, with a plan for what comes next.

**Check the cheaper fixes first.** The hot path is usually the problem, not the fleet size:
an <span class="term" tabindex="0" data-def="One query per row of a parent list: 1 query for 100 orders, then 100 more for their lines. The usual cause of a page that is slow only when it has data.">N+1 query</span>, a missing index, an answer that could be cached, a call that could be async.
Scaling is the most expensive fix and it should be last, not first, because it converts a
code problem into a permanent bill.

**Horizontal needs the ops story to match.** A balancer, health checks, deployment
automation, and a partitioning plan for whatever state remains. Half of scale-out is code;
the other half is the operational machinery that makes N instances cheaper than one big
box rather than more fragile than it.

## Ideas worth mentioning out loud

- "Scaling is a purchase order signed against a measurement. Without the measurement, it
  is a donation to the cloud provider."
- The pattern in the field: scale up to buy time, fix the split, then scale out. Staying
  on step one is how teams end up paying for the biggest box in the region.
- State is the enemy of horizontal scaling. Every kilobyte moved out of the request path
  repays itself in instances you no longer need.

## Follow-ups to expect

- *How do you handle stateful services?* Partition by key, or externalize the
  state to a store whose job is holding it, and keep the service itself stateless.
- *Sticky sessions or shared session stores?* Shared store; <span class="term" tabindex="0" data-def="The balancer sends each user to the same instance. Session state keeps working, and load pins itself to a node that can no longer be replaced freely.">sticky sessions</span> pin load and
  make deploys fragile.
- *Autoscaling?* Splittability first, then warm-up time matters: an instance that joins
  cold is capacity that is not there yet, however many replicas it has.

## Red flags in an answer

- Scaling out to fix a slow query.
- Horizontal instances against a memory leak: the leak, times N.
- "We scaled up because it was simpler", at a load that already needs N+1.
- Nobody can name which resource saturates first.

## Sources

- [Design to scale out](https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/scale-out), Microsoft Azure Architecture Center: the platform-vendor version of the argument, notable because it immediately concedes the axis: scale out works when instances are stateless or state is partitioned, which is the splittability condition.
- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, O'Reilly: the partitioning chapters, for what splitting actually costs once you commit to it.
