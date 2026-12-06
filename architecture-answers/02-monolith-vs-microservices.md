---
layout: default
title: "Q2 · Monolith, Modular Monolith, or Microservices"
permalink: /architecture-answers/02-monolith-vs-microservices/
---

# Q2 · How do you decide between a monolith, modular monolith, and microservices for a new system?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "pick a shape from a menu". The axis it turns on: **what a moved boundary
costs later**, not what the topology looks like on day one. All three options hold the same
business capabilities; what differs is what enforces the boundary between them, and what it
costs to redraw it once it exists.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 384" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Same boundary, different price</title>
  <desc>The same three modules, Orders, Billing, and Search, shown as a monolith with convention-only boundaries, a modular monolith with enforced boundaries in one deployable, and microservices where the boundary is a network call between three deployables.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="384" fill="#f5f4ed"/>
  <rect width="960" height="384" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  2</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">SAME BOUNDARY, DIFFERENT PRICE</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <!-- Panel titles -->
  <text x="200" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Monolith</text>
  <text x="488" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Modular Monolith</text>
  <text x="768" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Microservices</text>

  <!-- Panel 1: monolith, boundary is convention -->
  <rect x="64" y="104" width="272" height="136" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <rect x="80" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="112" y="172" text-anchor="middle" font-size="14" fill="#504e49">Orders</text>
  <rect x="168" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="200" y="172" text-anchor="middle" font-size="14" fill="#504e49">Billing</text>
  <rect x="256" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="288" y="172" text-anchor="middle" font-size="14" fill="#504e49">Search</text>

  <!-- Panel 2: modular monolith, boundary is enforced code, one deployable -->
  <rect x="352" y="104" width="272" height="136" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <rect x="368" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="400" y="172" text-anchor="middle" font-size="14" fill="#504e49">Orders</text>
  <rect x="456" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="488" y="172" text-anchor="middle" font-size="14" fill="#504e49">Billing</text>
  <rect x="544" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="576" y="172" text-anchor="middle" font-size="14" fill="#504e49">Search</text>

  <!-- Panel 3: microservices, boundary is a network call, three deployables -->
  <rect x="640" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="672" y="172" text-anchor="middle" font-size="14" fill="#504e49">Orders</text>
  <rect x="736" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="768" y="172" text-anchor="middle" font-size="14" fill="#504e49">Billing</text>
  <rect x="832" y="136" width="64" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="864" y="172" text-anchor="middle" font-size="14" fill="#504e49">Search</text>
  <path d="M 704 168 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 164 L 736 168 L 730 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 800 168 H 832" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 826 164 L 832 168 L 826 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Panel annotations -->
  <text x="200" y="280" text-anchor="middle" font-size="14" fill="#504e49">one deployable</text>
  <text x="200" y="300" text-anchor="middle" font-size="14" fill="#6b6a64">boundary is convention</text>
  <text x="488" y="280" text-anchor="middle" font-size="14" fill="#504e49">one deployable</text>
  <text x="488" y="300" text-anchor="middle" font-size="14" fill="#6b6a64">boundary is enforced code</text>
  <text x="768" y="280" text-anchor="middle" font-size="14" fill="#504e49">three deployables</text>
  <text x="768" y="300" text-anchor="middle" font-size="14" fill="#6b6a64">boundary is a network call</text>

  <text x="488" y="352" text-anchor="middle" font-size="14" fill="#6b6a64">same modules, same business boundary; only the enforcement and the moving cost change</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Boundaries are drawn before topology is picked.** Identify the <span class="term" tabindex="0" data-def="A thing the business does for someone: take an order, issue a refund. Not a layer and not a service. The same capabilities exist in all three topologies.">business capabilities</span> first:
orders, billing, search. They exist in all three options. Topology only decides what enforces
the seams between them.

**Know the three enforcement levels.**

- *Monolith*: the boundary is convention. Free to draw, free to cross, and every crossing adds
  coupling that no diagram shows.
- *Modular monolith*: the boundary is enforced code. Modules expose internal APIs and import
  rules are checked in CI. One deployable, real seams.
- *Microservices*: the boundary is a network call plus <span class="term" tabindex="0" data-def="Each service owns its tables and nobody else reads them directly. The hardest boundary to enforce, and the reason extraction is the expensive part.">separate data ownership</span>. The strongest
  enforcement, at the highest standing price: latency on every hop, partial failure to
  handle, consistency to reconcile, contracts to version, tracing to read.

**Default for a new system: <span class="term" tabindex="0" data-def="One deployable, one process, and modules that cannot reach into each other: internal APIs plus import rules enforced in CI.">modular monolith</span>.** One deploy pipeline, and boundaries that are
actually enforced. Every system that later needs microservices first needs exactly these module
seams; extraction happens along them.

**Extract on evidence, not anticipation.** Each trigger names one module, not the whole system:
an independent scaling profile, a team ownership boundary, a deploy-cadence conflict, a
fault-isolation need. "We will be big someday" is not a trigger.

**Extraction is one module at a time.** <span class="term" tabindex="0" data-def="Grow the new shape around the old one until nothing calls the old path. Each move is small enough to reverse, and the old code keeps serving until its last caller is gone.">Strangler pattern</span>: move one capability behind an
interface, then behind a process. Small moves stay reversible.

**Name the cost of a moved boundary.** In a modular monolith, moving a boundary is refactoring
plus tests in one repo: days. In microservices, it is splitting data, rewriting contracts,
coordinating deploys: weeks to months. The choice decides which bill you pay later, and you pay
it while knowing the least about the domain.

## Ideas worth mentioning out loud

- "A boundary nobody enforces is not a boundary; a boundary you cannot afford to move is a
  trap. The modular monolith gives you enforced seams that stay movable."
- <span class="term" tabindex="0" data-def="Organizations build systems that mirror their own communication structure. Four teams produce four services, whether the domain needs them or not.">Conway's law</span> runs this decision more than latency does. Split when the organization splits.
- Scale pressure usually applies to one or two modules, not the system. Extract those; the rest
  does not need the distributed tax.

## Follow-ups to expect

- *Won't the monolith rot into spaghetti?* Only if boundaries stay conventional. The modular
  answer is CI-enforced imports and internal APIs.
- *What about independent scaling?* Measure the profile first, then extract the one module with
  its own profile.
- *When is a plain monolith enough?* Small team, unclear domain, product still finding its
  shape: do not spend on seams you are about to redraw.

## Red flags in an answer

- Microservices by imitation ("Netflix does it") with no named trigger.
- "We are small, so monolith" with zero internal boundaries.
- Treating the choice as one-time and irreversible.
- Splitting by technical layers ("a web service", "a database service") instead of business
  capabilities.

## Sources

- [MonolithFirst](https://martinfowler.com/bliki/MonolithFirst.html), Martin Fowler: the original argument that almost every successful microservice system started with a monolith, extracted along seams once they were known.
- [Don't start with a monolith](https://martinfowler.com/articles/dont-start-monolith.html), Sam Newman, published on martinfowler.com: the strongest published counterargument, and the reason this answer is a trade-off and not a default. Newman argues a well-designed modular system from day one avoids a costly extraction later. Read both, and decide with your team size and domain stability in hand.
- [Modular Monolith: A Primer](https://www.kamilgrzybek.com/blog/posts/modular-monolith-primer), Kamil Grzybek: what enforced in-process boundaries actually look like in code, not in diagrams.
