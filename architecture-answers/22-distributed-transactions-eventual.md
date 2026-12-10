---
layout: default
title: "Q22 · Distributed Transactions vs Eventual Consistency"
permalink: /architecture-answers/22-distributed-transactions-eventual/
---

# Q22 · When would you use distributed transactions vs eventual consistency?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not a technology pick. The axis it turns on: **whether the business can
operate on a state that is briefly inconsistent**. Two-phase commit and eventual
consistency are two answers to the same failure: a step fails after another committed. One
refuses the intermediate state outright; the other accepts it and cleans up by policy.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 392" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>All-or-nothing, or converge by policy</title>
  <desc>In two-phase commit a coordinator holds locks on both services until commit. With eventual consistency the owner commits alone and the copies converge by applying events, accepting a briefly inconsistent window.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="392" fill="#f5f4ed"/>
  <rect width="960" height="392" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  22</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">ALL-OR-NOTHING, OR CONVERGE</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="248" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Two-Phase Commit</text>
  <rect x="152" y="104" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="224" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Coordinator</text>
  <text x="224" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">prepare then commit</text>
  <rect x="64" y="248" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Service A</text>
  <text x="128" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">locked</text>
  <rect x="304" y="248" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="368" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Service B</text>
  <text x="368" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">locked</text>
  <path d="M 224 168 V 200" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 128 200 H 368" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 128 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 124 240 L 128 248 L 132 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 368 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 364 240 L 368 248 L 372 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="248" y="336" text-anchor="middle" font-size="14" fill="#6b6a64">all-or-nothing; locks held across the wait</text>

  <text x="716" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Eventual Consistency</text>
  <rect x="552" y="104" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="624" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Orders</text>
  <text x="624" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">commits alone</text>
  <rect x="552" y="248" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="624" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Billing Copy</text>
  <text x="624" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">applies events</text>
  <rect x="760" y="248" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="832" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Search Copy</text>
  <text x="832" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">applies events</text>
  <path d="M 624 168 V 200" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 624 200 H 832" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 624 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 620 240 L 624 248 L 628 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 832 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 828 240 L 832 248 L 836 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="716" y="336" text-anchor="middle" font-size="14" fill="#6b6a64">commit now, converge by policy</text>

  <text x="480" y="368" text-anchor="middle" font-size="14" fill="#504e49">the business decides: can it sell a seat that is briefly double-held?</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Know what a distributed transaction actually costs.** Two-phase commit holds locks on
every participant across network round-trips, makes the <span class="term" tabindex="0" data-def="The node running the commit protocol: it asks every participant to prepare, then tells them all to commit. Its own crash leaves them all waiting, which is why 2PC adds a failure domain.">coordinator</span> a failure domain, and
turns one participant's crash into everyone's waiting. Throughput falls to the speed of the
slowest, most locked participant. It is atomic, and the price is a system-wide pause on
every failure.

**Eventual consistency is not "no consistency".** It is a policy: the service that owns the
fact commits alone, consumers <span class="term" tabindex="0" data-def="Copies catch up to the owner's latest facts by applying its events; the disagreement window shrinks as the lag drains.">converge</span>, and the window of inconsistency is measured, bounded, and cleaned up by
<span class="term" tabindex="0" data-def="An undo step written as new work, because the original commit cannot be rolled back: refund the charge, post the reversing entry, release the reservation. Nothing rolls back; a second, opposite write makes it right.">compensation</span> where money is involved. The cost is designing cleanup instead of preventing the
window: compensations, tokens that make a user's next read see their own write, and a stated
staleness tolerance per class.

**The decision is the business's, per <span class="term" tabindex="0" data-def="A rule that must hold no matter who runs when: the seat is never sold twice, the balance never drops below zero.">invariant</span>, not per system.** "Can the order show
before the charge confirms?" is a product question with a recorded answer. Most invariants
tolerate seconds of ambiguity; the few that do not are usually money and stock, and they
deserve a different pattern entirely.

**For the invariants that cannot be briefly inconsistent, move the invariant, do not
distribute it.** The strongest pattern: give the fact one owner inside one service, where
a plain local transaction holds it. Sell the seat atomically in one place, then converge
everything else by events. Distributed transactions are usually the answer to an
invariant that was allowed to span two services by accident, when it belonged to one owner.

**The <span class="term" tabindex="0" data-def="Reserve the scarce thing atomically in the one place that owns it, confirm the rest asynchronously, release on timeout. The user's answer is correct at every instant; only the rest converges.">reservation pattern</span> is the middle road.** Reserve locally and atomically (one
owner), confirm the rest asynchronously, release on timeout. The user-facing answer is
correct at every instant; the distributed part is convergence, not correctness.

## Ideas worth mentioning out loud

- "Two-phase commit prevents the intermediate state; eventual consistency prices it.
  The question is which invariants can afford the price."
- The <span class="term" tabindex="0" data-def="Two-phase commit: a coordinator asks every participant to prepare, then tells them all to commit. Atomic, but locks are held across network round-trips.">2PC</span> instinct is usually a boundary smell: if two services must commit atomically,
  ask why the fact lives in two places at all.
- Eventual is not an apology when it is a policy: lag measured, compensations designed,
  windows bounded. It is an apology exactly when none of those exist.

## Follow-ups to expect

- *When is 2PC actually justified?* Small participant counts, one administrative domain,
  low contention, and a genuinely atomic business rule. Rare, but not never.
- *How do you converge after a failure?* Events from the log of the service that owns the
  fact, consumers replaying from their own cursor; the window is visible, not hidden.
- *What breaks eventual?* Charging without checking stock because "it usually converges
  in time": the one invariant that cannot be briefly wrong, routed through the pattern
  that assumes it can.

## Red flags in an answer

- 2PC as the default integration mechanism.
- "Eventually consistent" with no compensation, no lag metric, and no bound.
- The atomic invariant left spanning services, instead of moved to one owner.
- No recorded business decision about the acceptable windows.

## Sources

- [CAP Twelve Years Later: How the Rules Have Changed](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/), Eric Brewer, IEEE Computer 2012: the theorem's own author revising his position. Choose consistency or availability per operation, because both are expensive; the business-decides framing of this answer is Brewer's, applied to a narrower question.
- [A Critique of the CAP Theorem](https://arxiv.org/abs/1509.05393), Martin Kleppmann, 2015: the argument that CAP is too coarse to make consistency decisions with, which supports the per-invariant conclusion and undermines any answer that ends with the letters C, A, and P.
