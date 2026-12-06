---
layout: default
title: "Q24 · Schema Evolution Without Downtime"
permalink: /architecture-answers/24-schema-evolution-no-downtime/
---

# Q24 · What's your strategy for schema evolution without downtime?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "run a migration tool". The axis it turns on: **how many versions of
the shape must be readable at once**. A <span class="term" tabindex="0" data-def="Replacing instances in batches while the rest keep serving, so old and new code handle the same data at the same time.">rolling deploy</span> forces the answer to at least two:
the old code and the new code read and write the same data simultaneously, for the whole
duration of the release. Schema evolution without downtime is the discipline of designing
for that window instead of discovering it.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Expand, migrate, contract</title>
  <desc>During a rolling deploy, code version one and version two both serve traffic, so the data must be readable in both shapes. The protocol is expand to add the new shape, migrate to backfill, and contract to remove the old shape only after the last old reader is gone.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="360" fill="#f5f4ed"/>
  <rect width="960" height="360" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  24</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">EXPAND, MIGRATE, CONTRACT</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="64" y="104" width="128" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="128" y="126" text-anchor="middle" font-size="14" fill="#504e49">Code v1</text>
  <rect x="224" y="104" width="128" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="288" y="126" text-anchor="middle" font-size="14" fill="#504e49">Code v2</text>
  <text x="384" y="124" font-size="14" fill="#504e49">both live during a rolling deploy</text>

  <rect x="64" y="200" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Expand</text>
  <text x="144" y="250" text-anchor="middle" font-size="14" fill="#6b6a64">add the new shape</text>
  <path d="M 224 232 H 400" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 394 228 L 400 232 L 394 236" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <rect x="400" y="200" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="480" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Migrate</text>
  <text x="480" y="250" text-anchor="middle" font-size="14" fill="#6b6a64">backfill, dual-shape</text>
  <path d="M 560 232 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 228 L 736 232 L 730 236" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <rect x="736" y="200" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="816" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Contract</text>
  <text x="816" y="250" text-anchor="middle" font-size="14" fill="#6b6a64">remove the old shape</text>

  <text x="144" y="296" text-anchor="middle" font-size="14" fill="#6b6a64">both shapes written</text>
  <text x="480" y="296" text-anchor="middle" font-size="14" fill="#6b6a64">every row speaks both</text>
  <text x="816" y="296" text-anchor="middle" font-size="14" fill="#6b6a64">only when v1 is gone</text>

  <text x="480" y="336" text-anchor="middle" font-size="14" fill="#504e49">at least two versions must be readable at once: the whole strategy is planning for that window</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**The answer to the axis is "two, always".** Old and new code coexist during every rolling
deploy, on the same data. Sometimes more than two: slow consumers on a stream, offline
mobile clients, partner integrations nobody remembered. The design counts the readers and
keeps every shape they still read.

**Expand, migrate, contract, never combine.** Expand: add the new column or field; old
code ignores it, new code writes both. Migrate: backfill in throttled batches, outside the
request path. Contract: remove the old shape only after the last old reader is provably
gone. The cardinal sin is repurposing or renaming in place: the instant you change a
field's meaning, every old reader is silently wrong.

**Make two-version readability cheap with parser discipline.** Readers ignore unknown
fields (<span class="term" tabindex="0" data-def="Old code reads data written by new code, ignoring fields it does not recognize. Half of the two-version rule; the other half is a default for every absent field.">forward compatibility</span>); writers tolerate absent ones and every field has a
meaningful default or an explicit "absent". With those two habits, "additive change" works
for databases, JSON, protobuf, and event schemas alike.

**Databases migrate online, not at 2 a.m. with an ALTER.** Create the new structure,
<span class="term" tabindex="0" data-def="During the transition, both the old and the new code write both shapes, so either version can read the row.">dual-write</span> or use the database's <span class="term" tabindex="0" data-def="Build a shadow table, copy the rows into it and keep it in sync, then swap it in. A migration that never holds a blocking lock on the hot table.">online schema change tool</span> (create, copy, swap), backfill
in the background with load-aware throttling, then drop the old. A blocking ALTER on the
hot table is downtime, whatever the maintenance window calls it.

**Streams and queues extend the window.** A consumer lagging by hours reads shapes the
producer retired hours ago. <span class="term" tabindex="0" data-def="A service holding every schema version and rejecting any change a live consumer could not read. The two-version window, enforced before the deploy instead of after the incident.">Schema registries</span> with compatibility rules are the
enforcement: the registry rejects the change that would strand a live consumer, before
it ships.

**Prove it in CI.** Read old data with new code, write new data with old code, and fail
the build on a parse error. Version tolerance is a test, not a vibe.

## Ideas worth mentioning out loud

- "Schema evolution is a deploy problem that shows up as a data problem. The data must
  serve two readers for one release cycle, and the whole strategy is budgeting that
  window."
- The contract step is the one everyone skips, and the skipped contracts are where old
  shapes pile up: every unused column in a hot table is a write tax on every insert, and
  nobody has been paid to remove it. The same ratchet, at schema level.
- Know who your readers are: metrics on version usage, not assumptions. "Old clients are
  gone" is a claim; the version counter is a fact.

## Follow-ups to expect

- *How long do we dual-write?* Until the last old reader is provably gone: version usage
  metrics decide, not the calendar.
- *How do renames work?* New field with the new name, backfill, migrate readers, then
  contract the old field. Never reuse the old name for new meaning.
- *What about document stores, where there is no schema?* Same protocol, plus per-record
  drift: readers must tolerate five shapes of the same record, because nothing enforced
  one shape. The window never closes on its own.

## Red flags in an answer

- A destructive change shipped in the same release as the code that wants it.
- "We deploy fast, the window is tiny." The window exists; its size is not the argument.
- A big-bang ALTER on the live table, scheduled for a quiet hour.
- No way to tell which reader versions are still alive.
- A required field added with no default, stranding every old writer.

## Sources

- [Zero-downtime database schema migration strategies](https://www.bytebase.com/blog/zero-downtime-database-schema-migration), Bytebase: expand and contract in current practice, including the batching and throttling details of the backfill step.
- [gh-ost](https://github.com/github/gh-ost), GitHub: the online migration tool GitHub built for its own MySQL fleet, a production implementation of the create-copy-swap mechanics.
- [Schema Registry overview](https://docs.confluent.io/platform/current/schema-registry/overview.html), Confluent: compatibility rules that reject the producer change that would strand a live consumer, which is the two-version window enforced on streams instead of assumed.
