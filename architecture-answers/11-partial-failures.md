---
layout: default
title: "Q11 · Partial Failures in Distributed Systems"
permalink: /architecture-answers/11-partial-failures/
---

# Q11 · How do you handle partial failures in distributed systems?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "add retries". The axis it turns on: **what the system does with an
answer it cannot get, and whether half an answer is usable**. A <span class="term" tabindex="0" data-def="One request answered by calling several services in parallel and combining the results.">fan-out</span> that queries five
services will sometimes get four answers. The architecture is judged by what it does with
the missing fifth: fail everything, serve four with the gap marked, or serve four and
pretend nothing is missing.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 408" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Fan-out with one missing answer</title>
  <desc>A handler fans out to profile, recommendations, and stock. Recommendations times out. The handler must decide whether a page without recommendations is still a page.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="408" fill="#f5f4ed"/>
  <rect width="960" height="408" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  11</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">HALF AN ANSWER, OR NO ANSWER</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="400" y="120" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="480" y="150" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Handler</text>
  <text x="480" y="170" text-anchor="middle" font-size="14" fill="#6b6a64">assembles the page</text>

  <rect x="64" y="280" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="136" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Profile</text>
  <text x="136" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">returns</text>

  <g opacity="0.65">
    <rect x="392" y="280" width="176" height="64" rx="6" fill="#faf9f5" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="480" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#6b6a64">Recommendations</text>
    <text x="480" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">timeout, no answer</text>
  </g>

  <rect x="736" y="280" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="808" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Stock</text>
  <text x="808" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">returns</text>

  <path d="M 416 184 V 216 H 136 V 272" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 132 272 L 136 280 L 140 272" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 480 184 V 272" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 476 272 L 480 280 L 484 272" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 544 184 V 232 H 808 V 272" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 804 272 L 808 280 L 812 272" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <text x="480" y="372" text-anchor="middle" font-size="14" fill="#504e49">is a page without recommendations still a page?</text>
  <text x="480" y="396" text-anchor="middle" font-size="14" fill="#6b6a64">decide per panel, in advance: serve partial and mark the gap, or fail all</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Three postures, chosen per feature.** <span class="term" tabindex="0" data-def="Refuse the whole response when any dependency is missing. Honest, and the availability of the page becomes the product of every dependency it calls.">Fail-all</span>: the page refuses to render; correct, and
the availability cost is real. Partial-and-marked: render without the missing panel, with
the gap labeled; honest and usually right. Partial-and-silent: render without it and say
nothing; this is the one that is always wrong, because it presents an incomplete answer as
a complete one.

**The decision is the product's, made in advance.** Which panels are optional? A product
page without recommendations is a page; a checkout without a stock answer is not a checkout.
Write the table before the incident, because deciding during the incident means deciding
under time pressure with no data.

**Give every fan-out call its own timeout.** One per dependency, and one <span class="term" tabindex="0" data-def="One total wait budget for the response, owned above the individual calls. Each dependency's timeout is set inside it, so a slow optional panel cannot spend the page's whole wait.">page-level deadline</span> above them: the page does not wait for its slowest optional panel. A missing answer
arrives as a value ("absent, budget spent") into the assembly, not as an exception that
kills it.

**Distinguish absent from slow.** A timeout is not an error, and an error is not a "no". The
handler should know which it received, because the marker shown to the user differs:
"unavailable" (we tried) versus "we did not ask" (degraded by policy).

**Retries live inside the dependency budget, not the page.** The page-level deadline owns
the total wait. A handler that retries its slowest call until the user gives up has turned
one partial failure into one full failure.

**Mark the partial answer in the response.** The API or page states which parts are missing,
so downstream consumers and users can distinguish degraded from complete. A silent partial
poisons trust and, worse, downstream logic that assumes the answer is whole.

## Ideas worth mentioning out loud

- The engineering half is timeouts and missing-value markers; the judgment half is the
  table of which panels are optional. Write the table before the incident, because deciding
  during it means deciding under time pressure with no data.
- Availability <span class="term" tabindex="0" data-def="Product, not average: five dependencies at 99.5% each give about 97.5% when any one failure fails all five. Every call added to the fan-out lowers the ceiling.">composes multiplicatively</span>: five dependencies at 99.5% give about 97.5% if
  any failure fails all. Fail-all is a choice to multiply fragility; make it per panel,
  not per system.
- The fan-out shape makes the decision cheap: an aggregation point exists, so it is the
  natural place to apply posture and marking.

## Follow-ups to expect

- *What about consistency of the partial answer?* Mark what is missing rather than guessing
  it; a labeled gap is honest, an interpolated value is a lie with good intentions.
- *When is fail-all correct?* Anything money- or safety-adjacent, and any feature whose
  absence makes the page legally or functionally wrong.
- *How do you test it?* <span class="term" tabindex="0" data-def="Break a dependency on purpose: kill it, delay it, return errors. Asserts the posture the design promised instead of the one the code happens to fall into.">Fault injection</span>: kill or delay each dependency in turn and assert
  the posture that was designed, not the one that happens.

## Red flags in an answer

- Silent partials: the missing panel simply vanishes.
- A blanket catch around the whole aggregation.
- Retries that ignore the page-level deadline.
- No recorded product decision on which features are optional.

## Sources

- [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/), Jeffrey Dean and Luiz Barroso, CACM 2013: a fan-out's latency is set by its slowest shard, and the hedged-request and degradation techniques that follow. The canonical statement that partial slowness, not average latency, is what users experience.
- [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/), Google SRE Book, chapter 22: load shedding and the fail-fast posture that keeps one dependency's failure from becoming the page's failure.
