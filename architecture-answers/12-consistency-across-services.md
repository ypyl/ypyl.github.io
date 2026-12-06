---
layout: default
title: "Q12 · Consistency Across Multiple Services"
permalink: /architecture-answers/12-consistency-across-services/
---

# Q12 · What patterns help maintain consistency across multiple services?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "keep data in sync". The axis it turns on: **which service owns the
fact, and how a reader learns it changed**. Two services holding "the same" data are not a
sync problem; they are an ownership question: which service is allowed to change it. Consistency across services is
what you get after ownership is settled: one owner, and copies that are <span class="term" tabindex="0" data-def="A copy of the owner's data built from its events and shaped for one reader: the search index, the analytics table.">projections</span> of the
owner's facts.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 384" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>One owner, many projections</title>
  <desc>Orders owns the fact and appends to an event log. Search and analytics build their own copies by applying those events, and each copy is only as fresh as the events it has applied.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="384" fill="#f5f4ed"/>
  <rect width="960" height="384" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  12</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">ONE OWNER, MANY PROJECTIONS</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="64" y="140" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="144" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Orders</text>
  <text x="144" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">owns the fact</text>

  <rect x="320" y="140" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="392" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Event Log</text>
  <text x="392" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">append-only</text>

  <rect x="576" y="104" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="656" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Search Copy</text>
  <text x="656" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">stale until applied</text>

  <rect x="576" y="248" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="656" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Analytics Copy</text>
  <text x="656" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">stale until applied</text>

  <path d="M 224 172 H 320" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 314 168 L 320 172 L 314 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 464 172 H 512" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 512 136 V 280" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 512 136 H 576" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 570 132 L 576 136 L 570 140" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 512 280 H 576" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 570 276 L 576 280 L 570 284" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="480" y="352" text-anchor="middle" font-size="14" fill="#504e49">one owner per fact; every copy is a projection, lagging by exactly the events it has applied</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Assign every fact exactly one owner.** The owner is chosen by domain ownership, not by
which team has the table today. Everything else holding that data is a projection: a copy
that is consistent only by a stated policy, never by hope.

**Propagate by events, atomically with the commit.** The owner appends the fact to a log as
part of committing it (the <span class="term" tabindex="0" data-def="Write the business row and its event in one local transaction, then relay the event out. A single commit, so the event cannot be lost by a second call that fails after the first succeeded.">outbox pattern</span>: the business row and the event land in one local
transaction). Consumers build and update their copies from the log, which is why the
transport has to be a log and not a queue: a late consumer needs to re-read from its own
position.

**Know each copy's freshness as a number.** "Eventually consistent" is not a design; it is
an apology. A copy carries its last-applied event timestamp, and readers can see how far
behind it is. Staleness becomes a measured property with an alarm, not a surprise.

**When a reader must be current, ask the owner.** A targeted synchronous read of the one
fact, from the owner, for the one use case that needs it (the payment-status check). This
is a scalpel: syncing everything back to the owner recreates the monolith with extra
network hops.

**Two writers on one fact is a boundary bug.** If two services can mutate the same fact,
the service boundaries are wrong, the lost-update races are back, and no pattern will save
the design until ownership is reassigned.

**Invariants spanning services become sagas.** "Order charged implies stock decremented"
cannot be a distributed transaction in most realistic stacks; it becomes a <span class="term" tabindex="0" data-def="A long-running workflow split into local steps, each with a declared compensation that undoes it when a later step fails. What replaces a distributed transaction when the stack will not carry one.">saga</span> of local
steps with declared compensations, or the invariant moves inside one owner's service, where
a plain
transaction can hold it.

## Ideas worth mentioning out loud

- "Shared databases are consistency by accident: it works until the moment it silently
  doesn't, and then two services own every fact."
- The event log is also the rebuild path: a corrupted projection is rebuilt by replay, with
  no producer involvement at all.
- <span class="term" tabindex="0" data-def="A user who just saved sees the save on the next read, not the older state.">Read-your-writes</span> across services is solved with a cursor: wait for the reader's copy to
  reach the event the write produced, then serve.

## Follow-ups to expect

- *What about <span class="term" tabindex="0" data-def="A coordinator has every participant prepare, then tells them all to commit. Holds locks across network round-trips, and makes the coordinator itself a failure domain.">two-phase commit</span>?* It holds locks on every participant across network
  round-trips and makes the coordinator a failure domain, so in most stacks the short answer
  is "locks across a network for a benefit the business cannot see".
- *How do you find the owner?* Domain boundaries: the fact belongs to the service whose
  language the fact is a sentence in.
- *What if a consumer is down for an hour?* That is the point of the log: it catches up
  from its own cursor, and staleness was visible the whole time.

## Red flags in an answer

- A shared database used as the integration mechanism.
- Bidirectional sync between two services.
- Copies with no freshness measurement.
- "Eventually consistent" stated with no policy, no lag metric, and no rebuild path.

## Sources

- [Pattern: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html), Chris Richardson, microservices.io: the mechanism that makes the fact and the event land atomically, which is the foundation every projection rests on.
- [Designing Data-Intensive Applications](https://dataintensive.net/), Martin Kleppmann, O'Reilly: chapter 11, event flows and derived data. The owner-versus-projection framing this answer uses is Kleppmann's, argued across the book's second half.
