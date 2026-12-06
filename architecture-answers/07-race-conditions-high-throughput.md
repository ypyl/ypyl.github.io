---
layout: default
title: "Q7 · Race Conditions in High-Throughput Workflows"
permalink: /architecture-answers/07-race-conditions-high-throughput/
---

# Q7 · How would you prevent race conditions in a high-throughput workflow?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "use locks". The axis it turns on: **which <span class="term" tabindex="0" data-def="A rule that must hold no matter how many writers run at once: the balance never drops below zero, one seat per ticket.">invariant</span> must hold across
concurrent writers, and what enforces it**. A race condition is two writers breaking one
invariant between them: both read a balance of 100, one writes 90, the other writes 110, and
the withdrawal is silently gone. No tool choice means anything until that invariant is a
sentence.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>One writer at a time</title>
  <desc>Without an arbiter, two writers both land on the shared state and the last write wins, losing one update. With an arbiter in front of the shared state, one writer is admitted at a time and the invariant holds.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="400" fill="#f5f4ed"/>
  <rect width="960" height="400" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  7</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">ONE WRITER AT A TIME</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <!-- Panel A: the race -->
  <text x="232" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">The Race</text>
  <rect x="64" y="120" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="150" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Writer A</text>
  <text x="128" y="170" text-anchor="middle" font-size="14" fill="#6b6a64">writes 90</text>
  <rect x="64" y="280" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Writer B</text>
  <text x="128" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">writes 110</text>
  <rect x="272" y="200" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="336" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Shared State</text>
  <text x="336" y="250" text-anchor="middle" font-size="14" fill="#6b6a64">balance</text>

  <path d="M 192 152 H 240 V 216 H 272" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 266 212 L 272 216 L 266 220" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 192 312 H 240 V 248 H 272" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 266 244 L 272 248 L 266 252" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="232" y="380" text-anchor="middle" font-size="14" fill="#6b6a64">both read 100; last write wins, one update is lost</text>

  <!-- Panel B: the gate -->
  <text x="680" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">The Gate</text>
  <rect x="448" y="120" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="512" y="150" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Writer A</text>
  <text x="512" y="170" text-anchor="middle" font-size="14" fill="#6b6a64">writes 90</text>
  <rect x="448" y="280" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="512" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Writer B</text>
  <text x="512" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">writes 110</text>

  <rect x="608" y="200" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="680" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Arbiter</text>
  <text x="680" y="250" text-anchor="middle" font-size="14" fill="#6b6a64">lock, CAS, queue</text>

  <rect x="784" y="200" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="848" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Shared State</text>
  <text x="848" y="250" text-anchor="middle" font-size="14" fill="#6b6a64">balance</text>

  <path d="M 576 152 H 592 V 216 H 608" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 602 212 L 608 216 L 602 220" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 576 312 H 592 V 248 H 608" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 602 244 L 608 248 L 602 252" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 752 232 H 784" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 778 228 L 784 232 L 778 236" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="680" y="380" text-anchor="middle" font-size="14" fill="#504e49">the arbiter admits one writer at a time; the invariant holds</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Name the invariant before naming a tool.** "Balance never goes negative", "one seat per
ticket", "counters move by exact deltas". Until the invariant is a sentence, lock choices are
superstition.

**Enforcement has a hierarchy, ordered by throughput.**

1. *Atomic primitives (<span class="term" tabindex="0" data-def="Compare-and-swap: a write that succeeds only if the value is still what the caller last read. The check and the change are one atomic step.">CAS</span>, conditional update)*: the check and the write are one indivisible
   step (`UPDATE ... WHERE balance >= 10`). Fastest, works only when the invariant is local to
   one record.
2. *Optimistic concurrency (version column)*: writers proceed; the commit verifies the version
   and losers retry. High throughput until contention makes retries expensive.
3. *Pessimistic locks (row locks, distributed locks)*: throughput drops, but waits are
   bounded. Locks must be short, acquired in a consistent order (deadlock prevention), and
   expire safely.
4. *Single-writer serialization*: funnel all writes for a key into one queue partition or one
   actor. Concurrency for that key disappears, ordering comes free, and the queue's rate
   becomes the ceiling.

**Pick by contention, not by habit.** Local invariant, low contention: CAS. Low contention,
multi-record: optimistic. Multi-record invariant under contention: transactions and locks.
Pathologically hot key: single writer per key, so "high throughput" and "one writer" stop
contradicting each other.

**Keep the <span class="term" tabindex="0" data-def="The stretch of code between taking a lock and releasing it. Everything inside it runs one writer at a time, so its length sets your throughput ceiling.">critical section</span> minimal.** Read and lock, copy data out, compute outside, write
back with the check. The longer a lock is held, the lower the ceiling.

**Test the invariant under concurrency.** N parallel writers against the real workflow with an
assertion on the invariant. Sequential unit tests cannot lose a race; parallel load can.

**Measure contention.** Lock wait time, CAS retry rate, queue depth per key. Rising retries
mean the wrong level of enforcement was picked for the contention profile.

## Ideas worth mentioning out loud

- "A race is two writers and no <span class="term" tabindex="0" data-def="Whatever decides which write wins: the lock, the version check, the queue partition. A race is two writers with nothing between them.">arbiter</span>. Name the invariant, then pick the cheapest arbiter
  that still holds it at your throughput."
- Shard the arbiter: one queue partition or actor per key turns a global bottleneck into N
  independent ones.
- Optimistic concurrency scales beautifully until about one in ten writers loses its round;
  then the <span class="term" tabindex="0" data-def="Many writers retrying at once after losing an optimistic check. The retries add load to the exact contention that caused them, so the storm worsens what it answers.">retry storm</span> arrives, and the timeouts, connection pools, and retry caps you set
  start absorbing it instead of the database.

## Follow-ups to expect

- *Distributed locks, Redis, Redlock?* Useful for per-key mutual exclusion with expiry and
  <span class="term" tabindex="0" data-def="A number the store hands out per lock acquisition and checks on every write. A writer whose token is stale is rejected, even if it still believes it holds the lock.">fencing tokens</span>; move to a consensus store when correctness must survive node failure.
- *What about read-modify-write in application code?* That is the race itself. Push the check
  into the atomic layer.
- *How do you prove it holds?* The invariant assertion under concurrent load, run in CI, not
  code review.

## Red flags in an answer

- "We will add a lock if it becomes a problem."
- Locks with no timeout or no acquisition order.
- Process-level mutexes guarding data another process also writes.
- An invariant that exists only as an accident of current timing.

## Sources

- [Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html), PostgreSQL documentation: the pessimistic tier in a real engine. Row locks, lock ordering, and deadlocks, from the database that has to make them work.
- [Single Writer Principle](https://mechanical-sympathy.blogspot.com/2011/09/single-writer-principle.html), Martin Thompson: the serialization tier, from the LMAX work that made single-writer designs a known quantity in high-throughput systems.
