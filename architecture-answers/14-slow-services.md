---
layout: default
title: "Q14 · Detecting and Isolating Slow Services"
permalink: /architecture-answers/14-slow-services/
---

# Q14 · What's your approach to detecting and isolating slow services?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "add <span class="term" tabindex="0" data-def="Application performance monitoring: the dashboard and tracing tooling you buy. It tells you what the numbers were; it does not set a timeout or isolate a pool.">APM</span>". The axis it turns on: **whether slowness is measured at the
caller or the callee, and who absorbs it**. A service can look healthy in its own metrics
while every one of its callers bleeds capacity waiting for it. Until something isolates the
wait, the caller pays for it, in blocked workers and fired timeouts.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 312" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Who absorbs the slowness</title>
  <desc>With a direct call, a slow service drains the caller's blocked workers and fires its timeouts. With a buffer in between, the queue absorbs the slowness and its depth and age become the alarm.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="312" fill="#f5f4ed"/>
  <rect width="960" height="312" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  14</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">WHO ABSORBS THE SLOWNESS</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <text x="256" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Direct</text>
  <rect x="64" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="136" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Caller</text>
  <text x="136" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">capacity drains</text>
  <rect x="304" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="376" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Slow Service</text>
  <text x="376" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">p99 drifting up</text>
  <path d="M 208 168 H 304" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 298 164 L 304 168 L 298 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="256" y="256" text-anchor="middle" font-size="14" fill="#504e49">measured at the caller: blocked workers, timeouts firing</text>
  <text x="256" y="280" text-anchor="middle" font-size="14" fill="#6b6a64">your capacity absorbs the slowness</text>

  <text x="700" y="88" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Buffered</text>
  <rect x="520" y="136" width="144" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="592" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Caller</text>
  <text x="592" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">unaffected</text>
  <rect x="736" y="136" width="144" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="808" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Queue</text>
  <text x="808" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">backlog grows</text>
  <path d="M 664 168 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 164 L 736 168 L 730 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="700" y="256" text-anchor="middle" font-size="14" fill="#504e49">measured at the queue: depth and oldest-message age</text>
  <text x="700" y="280" text-anchor="middle" font-size="14" fill="#6b6a64">a bounded buffer absorbs it, with an alarm</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Measure at the caller, because that is where slowness becomes someone's problem.** The
metric that matters is time spent per dependency at the call site: per-hop durations in
<span class="term" tabindex="0" data-def="One trace id carried across every hop, so a request's total wait is split per service and the slow one is named instead of argued about.">distributed tracing</span>, and blocked worker or connection counts. A callee reporting a healthy
p99 of 200 ms can still be slow to a caller that only allows it 50 ms.

**The <span class="term" tabindex="0" data-def="The 99th percentile latency: 99 percent of requests finish faster than this. Averages hide the slow tail; p99 is the tail.">p99</span> only means something against the timeout for that call.** 300 ms is
healthy inside a 1 s wait allowance on a background job and fatal inside 100 ms on the
checkout path. Alert per dependency when the wait starts eating the timeout, and treat the
timeouts firing as the confirmed case.

**Detect with a trace, not with opinions.** End-to-end traces with per-hop durations find
the slow service in one look; per-service dashboards invite a debate about whose average
looks worse. The argument usually ends when someone shows the trace.

**Isolate the wait.** A separate pool per dependency (<span class="term" tabindex="0" data-def="One pool per dependency, so a saturated one starves only itself. Named for ship compartments: the breach stays inside the section that took it.">bulkhead</span>:
slow drains only its pool), <span class="term" tabindex="0" data-def="Stops calling a dependency once its failures or slow responses pass a ratio, then lets a probe through after a cooling period. Trips on latency, not only on errors.">circuit breakers</span> that trip on slow-response ratio, not just
errors, and <span class="term" tabindex="0" data-def="Refusing or dropping work as capacity runs out, so the system stays fast for what it accepts instead of slow for everything. A bounded queue and an early 503 are both load shedding.">load shedding</span> at the edge when the fleet is saturated. Retrying a slow
dependency is adding load to the thing you are waiting on: never.

**Absorb by buffering, where the interaction allows it.** Convert the sync call to async
and the queue absorbs the slowness: the caller is free, and the backlog's depth and
age become the alarm. This converts a latency crisis into a visible, measurable backlog,
which is exactly the property you want during an incident.

**Degrade around the slow panel.** Serve the page without the slow optional
dependency, marked, rather than letting it set the page's latency for everyone.

## Ideas worth mentioning out loud

- A dependency drifting from 40 ms to 200 ms is invisible on its own dashboard and an
  outage on the caller's.
- One slow service in a shared pool is a denial-of-service attack on every other
  dependency sharing that pool. Bulkheads are the antidote.
- The three responses in order: stop waiting (timeout), stop calling (breaker), stop
  blocking (queue).

## Follow-ups to expect

- *How slow is slow?* There is no absolute number. The alert sits at the caller's timeout
  for that dependency: latency that starts eating the timeout is the signal.
- *Slow versus down?* Different failure modes, same isolation kit: the breaker handles
  both, what the user is shown differs, and retry is wrong for one of them and catastrophic
  for the other.
- *What if the slow service is a database?* Same discipline, plus moving the lag-tolerant
  reads off the primary before considering bigger hardware.

## Red flags in an answer

- Only per-service CPU and latency dashboards, no per-dependency view at the call site.
- Retries against a slow dependency.
- One shared connection pool for every dependency.
- Slowness discovered by users before monitors.

## Sources

- [How it Works](https://github.com/netflix/hystrix/wiki/how-it-works), Netflix Hystrix wiki: latency isolation per dependency through separate thread pools, the bulkhead argument from the system that popularized it. The wiki is in maintenance mode, which is itself a data point: the kit outlived the specific library.
- [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/), Dean and Barroso, CACM 2013: one slow shard sets the latency of the whole fan-out, and the caller absorbs what nobody isolates. The hedging discussion is also the counterpoint to retries: you work around slowness, you never retry into it.
- [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/), Google SRE Book, chapter 22: the capacity absorption half of the axis.
