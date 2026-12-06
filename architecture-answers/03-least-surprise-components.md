---
layout: default
title: "Q3 · The Principle of Least Surprises"
permalink: /architecture-answers/03-least-surprise-components/
---

# Q3 · How do you apply the Principle of Least Surprises when designing components?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not about being polite in your API. The axis it turns on: **whether a competent
reader can predict the call from its name and signature alone**. The test is cheap: hand a
teammate the call site and nothing else. Whatever their prediction misses is a surprise, no
matter what the documentation says.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>What the signature cannot tell you</title>
  <desc>A reader calls getUser by its name and predicts a User object. The call also writes the cache, writes an audit record, and fires a webhook: three effects invisible from the call site.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="400" fill="#f5f4ed"/>
  <rect width="960" height="400" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  3</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHAT THE SIGNATURE CANNOT TELL YOU</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <!-- Predicted path -->
  <rect x="64" y="140" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Reader</text>
  <text x="144" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">reads name, predicts</text>

  <rect x="320" y="140" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="400" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">getUser</text>
  <text x="400" y="190" text-anchor="middle" font-size="13" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" fill="#6b6a64">getUser(id) : User</text>

  <rect x="768" y="140" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="840" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">User</text>
  <text x="840" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">the predicted part</text>

  <path d="M 224 172 H 320" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 314 168 L 320 172 L 314 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 480 172 H 768" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 762 168 L 768 172 L 762 176" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Hidden effects: one stem down from the call, one bus, three drops -->
  <g opacity="0.65">
    <path d="M 400 204 V 240" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 344 240 H 648" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 344 240 V 282" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 340 282 L 344 288 L 348 282" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 496 240 V 282" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 492 282 L 496 288 L 500 282" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 648 240 V 282" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 644 282 L 648 288 L 652 282" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="64" y="240" font-size="14" fill="#6b6a64">hidden from the call site</text>

  <rect x="272" y="288" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="344" y="318" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Cache write</text>
  <text x="344" y="338" text-anchor="middle" font-size="14" fill="#6b6a64">a write on a read</text>

  <rect x="424" y="288" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="496" y="318" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Audit log</text>
  <text x="496" y="338" text-anchor="middle" font-size="14" fill="#6b6a64">second write</text>

  <rect x="576" y="288" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="648" y="318" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Webhook</text>
  <text x="648" y="338" text-anchor="middle" font-size="14" fill="#6b6a64">network call</text>

  <text x="488" y="384" text-anchor="middle" font-size="14" fill="#6b6a64">the surprise is exactly the work the signature cannot carry</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Name carries the verb.** Name a component by what it does, not what it is: `syncUserCache`,
not `UserManager`. A read-shaped name on a call that writes is a lie with good intentions.

**Signature carries the <span class="term" tabindex="0" data-def="What the caller may rely on without opening the file: argument order and meaning, the return type, the errors that can surface. Break it and every call site pays.">contract</span>.** Arguments in the order a reader would recite them, a return
type that states the outcome, and errors that are visible in the signature (typed exceptions,
a result type), not thrown from three layers below.

**No <span class="term" tabindex="0" data-def="Work the call performs that its name does not announce: the write, the message sent, the block for seconds. The caller predicts a return value and learns the rest in production.">hidden effects</span>.** If the call writes, sends, or blocks for seconds, the name must say so,
or the call must be split. The figure is the failure mode: one predicted return, three
invisible effects.

**<span class="term" tabindex="0" data-def="The value used when the caller passes nothing. Every silent call site inherits it, wrong or right, which makes it the most consequential line in the signature.">Defaults</span> are the most-read line of the API.** A surprising default is multiplied by every
call site that does not override it. Pick the default the 90% case would have written out
loud.

**Same verb, same semantics, everywhere.** If `get` throws "not found" in one component and
returns null in another, the reader is surprised once per component. Consistency across the
surface is cheaper than cleverness inside one call.

**Discipline matters most at <span class="term" tabindex="0" data-def="Where the caller cannot open the file and check: a published API, an SDK, another team's repo. Free to be sloppy in-process, expensive here.">boundaries</span>.** In-process, a teammate can always open the file and check.
At a published API they cannot, so least-surprise discipline matters most exactly where the
reader is blind.

## Ideas worth mentioning out loud

- "Design the <span class="term" tabindex="0" data-def="The line of code that invokes the component. The reader standing here has only the name and the signature, not the implementation.">call site</span> first. The component is correct when a reader who never opens its
  file still predicts its behavior."
- Every surprise is a deferred debugging session, billed to whoever inherits the code.
- The test is free: read your own call sites a week after writing them.

## Follow-ups to expect

- *Doesn't this make names long?* Yes, and autocompletion carries the length. Explicit beats
  cute.
- *What about performance hidden behind a simple name?* A cache that changes timing is
  acceptable; one that changes semantics is not.
- *How is this different from "be consistent"?* Consistency is one input. The rule is effects
  visible at the call site, and consistency is how you keep them predictable in bulk.

## Red flags in an answer

- Names describing implementation: `Manager`, `Helper`, `Util`, `DataProcessor`.
- Read-named calls that write, send, or block.
- Errors swallowed or silently converted.
- Same verb, different semantics across components.
- "It is all explained in the docs": the docs are the apology, not the design.

## Sources

- [API Design Guidelines](https://www.swift.org/documentation/api-design-guidelines/), Swift.org: the cleanest published formulation of the axis. Clarity at the point of use is the stated most important goal, and names are optimized for the call site, not the declaration site.
- [Principle of least astonishment](https://en.wikipedia.org/wiki/Principle_of_least_astonishment), Wikipedia: the concept's history back to Raymond and early Unix design lore.
- [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/), The Rust Project: surface-wide consistency rules, the same-verb-same-semantics discipline enforced across a whole ecosystem.
