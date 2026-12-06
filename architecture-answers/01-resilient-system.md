---
layout: default
title: "Q1 · Resilient Systems and External Dependency Failures"
permalink: /architecture-answers/01-resilient-system/
---

# Q1 · How do you design a resilient system that survives external dependency failures?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "list resilience patterns". The axis it turns on, from the index: **which
layer owns each <span class="term" tabindex="0" data-def="What the call consumes from your system while it waits: time, attempts, capacity. Each is finite, so some layer has to cap it, or the caller pays without bound.">budget</span>, and what <span class="term" tabindex="0" data-def="The hard limit one layer enforces: the timeout value, the retry count, the pool size. A budget without a cap is not a budget; it is a leak.">caps</span> it**. Every call to an external dependency spends three
budgets from your system:

- **Time**: how long the caller waits before it stops waiting. The timeout, and who set it.
- **Attempts**: how many times the call is tried, and who decides to try again.
- **Capacity**: threads, connections, memory that the call holds while it waits.

A good answer names an owner and a cap for each. A bad answer lists patterns with no budget
attached to any of them.

Each mechanism guards exactly one budget, and the fallback is a branch, not an afterthought:

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 408" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Who owns each budget</title>
  <desc>A request passes through a bulkhead pool, a caller-set timeout with capped retries, and a circuit breaker before reaching the external dependency. When the breaker is open the call is not made and a fallback is served instead.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="408" fill="#f5f4ed"/>
  <rect width="960" height="408" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  1</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHO OWNS EACH BUDGET</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <!-- Budget tags above the owner nodes -->
  <text x="280" y="124" text-anchor="middle" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">CAPACITY</text>
  <text x="464" y="124" text-anchor="middle" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">TIME · ATTEMPTS</text>
  <text x="656" y="124" text-anchor="middle" font-size="12" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2" fill="#1B365D">ATTEMPTS · GLOBAL</text>

  <!-- Main path -->
  <rect x="64" y="140" width="112" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="120" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Request</text>
  <text x="120" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">caller's work</text>

  <rect x="208" y="140" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="280" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Bulkhead</text>
  <text x="280" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">isolated pool</text>

  <rect x="384" y="140" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="464" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Timeout + Retry</text>
  <text x="464" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">caller-set, capped</text>

  <rect x="576" y="140" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="656" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Circuit Breaker</text>
  <text x="656" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">fail fast while open</text>

  <rect x="768" y="140" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="840" y="170" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Dependency</text>
  <text x="840" y="190" text-anchor="middle" font-size="14" fill="#6b6a64">external, may hang</text>

  <!-- Main path arrows -->
  <path d="M 176 172 H 208" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 202 168 L 208 172 L 202 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 352 172 H 384" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 378 168 L 384 172 L 378 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 544 172 H 576" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 570 168 L 576 172 L 570 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 736 172 H 768" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 762 168 L 768 172 L 762 176" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Fallback branch: breaker open -->
  <path d="M 656 204 V 282" fill="none" stroke="#1B365D" stroke-width="1.5"/>
  <path d="M 652 282 L 656 288 L 660 282" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="672" y="248" font-size="14" fill="#1B365D">breaker open, no call</text>

  <rect x="576" y="288" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="656" y="318" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Fallback</text>
  <text x="656" y="338" text-anchor="middle" font-size="14" fill="#6b6a64">decided in advance</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Timeouts, set by the caller.** Never rely on the dependency's own timeout. The caller's
timeout must be shorter than the deadline the caller can afford, and it should propagate
downward: if a request has 300 ms left, an internal call gets less than that, not a fresh 30 s.

**Retries, capped and jittered.** Two or three attempts, exponential backoff with <span class="term" tabindex="0" data-def="A random spread added to the delay before each retry, so a thousand clients that failed together do not retry together. Without it, backoff synchronises into a second wave.">jitter</span>.
Retry only errors that are plausibly transient: connection failures, 429, 503. Retry only
operations that are safe to repeat, or make them safe with an <span class="term" tabindex="0" data-def="A caller-supplied id the server stores with the result, so a second attempt with the same id returns the first result instead of performing the work again.">idempotency key</span>. Uncapped or
synchronous retries are how a struggling dependency turns into a dead one: your retries are
its load.

**<span class="term" tabindex="0" data-def="Stop calling once the failure rate crosses a threshold, fail fast, then probe. Three states, closed, open and half-open, and the probe is what closes it again.">Circuit breaker</span>.** When the failure rate crosses a threshold, stop calling, fail fast, and
probe occasionally until it recovers. It is the global version of the attempt budget: instead
of every request spending its own retries against a dead dependency, one mechanism spends them
for everyone.

**Bulkhead.** A separate connection or thread pool per dependency, so a slow dependency
exhausts only its own pool. This is the capacity budget: one bad dependency should never be
able to consume every worker in the process.

**Fallback, decided in advance.** What do you serve when the dependency is down: stale cache,
a default value, a reduced feature set, or an honest error? The answer should name which one,
per dependency, and note that this is a product decision, not an infrastructure one.

**Shed load early.** When everything is slow, reject work at the edge (503, bounded queue)
rather than letting it pile up inside. A system that queues unboundedly is a system that
dies slowly instead of failing fast.

## Ideas worth mentioning out loud

- "Each dependency failure may cost us one timeout and one retry budget. It may never cost
  us our capacity." That is the whole answer in one sentence.
- Timeouts and retries are per-request decisions; circuit breakers and bulkheads are
  per-system decisions. A resilient design has both, and knows which is which.
- Graceful degradation has a menu, not a single dish: partial results, cached answers,
  feature flags that turn off the dependent feature, or a clear "try later" to the user.
  Choose per dependency before the outage, not during it.

## Follow-ups to expect

- *How do you pick the timeout value?* Measure the dependency's <span class="term" tabindex="0" data-def="The 99th percentile latency: 99 percent of calls finish faster than this. The number a timeout has to survive, because the average hides the tail that hurts.">p99</span>, budget from the caller's
  own deadline downward, never upward from the dependency's promise.
- *What if every client retries at once?* Jitter, caps, and the circuit breaker; this is the
  retry-storm question in disguise.
- *How is this different from just queuing the work?* Sync failures block the caller; async
  failures isolate it, at the cost of staleness and a queue to operate. It is a trade-off
  answer, not a default.

## Red flags in an answer

- "We wrap calls in try/catch." Catching is hiding, not resilience.
- Relying on default timeouts, or having none.
- Infinite retries, or retries without backoff.
- One shared pool for every dependency.
- A fallback story that starts with "we would figure out".

## Sources

- [Timeouts, retries, and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter), AWS Builders' Library: the budget argument in production form. Each layer sets its own timeout, attempts are capped, and jitter exists because synchronized retries are the dependency's load.
- [Avoiding fallback in distributed systems](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems), AWS Builders' Library: the counterweight to the fallback bullet. Fallbacks designed and tested in advance are resilience; improvised ones are a second failure mode. Decide before the outage, or do not claim one.
- [CircuitBreaker](https://martinfowler.com/bliki/CircuitBreaker.html), Martin Fowler: the pattern reference for the attempt budget owned globally.
