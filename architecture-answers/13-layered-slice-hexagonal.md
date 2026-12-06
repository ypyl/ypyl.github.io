---
layout: default
title: "Q13 · Layered, Vertical Slice, and Hexagonal"
permalink: /architecture-answers/13-layered-slice-hexagonal/
---

# Q13 · What are the trade-offs between layered, vertical slice, and hexagonal architectures?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "which is modern". The axis it turns on: **where a change lands, and
how much unrelated code it drags with it**. All three organize the same code; they differ
in what a feature change touches, and what a technology change touches.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Where a change lands</title>
  <desc>In a layered architecture a feature change walks through UI, business logic, and data layers. In a vertical slice it lands in one slice. In a hexagonal architecture a business change lands in the domain core without touching the ports.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="360" fill="#f5f4ed"/>
  <rect width="960" height="360" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  13</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHERE A CHANGE LANDS</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="200" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Layered</text>
  <rect x="120" y="128" width="160" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="200" y="149" text-anchor="middle" font-size="14" fill="#504e49">UI</text>
  <rect x="120" y="184" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="200" y="214" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Business Logic</text>
  <text x="200" y="236" text-anchor="middle" font-size="14" fill="#6b6a64">the rules</text>
  <rect x="120" y="272" width="160" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="200" y="293" text-anchor="middle" font-size="14" fill="#504e49">Data</text>
  <path d="M 200 160 V 176" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 196 176 L 200 184 L 204 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 200 248 V 264" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 196 264 L 200 272 L 204 264" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="200" y="340" text-anchor="middle" font-size="14" fill="#6b6a64">the change walks every layer</text>

  <text x="488" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Vertical Slice</text>
  <rect x="416" y="128" width="144" height="176" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="488" y="200" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Orders</text>
  <text x="488" y="228" text-anchor="middle" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" fill="#6b6a64">ui · logic · data</text>
  <text x="488" y="256" text-anchor="middle" font-size="14" fill="#6b6a64">no layer crossing</text>
  <text x="488" y="340" text-anchor="middle" font-size="14" fill="#6b6a64">the change lands in one slice</text>

  <text x="776" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Hexagonal</text>
  <rect x="704" y="128" width="144" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="776" y="149" text-anchor="middle" font-size="14" fill="#504e49">HTTP port</text>
  <rect x="704" y="184" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="776" y="214" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Domain Core</text>
  <text x="776" y="236" text-anchor="middle" font-size="14" fill="#6b6a64">the business</text>
  <rect x="704" y="272" width="144" height="32" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="776" y="293" text-anchor="middle" font-size="14" fill="#504e49">DB port</text>
  <path d="M 776 160 V 176" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 772 176 L 776 184 L 780 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 776 248 V 264" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 772 264 L 776 272 L 780 264" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="776" y="340" text-anchor="middle" font-size="14" fill="#6b6a64">the change lands in the core</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Layered: changes walk the stack.** UI, business, data: one feature touches all three, plus
the seams between them. The strength is a simple mental model and obvious reuse; the cost is
that every feature is smeared across the codebase, and layers organized by kind (all the
controllers here, all the repositories there) tempt the business rules to leak into the
wrong layer.

**Vertical slice: changes land in one place.** A feature is one slice, UI to data. Adding a
feature adds a slice; deleting one deletes a slice. The cost is duplication across slices
and the constant temptation to grow a "common" module that quietly becomes a new layer
everyone depends on. Discipline: a thin shared kernel, deliberately starved.

**Hexagonal: the domain never learns the technology.** The core holds the business rules
and exposes <span class="term" tabindex="0" data-def="The core's declared interfaces: the shapes it accepts and emits, blind to what delivers them.">ports</span>; <span class="term" tabindex="0" data-def="The code that speaks one technology, HTTP, SQL or a broker, and translates it into the core's ports. Replacing it rewires the application without touching the business rules.">adapters</span> translate HTTP, databases, and message brokers into them.
Swapping an adapter touches the core not at all, and the core is testable without
infrastructure. The cost is ceremony: for a <span class="term" tabindex="0" data-def="Create, read, update, delete: an app whose logic is mostly moving fields in and out of a form, with few business rules to protect.">CRUD</span> app with two rules, ports and adapters buy
indirection with nothing to protect.

**Pick by change profile, and say which changes you expect.** Features churn fastest: slices
win. The delivery technology churns (framework migration, DB swap, adding a message bus):
hexagonal wins. Small team, simple CRUD: layered is honest and cheap. And they compose:
hexagonal inside a vertical slice is a common, sound combo.

**The test is the <span class="term" tabindex="0" data-def="Files touched per feature, and how many of those files were about something else. A cheap measurement of whether the architecture fits the changes that actually arrive.">drag metric</span>.** For the last ten features: how many files did each touch,
and how many of those were about something else? That number, trended, tells you more than
any diagram.

## Ideas worth mentioning out loud

- "Architecture is a bet on which kind of change will be frequent. Layers bet on technology
  churn, slices bet on feature churn, hexagonal bets the domain outlives its adapters."
- Organizing a team by layers guarantees that every feature needs three teams. <span class="term" tabindex="0" data-def="A system's structure comes to mirror the communication structure of the team that built it, whether or not anyone designed it that way.">Conway's law</span>, at code level.
- The shared "commons" module is where all three architectures go to die.

## Follow-ups to expect

- *Where does validation live?* Where the rule is: input shape at the boundary, business
  invariants in the core or the slice that owns them.
- *How do slices share code?* Through a deliberately small <span class="term" tabindex="0" data-def="The small set of code all slices may share: domain types, a few helpers. Kept tiny on purpose so slices stay independent.">kernel</span>; anything either slice
  can change without the other's review goes there, and nothing else.
- *Is hexagonal worth it without a domain?* No. Its whole value is protecting a domain
  worth protecting.

## Red flags in an answer

- Layer counts as the argument ("ours has five layers").
- A giant common module shared by every slice.
- Hexagonal applied to a CRUD form: ceremony with nothing to isolate.
- No answer to "what kind of change did this architecture bet on?"

## Sources

- [Hexagonal Architecture](https://alistaircockburn.com/Hexagonal-Architecture), Alistair Cockburn: the pattern from its originator, motivated exactly by the axis here, business logic that survives swaps of delivery technology.
- [Vertical Slice Architecture](https://jimmybogard.com/vertical-slice-architecture/), Jimmy Bogard: the case that a feature should be organized around the change, not the kind of code, including the organizational drag argument.
- [PresentationDomainDataLayering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html), Martin Fowler: the layered side, honest about where the pattern fits and where it smears features.
