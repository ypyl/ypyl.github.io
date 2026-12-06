---
layout: default
title: "Q9 · Sagas in Long-Running Workflows"
permalink: /architecture-answers/09-sagas-long-running-workflows/
---

# Q9 · What's the role of sagas in long-running workflows?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "how do you sequence steps". The axis it turns on: **who compensates when
step four fails, and whether compensation is a real business action**. A saga is a sequence of
local transactions, each committing on its own, with no global rollback. When step four fails,
consistency is restored by running <span class="term" tabindex="0" data-def="The forward business action that undoes a completed step when a later one fails: release, refund, cancel. Not a rollback, and not a DELETE.">compensations</span> backward: the design, not the database,
owns the undo.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 352" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>Compensation runs backward</title>
  <desc>A saga moves forward through reserve, charge, ship, and notify. When notify fails, compensation runs backward through the completed steps: cancel the shipment, refund the charge, release the inventory hold.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="352" fill="#f5f4ed"/>
  <rect width="960" height="352" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  9</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">COMPENSATION RUNS BACKWARD</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <rect x="64" y="136" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Reserve</text>
  <text x="144" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">hold inventory</text>

  <rect x="288" y="136" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="368" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Charge</text>
  <text x="368" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">take payment</text>

  <rect x="512" y="136" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="592" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Ship</text>
  <text x="592" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">book carrier</text>

  <g opacity="0.65">
    <rect x="736" y="136" width="160" height="64" rx="6" fill="#faf9f5" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="816" y="166" text-anchor="middle" font-size="18" font-weight="600" fill="#6b6a64" text-decoration="line-through">Notify</text>
    <text x="816" y="186" text-anchor="middle" font-size="14" fill="#6b6a64">failed</text>
  </g>

  <path d="M 224 168 H 288" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 282 164 L 288 168 L 282 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 448 168 H 512" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 506 164 L 512 168 L 506 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 672 168 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 164 L 736 168 L 730 172" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

  <path d="M 816 200 V 240 H 144 V 206" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M 140 206 L 144 200 L 148 206" fill="none" stroke="#1B365D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="480" y="228" text-anchor="middle" font-size="14" fill="#1B365D">cancel booking, refund, release hold</text>

  <text x="480" y="304" text-anchor="middle" font-size="14" fill="#504e49">each step names its undo before it runs, and the undo is a business action</text>
  <text x="480" y="328" text-anchor="middle" font-size="14" fill="#6b6a64">a refund is real money moving; deleting a row is not compensation</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**The saga is the distributed answer to "no global transaction".** Each step commits locally.
When a later step fails, the earlier ones are undone by compensations, in reverse order.
There is no rollback; there is only a plan for going backward.

**Every step declares its compensation before it runs.** Reserve declares release, charge
declares refund, ship declares cancel. Some steps cannot be compensated at all (the email
sent, the goods delivered): place them last, or design a <span class="term" tabindex="0" data-def="The point after which the workflow can only move forward: the state is accepted and the saga finishes differently instead of undoing anything.">pivot action</span> (accept the state and
finish differently) instead of pretending an undo exists.

**Compensations are real business actions.** A refund moves money through a payment provider;
it is not a `DELETE`. If the business would not actually take the compensating action in
practice, the saga is fiction, and finding that out during an incident is the expensive way.

**Two coordination styles, both legitimate.** Orchestration: a coordinator owns the plan, the
step states, and the compensation sequence; the plan is visible and testable, the coordinator
must persist its state. Choreography: services react to each other's events; no central
point, and the plan is invisible in any single place. Pick orchestration when the workflow
has money in it, choreography when it is a few loosely coupled reactions.

**Choreography still needs three designed things.** A <span class="term" tabindex="0" data-def="An id that travels on every message of one workflow, so the pieces scattered across services can be put back together from the log. Also called a saga id.">correlation ID</span> on
every message. A failure event each participant subscribes to, which is what triggers its own
compensation. And a per-step deadline, so a step whose expected next event never arrives
compensates itself. Each service persists only its own step state. For one view of a whole
saga, add a read-only tracker fed by the same events; if one owner must decide when a saga is
dead, use an orchestrator.

**Compensations assume a repeat.** They run under at-least-once delivery, so they must be
idempotent, and the <span class="term" tabindex="0" data-def="The persisted record of where the workflow stands: which steps ran, which compensated. A crashed coordinator resumes from it instead of restarting.">saga state</span> must persist so a crashed coordinator resumes rather than
restarts. A compensation that fails is parked for a human, with the full saga state attached.

**Sagas expose intermediate states.** Between charge and ship, the order is "placed, not yet
shipped". Readers must tolerate that window: isolation is weaker than a transaction,
and the design must say so instead of hiding it.

## Ideas worth mentioning out loud

- "A saga is a plan with a named undo for every step. If a step has no undo, it goes last."
- The state machine is the design: written down, it is reviewable; implied, it is a set of
  incident postmortems waiting to be written.
- Ask the business the axis question directly: "when step four fails, who refunds, and is
  that refund something you actually do today?"

## Follow-ups to expect

- *What if a compensation fails?* Retry with cap, then park to a human with the saga state.
  This is the <span class="term" tabindex="0" data-def="Dead-letter queue: where a message goes once its retries are spent, so it waits for a person instead of disappearing. The saga's version is the parked workflow, and someone has to work it.">DLQ</span> of the workflow, and it must be staffed.
- *Why not a distributed transaction?* Locks held across a network, a coordinator that
  becomes a second failure domain, and a throughput ceiling, usually for no
  business-visible benefit.
- *How do you test it?* Fail each step deliberately, in every position, and assert the
  compensations ran in reverse order.

## Red flags in an answer

- Compensation described as "delete the row".
- An uncompensatable step sitting in the middle of the chain.
- No persisted saga state: failure handling is a hope, not a mechanism.
- Nobody asked the business whether the refund is a real action it will take.

## Sources

- [Sagas](https://dl.acm.org/doi/10.1145/38713.38742), Hector Garcia-Molina and Kenneth Salem, SIGMOD 1987: the original paper. A saga is a long transaction broken into steps, each with a declared compensation, and the paper's motivation, locks held for hours, is still the argument against distributed transactions today.
- [Pattern: Saga](https://microservices.io/patterns/data/saga.html), Chris Richardson, microservices.io: orchestration versus choreography, and the coordination failure handling that makes the pattern operational.
