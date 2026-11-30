---
layout: default
title: "Q6 · Idempotent Operations for Systems with Retries"
permalink: /architecture-answers/06-idempotent-operations-retries/
---

# Q6 · How do you design idempotent operations for systems with retries?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "make retries safe". The axis it turns on: **where the duplicate is
detected, and how long a replay stays a duplicate**. Retries make duplicates a certainty, not
a risk: the broker redelivers, the proxy re-issues, the user clicks twice. An operation is
idempotent when applying it twice leaves the same state as applying it once, and that property
has to be designed, not hoped for.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Where the duplicate dies</title>
  <desc>A client retries with the same idempotency key. The API consults a deduplication store that sits before the payment side effect: a first visit executes once and stores the response, a replay inside the TTL returns the stored response without executing again.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="360" fill="#f5f4ed"/>
  <rect width="960" height="360" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  6</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHERE THE DUPLICATE DIES</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="656" y="124" text-anchor="middle" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">DETECTION POINT</text>

  <rect x="64" y="140" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Client</text>
  <text x="144" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">retry after timeout</text>

  <rect x="320" y="140" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="392" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">API</text>
  <text x="392" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">reads the key</text>

  <rect x="576" y="140" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="656" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Dedup Store</text>
  <text x="656" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">key → result, TTL</text>

  <rect x="784" y="140" width="128" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="848" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Payment</text>
  <text x="848" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">charged once</text>

  <path d="M 224 172 H 320" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 314 168 L 320 172 L 314 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 464 172 H 576" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 570 168 L 576 172 L 570 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 736 172 H 784" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 778 168 L 784 172 L 778 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Replay loop -->
  <g opacity="0.65">
    <path d="M 144 204 V 248 H 392 V 204" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 388 210 L 392 204 L 396 210" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="268" y="240" text-anchor="middle" font-size="14" fill="#6b6a64">replay, same idempotency key</text>

  <text x="488" y="308" text-anchor="middle" font-size="14" fill="#504e49">first visit: execute once, store the response under the key</text>
  <text x="488" y="332" text-anchor="middle" font-size="14" fill="#504e49">replay inside the TTL: stored response, no second execution</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Idempotence is a property of the <span class="term" tabindex="0" data-def="The change the call leaves behind: the row written, the charge made. Idempotent means two identical calls leave the same change as one.">effect</span>, not the request.** "We send it only once" is a
client promise the server cannot verify. The server must assume every request is a potential
<span class="term" tabindex="0" data-def="The same request arriving again: a retry, a broker redelivery, a double-click. Indistinguishable from a first attempt unless something marks it.">replay</span>, because the broker, the proxy, and the user all retry without telling it.

**Client supplies the key; the server owns the store.** The client generates one key per
operation (not per session) and sends it on every attempt. The server keeps key → outcome,
with a <span class="term" tabindex="0" data-def="Time to live: how long the store remembers the entry. After it expires, a replay counts as a new operation.">TTL</span>, and the duplicate check happens at the detection point: before the side effect,
atomically with it. The cheapest correct implementation is a unique-constraint insert: the
first insert wins and executes, the loser reads the stored outcome. No lock dance.

**Store the outcome, not just a seen-flag.** A replay must receive the same response as the
original attempt, including the original failure. Returning "success" to a replay whose
stored outcome was an error is worse than the duplicate: now the caller believes a charge
happened that never did.

**Know the two kinds of idempotence.** Natural: state-setting operations, where the last
write wins and order does not matter (PUT the full balance, delete by stable ID). Enforced:
key-based, for effect-appending operations (create, charge, transfer). "Add $10" can never be
made naturally idempotent; "set balance to $110 under key K" can.

**The TTL answers "how long a replay stays a duplicate".** It must cover the full retry
window: your retry policy with backoff, broker redelivery, and the delayed replays that
networks produce under stress. Generous by default: 24 hours or more for payment-shaped
operations. After expiry, a replay is a new operation and is executed again.

## Ideas worth mentioning out loud

- "A retry is a duplicate only if something remembers the first attempt. The design names
  the memory, its owner, and its lifetime: the key store, the server, the TTL."
- The dedup store is a dependency on the critical path. Give it a timeout, a retry cap, and
  its own connection pool like any other: if it is down, <span class="term" tabindex="0" data-def="Refuse the operation instead of proceeding without the check. The safe default when the guard itself is unreachable: no charge is better than a double charge.">fail closed</span> rather than execute
  unprotected.
- Idempotence does not give ordering. Retries can arrive out of order; if order matters, that
  is a separate contract to state and enforce per key.

## Follow-ups to expect

- *Isn't this exactly-once?* No: delivery stays <span class="term" tabindex="0" data-def="A delivery guarantee: every message arrives, and some may arrive more than once. Duplicates are certain; losses are not.">at-least-once</span>; the effect becomes
  effectively-once. Exactly-once delivery is a claim nobody can keep.
- *What if the client cannot send a key?* Fall back to a canonical hash of the request, with
  a short dedup window. Weaker: it collides on two genuinely identical actions taken close
  together.
- *What about concurrent retries racing?* The unique constraint is the arbiter: one wins, the
  rest read the outcome.

## Red flags in an answer

- "Our client does not retry, so we do not need this." The broker does, the proxy does, the
  user does.
- Deduplication after the effect ("we check whether we already charged").
- A TTL shorter than the retry window.
- A replay answered with success when the stored outcome was failure.
- Dedup trusted to the client alone.

## Sources

- [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), Stripe API Reference: the production design this answer describes, including the 24-hour result retention that answers how long a replay stays a duplicate for payment-shaped operations.
- [The Idempotency-Key HTTP Header Field](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/), IETF HTTP API Working Group draft: the same design being standardized, with the stored-response and error-replay semantics spelled out.
