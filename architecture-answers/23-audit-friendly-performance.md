---
layout: default
title: "Q23 · Audit-Friendly Systems Without Killing Performance"
permalink: /architecture-answers/23-audit-friendly-performance/
---

# Q23 · How do you design an audit-friendly system without killing performance?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "log more". The axis it turns on: **whether the audit is a byproduct
of the write or a second write**. The standard failure: the application writes the entity,
then writes the audit log, in a second call. Two writes, two failure modes, and a drift
between the ledger and the truth that is discovered exactly when the audit is needed.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 392" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Second write, or byproduct</title>
  <desc>When the application writes the service database and the audit store separately, the two writes drift apart. When the audit is derived from the database's own commit log via CDC or the outbox pattern, it cannot disagree with the state.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="392" fill="#f5f4ed"/>
  <rect width="960" height="392" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  23</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">SECOND WRITE, OR BYPRODUCT</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="248" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Second Write</text>
  <rect x="152" y="104" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="224" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Application</text>
  <text x="224" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">two writes</text>
  <rect x="64" y="248" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Service DB</text>
  <text x="128" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">the truth</text>
  <rect x="288" y="248" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="360" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Audit Store</text>
  <text x="360" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">drifts apart</text>
  <path d="M 224 168 V 200" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 128 200 H 360" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 128 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 124 240 L 128 248 L 132 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 360 200 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 356 240 L 360 248 L 364 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="248" y="336" text-anchor="middle" font-size="14" fill="#6b6a64">two writes, two failure modes: drift is certain</text>

  <text x="716" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Byproduct</text>
  <rect x="568" y="104" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="640" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Application</text>
  <text x="640" y="154" text-anchor="middle" font-size="14" fill="#6b6a64">one write</text>
  <rect x="568" y="248" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="640" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Service DB</text>
  <text x="640" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">the outbox lives here</text>
  <rect x="784" y="248" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="848" y="278" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Audit Copy</text>
  <text x="848" y="298" text-anchor="middle" font-size="14" fill="#6b6a64">derived</text>
  <path d="M 640 168 V 240" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 636 240 L 640 248 L 644 240" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 712 280 H 784" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 778 276 L 784 280 L 778 284" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="748" y="232" text-anchor="middle" font-size="14" fill="#504e49">CDC or outbox</text>
  <text x="716" y="336" text-anchor="middle" font-size="14" fill="#504e49">the audit is derived: it cannot disagree</text>

  <text x="480" y="368" text-anchor="middle" font-size="14" fill="#504e49">one write, derived audit: the ledger agrees with the state by construction</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**The byproduct is the design goal.** The audit must be produced by the same event that
changes the state, so disagreement becomes structurally impossible. Three mechanisms, in
order of app-code cost: the <span class="term" tabindex="0" data-def="Write the business row and the audit event in one local transaction, then relay the event out. Neither can exist without the other.">outbox</span> (the business row and the audit event commit in one
local transaction, a relay publishes them); <span class="term" tabindex="0" data-def="Change data capture: reading the database's own replication log and turning each change into an event, so nothing has to be instrumented in application code.">CDC</span> (the database's own log becomes the audit
source, zero application code, and it catches rogue writes including manual SQL);
temporal tables or triggers inside the database (history commits with the row).

**A second write is the anti-pattern.** The entity write succeeds, the audit write fails
or lags, and the ledger now disagrees with the truth. The drift is invisible until the
audit is opened, which is the moment agreement is the entire point of having one.

**Append-only, always.** Audit records are written once and never updated: no UPDATE path
exists, and if tamper-evidence matters, the storage is <span class="term" tabindex="0" data-def="Write once, read many: storage that cannot modify or delete what it holds.">WORM</span> or <span class="term" tabindex="0" data-def="Each record carries a hash of the one before it, so editing or deleting an entry breaks the chain and the break is visible.">hash-chained</span>. An audit log
that can be edited is a suggestion, not an audit.

**The audit never sits on the business write path's critical section.** The commit carries
the event (cheap); the pipeline carries the audit elsewhere. Reads of the audit are served
from its own store, indexed by actor, time, and <span class="term" tabindex="0" data-def="An id carried by every step of one workflow, so the audit reads as one story instead of unrelated rows.">correlation ID</span>, never by scanning
production tables.

**Record intent, not just diffs.** Who acted, what action, the state before and after, when,
and the correlation ID that ties the whole workflow together. The
"why" usually lives in the command that started the workflow; capture it at the entry, or
it is gone.

**Performance answer in one line: one commit, derived everything.** The business write
pays only for its own commit; the audit pays for storage and a pipeline, off the request
path, batched at leisure.

## Ideas worth mentioning out loud

- "An audit trail that can disagree with the state is a liability with a timestamp. The
  byproduct patterns make disagreement impossible rather than unlikely."
- CDC is the strongest story in the room: it audits what actually hit the database,
  including the 2 a.m. manual UPDATE no application event would ever have recorded.
- Ask what the audit is for before designing it: regulatory retention shapes storage;
  internal forensics shapes indexing; insider-threat concern shapes tamper-evidence.

## Follow-ups to expect

- *Does the audit need to be synchronous?* The commit is; the query path does not need to
  be. Regulators want the event to exist, not the event to be searchable within
  milliseconds.
- *Triggers or events?* Triggers catch everything that touches the tables; application
  events carry intent. Many systems want both, feeding the same store.
- *What is the retention cost?* Compliance windows are long; tier the storage (hot for
  recent, cheap and immutable for the rest) before the volume decides for you.

## Red flags in an answer

- The audit written by the same request handler as the entity, in a second call.
- An audit table with an UPDATE endpoint.
- "We turned audit off in production for performance."
- Audit queries running as full scans on the primary database.

## Sources

- [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html), Martin Fowler: the audit as the event sequence itself, the strongest form of the byproduct argument, with Fowler's own caveat about the pattern's demands.
- [Debezium](https://debezium.io): change data capture as the zero-application-code byproduct mechanism, auditing what actually hit the database, including the writes no application event would ever have recorded.
- [Temporal tables](https://learn.microsoft.com/en-us/sql/relational-databases/tables/temporal-tables), Microsoft SQL Server documentation: system-versioned history committing with the row, the byproduct implemented as a database feature.
