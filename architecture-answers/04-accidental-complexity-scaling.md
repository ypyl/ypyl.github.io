---
layout: default
title: "Q4 · Avoiding Accidental Complexity When Scaling"
permalink: /architecture-answers/04-accidental-complexity-scaling/
---

# Q4 · How do you avoid accidental complexity when scaling a system?

Back to [24 Architecture Questions]({% post_url 2026-11-26-architecture-questions-index %}).

The question is not "write simple code". The axis it turns on: **which complexity is essential
to the requirement, and which was introduced by the last fix**. <span class="term" tabindex="0" data-def="Complexity the requirement itself creates: consistency rules, a scale target, an availability number. Brooks called it the essence. It cannot be deleted, only paid for.">Essential complexity</span> is the
problem's own: consistency, scale targets, availability. <span class="term" tabindex="0" data-def="Complexity nothing required: the flag, the second queue, the special case added during an incident. It can be deleted, which is exactly what makes it a fair target.">Accidental complexity</span> is what the
system accumulated while chasing incidents. Scaling rarely adds essential complexity after the
requirements settle; it mostly adds accidental complexity, one point fix at a time.

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 416" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>The accidental complexity ratchet</title>
  <desc>A symptom triggers a point fix, the fix adds a new mechanism, the new mechanism interacts with every previously accumulated mechanism, and those interactions produce the next symptom. The loop only turns one way.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="#E3E2DC"/>
    </pattern>
  </defs>
  <rect width="960" height="416" fill="#f5f4ed"/>
  <rect width="960" height="416" fill="url(#dots)" opacity="0.55"/>

  <text x="64" y="40" fill="#1B365D" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  4</text>
  <text x="184" y="40" fill="#504e49" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">THE ACCIDENTAL COMPLEXITY RATCHET</text>
  <line x1="64" y1="52" x2="912" y2="52" stroke="#1B365D" stroke-width="0.8"/>

  <!-- Loop nodes -->
  <rect x="64" y="120" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="150" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Symptom</text>
  <text x="144" y="170" text-anchor="middle" font-size="14" fill="#6b6a64">prod hurts</text>

  <rect x="736" y="120" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="816" y="150" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Point Fix</text>
  <text x="816" y="170" text-anchor="middle" font-size="14" fill="#6b6a64">fastest local change</text>

  <rect x="736" y="280" width="160" height="64" rx="6" fill="#EEF2F7" stroke="#1B365D" stroke-width="1.5"/>
  <text x="816" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">New Mechanism</text>
  <text x="816" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">flag, special case</text>

  <rect x="64" y="280" width="160" height="64" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
  <text x="144" y="310" text-anchor="middle" font-size="18" font-weight="600" fill="#141413">Old Mechanisms</text>
  <text x="144" y="330" text-anchor="middle" font-size="14" fill="#6b6a64">the fixes so far</text>

  <!-- Loop arrows -->
  <path d="M 224 152 H 736" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 730 148 L 736 152 L 730 156" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 816 184 V 280" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 812 274 L 816 280 L 820 274" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 144 280 V 184" fill="none" stroke="#504e49" stroke-width="1.5"/>
  <path d="M 140 190 L 144 184 L 148 190" fill="none" stroke="#504e49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="164" y="232" font-size="14" fill="#504e49">new symptom</text>

  <g opacity="0.65">
    <path d="M 736 312 H 224" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-dasharray="6 4"/>
    <path d="M 230 308 L 224 312 L 230 316" fill="none" stroke="#6b6a64" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="480" y="300" text-anchor="middle" font-size="14" fill="#6b6a64">interacts with every old one</text>

  <text x="488" y="396" text-anchor="middle" font-size="14" fill="#6b6a64">the ratchet: fix N must understand N-1 mechanisms before it, and nothing turns the loop back</text>
</svg>
</figure>
{:/nomarkdown}

## What the answer should contain

**Name the essential set first.** List what the requirements genuinely demand: the scale
target, the consistency level, the availability number. Every mechanism beyond that list is
accidental by definition. You cannot refuse accidental complexity you have not separated from
the essential kind.

**Fix the class, not the instance.** A <span class="term" tabindex="0" data-def="Repairs this occurrence and leaves the failure mode armed for the next one. The opposite of fixing the class.">point fix</span> patches one occurrence and leaves the class
armed for the next incident. The question for every hotfix review: does this remove the
failure mode, or only this sighting of it?

**Judge a fix by what it adds.** A fix that deletes code, a branch, or a failure mode is
paying rent. A fix that adds a special case, a flag, or a second code path is taking on a
<span class="term" tabindex="0" data-def="Code the system carries and must understand forever: a flag, a queue, a special case, a retry loop. Its cost is its interactions, not its lines.">mechanism</span> with interaction costs. The cost is not its fifty lines; it is that fix N must
understand N-1 mechanisms before it.

**Delete more than you add.** When a fix obsoletes an older mechanism, delete the older one
in the same quarter. A mechanism nobody is paid to remove never leaves on its own; that is
the <span class="term" tabindex="0" data-def="One-way accumulation: every incident adds a mechanism, and none is removed unless the removal is scheduled like work.">ratchet</span> in one sentence.

**Prefer boring, standard mechanisms.** Cache, queue, read replica, known library. Their
interaction behavior is documented and predictable. Bespoke mechanisms carry undocumented
interactions, which is exactly what the loop feeds on.

**Measure accidental complexity directly.** Feature flags older than a quarter with no
owner, branches in hot paths, config knobs nobody can explain. If it is not measured, the
ratchet is invisible until the onboarding doc gives up.

## Ideas worth mentioning out loud

- "Requirements add essential complexity one at a time; fixes add mechanisms one at a time.
  The gap between the two lists is your accidental complexity."
- The ratchet turns one way unless someone is scheduled to turn it back: book deletion like
  a feature, not like an intention.
- Essential vs accidental is a claim about your requirements, not a property of the code.
  The same queue can be either, depending on whether the requirement asked for it.

## Follow-ups to expect

- *Isn't a point fix sometimes the only option under incident pressure?* Yes. The discipline
  is expiry: the fix carries a review date, and the review asks which class it belongs to.
- *How do you spot it in code review?* A change whose only job is to make another change work
  is accidental; the smell is a fix with a fix.
- *Doesn't real scale demand real mechanisms?* It demands some: sharding, replication,
  <span class="term" tabindex="0" data-def="Telling the producer to slow down or be refused, instead of buffering what it sends. The only mechanism that caps a producer's rate rather than absorbing it.">backpressure</span>. Accidental is the third queue standing next to the two the requirements
  actually asked for.

## Red flags in an answer

- The same spot patched repeatedly ("we fixed this in March too").
- Flags older than a quarter with no owner.
- Mechanisms whose only documentation is the postmortem that introduced them.
- "We will clean it up later", with no later on the calendar.

## Sources

- [No Silver Bullet](https://en.wikipedia.org/wiki/No_Silver_Bullet), Fred Brooks, 1986: the origin of the essential versus accidental distinction this answer turns on. Brooks' accidental complexity was about tooling; ours also arrives as shipped point fixes, which is the ratchet the figure draws.
- [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php), John Ousterhout: complexity arrives incrementally, one change at a time, and working code not being enough is the book's core argument for the deletion discipline.
- [Simple Made Easy](https://www.infoq.com/presentations/Simple-Made-Easy/), Rich Hickey: the complect argument. A new mechanism interacts with every previous one because it weaves them together, which is why the ratchet turns only one way.
