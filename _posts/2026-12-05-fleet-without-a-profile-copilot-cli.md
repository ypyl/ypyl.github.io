---
layout: post
title: "Fleet Without a Profile: Seven Agents Ship With Copilot CLI"
date: 2026-12-05
categories: ai
tags: [github, copilot, ai-agents, cli, orchestration, context-management]
---

The GitHub Copilot CLI docs name seven built-in agents you never configured: `explore`, `task`, `general-purpose`, `code-review`, `research`, `rubber-duck`, `security-review`.{% include ref.html n="2" url="https://docs.github.com/en/copilot/concepts/customizations/custom-agents#built-in-agents" text="includes built-in agents that the main agent can use for common work" source="GitHub Docs, Built-in agents" %} On an ordinary prompt the main agent decides by itself whether to hand part of the work to one of them. `/fleet` turns that occasional delegation into a parallel fan-out, and it is a command you type rather than a mode you enable: the CLI's help text puts it plainly, "No setting turns it on."

That is both the setup cost and the failure mode. There is nothing to switch on, so you write no config file and an ordinary prompt can hand work to a <span class="term" tabindex="0" data-def="An agent that runs one delegated task in a separate context window and reports the result back. The main session sees the answer, not the path to it.">subagent</span> without asking. The brake exists, but it is one per agent, inside `/subagents`, so a fresh session starts with all of them enabled, and a review subagent starts without your `AGENTS.md`. The rest of this post is which of the seven to name, how to watch one work, how fleet changes the picture, and where the defaults work against you.

The facts below come from three places: the GitHub docs of 2026-12-05{% include ref.html n="1" url="https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#built-in-agents" source="GitHub Docs, CLI reference" %}, the help text of Copilot CLI 1.0.121, and the agent definitions that binary ships in `definitions/*.agent.yaml`. Where the docs and those files disagree, the file wins, and every entry below names the file so you can check it.

## The seven agents, one at a time

The table is the summary. Each row answers three questions: what the agent is for, what comes back, and whether it can touch your files. The entries after it add the model, the file that defines the agent, and the one trap per agent.

| Agent | What it does, what you get | Tools | Definition |
|---|---|---|---|
| `explore` | Answers a codebase question; under 300 words | Search, read, shell, LSP. No edit tool | `explore.agent.yaml` |
| `task` | Runs commands; one line on pass, full log on fail | Runs your commands | None. It is the dispatch tool |
| `general-purpose` | Takes a multi-step task; returns the result | All | None. Defined in the binary |
| `code-review` | Reviews a diff; returns findings | All, edits forbidden by prompt | `code-review.agent.yaml` |
| `security-review` | Reviews a change for security; returns high-confidence findings | All, edits forbidden by prompt | `security-review.agent.yaml` |
| `research` | Investigates a question; returns a cited report | All | `research.agent.yaml` |
| `rubber-duck` | Critiques a plan or design; returns bucketed findings | All, edits forbidden by prompt | `rubber-duck.agent.yaml` |

{::nomarkdown}
<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 964 540" role="img" style="width:100%;height:auto" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
  <title>The seven built-in agents grouped by what they return</title>
  <desc>The main agent delegates to one of seven built-in agents. Four of them return an answer, a verdict, a command result, or an edit: explore and research answer, code-review, security-review and rubber-duck give a verdict, task runs a command, and general-purpose does the work.</desc>
  <defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="var(--fig-dot)"/>
    </pattern>
  </defs>
  <rect width="964" height="540" fill="var(--fig-canvas)"/>
  <rect width="964" height="540" fill="url(#dots)" opacity="0.55"/>

  <text x="80" y="40" fill="var(--fig-focal-stroke)" font-size="14" font-weight="600" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">FIGURE  1</text>
  <text x="196" y="40" fill="var(--fig-muted)" font-size="14" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="3">SEVEN AGENTS, FOUR KINDS OF RESULT</text>
  <line x1="80" y1="52" x2="884" y2="52" stroke="var(--fig-focal-stroke)" stroke-width="0.8"/>

  <rect x="400" y="88" width="160" height="64" rx="6" fill="var(--fig-focal-fill)" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>
  <text x="480" y="116" text-anchor="middle" font-size="18" font-weight="600" fill="var(--fig-text)">Main agent</text>
  <text x="480" y="138" text-anchor="middle" font-size="14" fill="var(--fig-muted)">picks one</text>

  <text x="160" y="184" text-anchor="middle" font-size="12" fill="var(--fig-muted)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2">ANSWERS</text>
  <text x="380" y="184" text-anchor="middle" font-size="12" fill="var(--fig-muted)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2">VERDICTS</text>
  <text x="600" y="184" text-anchor="middle" font-size="12" fill="var(--fig-muted)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2">RUNS</text>
  <text x="820" y="184" text-anchor="middle" font-size="12" fill="var(--fig-muted)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace" letter-spacing="2">EDITS</text>

  <rect x="80" y="240" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="160" y="268" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">explore</text>
  <text x="160" y="290" text-anchor="middle" font-size="14" fill="var(--fig-muted)">short answer</text>

  <rect x="80" y="320" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="160" y="348" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">research</text>
  <text x="160" y="370" text-anchor="middle" font-size="14" fill="var(--fig-muted)">cited report</text>

  <rect x="300" y="240" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="380" y="268" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">code-review</text>
  <text x="380" y="290" text-anchor="middle" font-size="14" fill="var(--fig-muted)">findings</text>

  <rect x="300" y="320" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="380" y="348" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">security-review</text>
  <text x="380" y="370" text-anchor="middle" font-size="14" fill="var(--fig-muted)">80%+ confidence</text>

  <rect x="300" y="400" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="380" y="428" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">rubber-duck</text>
  <text x="380" y="450" text-anchor="middle" font-size="14" fill="var(--fig-muted)">other model family</text>

  <rect x="520" y="240" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="600" y="268" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">task</text>
  <text x="600" y="290" text-anchor="middle" font-size="14" fill="var(--fig-muted)">one line, or the log</text>

  <rect x="740" y="240" width="160" height="64" rx="6" fill="var(--fig-node)" stroke="var(--fig-stroke)" stroke-width="1.5"/>
  <text x="820" y="268" text-anchor="middle" font-size="16" font-weight="600" fill="var(--fig-text)" font-family="'JetBrains Mono','SF Mono','Fira Code',Consolas,Monaco,monospace">general-purpose</text>
  <text x="820" y="290" text-anchor="middle" font-size="14" fill="var(--fig-muted)">the change itself</text>

  <path d="M 480 152 V 196" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>
  <path d="M 160 196 H 820" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>

  <path d="M 160 196 V 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>
  <path d="M 156 234 L 160 240 L 164 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 380 196 V 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>
  <path d="M 376 234 L 380 240 L 384 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 600 196 V 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>
  <path d="M 596 234 L 600 240 L 604 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 820 196 V 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5"/>
  <path d="M 816 234 L 820 240 L 824 234" fill="none" stroke="var(--fig-focal-stroke)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</figure>
{:/nomarkdown}

Four kinds of result, one selector. Choosing an agent is choosing what you want to keep: a sentence, a verdict, a command outcome, or the change itself.

### `explore`

The one the docs call safe to run in parallel: short answers, and no edit tool in reach. Its declared models are `gpt-6-luna`, falling back to `claude-haiku-5.5`, so a codebase question runs on a fast model rather than on whatever your session uses. The docs table still lists `gpt-5.6-luna` for it{% include ref.html n="1" url="https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#built-in-agents" text="gpt-5.6-luna" source="GitHub Docs, CLI reference" %}, one generation behind the shipped file.

### `task`

Compression is the whole job. A passing test run stops dumping output the model will never read into your context, and a failing one hands back everything.

It is also the one you cannot configure. `/subagents` builds its rows from the agents the runtime reports, and `task` is the tool the main agent calls to dispatch subagents, not a row in that list. Turn on the execution-agent flag and a row named `execution-subagent` appears instead, marked as not model-configurable.

### `general-purpose`

The only built-in the docs record as receiving your `copilot-instructions.md`, `AGENTS.md` and `CLAUDE.md`. That single difference decides which agent you want for anything that has to follow the team's rules.

### `code-review`

Reads a diff for bugs, logic errors and security problems, and reports only what it rates high-confidence, ignoring style and trivial findings. `tools: ["*"]` gives it every tool, so its read-only behaviour is a line in the prompt rather than a permission: "Do NOT use `edit` or `create` to change files". `/review` invokes it.

### `security-review`

The stricter reviewer: 11 categories, only findings above 80% confidence of exploitability, each with a severity and a confidence score. Full tool access, and the same prompt-level prohibition on editing. `/security-review` invokes it.

### `research`

Answers a question with a cited report instead of a chat response. The report is written to `~/.copilot/session-state/<session-id>/research/`, so it outlives the conversation, and `Ctrl+Y` reopens the latest one when no plan is open.{% include ref.html n="4" url="https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/research-with-copilot-cli" text="Research reports belong to a session" source="GitHub Docs, Research with Copilot CLI" %} Its prompt says nothing about editing, because the output is a document rather than a change. It runs on its own declared models, `claude-sonnet-5.5` then `gpt-6.1-terra`, regardless of your session model. `/research` invokes it.

### `rubber-duck`

A critic, deliberately running on a different model family from your session, on the theory that a critic from the same family shares the same blind spots. Findings come back bucketed into blocking, non-blocking and suggestions, and it ignores style, naming and formatting. Read-only by instruction: "Do not make direct code changes". `/rubber-duck` invokes it, or turn on proactive invocation in `/subagents` and let the main agent consult it.

### Where the files live

Six of the seven are YAML files named after the agent, so `explore` is `explore.agent.yaml`; `general-purpose` is defined in the binary instead. They ship in the CLI cache, in a folder named after the version:

```text
macOS     ~/Library/Caches/copilot/pkg/*/<version>/definitions/
Linux     ${XDG_CACHE_HOME:-~/.cache}/copilot/pkg/*/<version>/definitions/
Windows   %LOCALAPPDATA%\copilot\pkg\*\<version>\definitions\
```

## Working with the agents

You do not need `/fleet` to use an agent. On any prompt the main agent decides whether to hand work out, and when you know which one you want, name it:

```text
Use the explore agent to trace how the request pipeline touches these 40 files.
Report only the entry points and the two places where middleware order matters.
```

The observation window is `/tasks`. It lists subagents, background shells and workflow runs, and the keys matter more than the list:

| Key | Does |
|---|---|
| `Enter` | Teleport into that subagent's own session view |
| `a` | Show or hide nested subagent levels |
| `f` | Show finished subagents, not just active ones |
| `x` | Kill the selected task |

Steering a subagent means teleporting in through `/tasks`. A plain prompt in the main box goes to the main agent, not into the running subagent.

For a change too large to start cold, plan mode is the cheaper step. <span class="term" tabindex="0" data-def="A session mode that blocks edits to your project at the tool layer. The agent can still explore, and it writes its plan to its own workspace.">Plan mode</span> blocks edits to your project before the model can make them, and a helper session spawned during planning inherits the same restriction. The docs call it a safety net rather than a guarantee: a shell command whose effect cannot be determined in advance is let through.

## Fleet: one prompt, several agents

`/fleet` is a separate switch, and it is optional. Send it with a prompt and the main agent becomes the <span class="term" tabindex="0" data-def="The main agent in its coordinator role: it splits the goal into todos, decides what runs in parallel, sequences the rest, and merges what comes back.">orchestrator</span>: it breaks the work into todos, runs the independent ones as subagents in parallel, sequences the dependent ones, and folds each result back into the same conversation. Every subagent carries its own context, so the main thread keeps only what came back.

The usual sequence is plan first, then fleet:

```text
Shift+Tab                 # plan mode: project edits blocked
Add OAuth2 login with Google and GitHub providers
...
Exit to Interactive execution mode without running the plan
/fleet implement the plan
```

`/fleet` with no prompt walks whatever todos the session already has open, which is the common case after a plan. The two features are independent: delegation works without fleet, and `/fleet <prompt>` works without a plan.

## The only dial is a picker

`/subagents` is the entire settings surface for this. It sets a model for the subagents it lists, turns each one on or off, and enables proactive invocation for `rubber-duck`, which is otherwise consulted only when you ask.

The on/off control writes a name into `subagents.disabledSubagents`, so it is per agent. There is no single switch that turns delegation off, and turning off the reviewer does not turn off the worker. The one global brake is the `COPILOT_SUBAGENT_MAX_CONCURRENT` environment variable, which caps how many subagents run at once.

The proactive-invocation toggle is the interesting part. Turning it on writes this to `~/.copilot/settings.json`:

```json
{
  "subagents": {
    "agents": {
      "rubber-duck": {
        "autoInvoke": true
      }
    }
  }
}
```

With it on, the agent consults the critic after planning a non-trivial change, mid-implementation, and after writing tests, and skips it for small edits. The docs are explicit that this costs an extra reasoning pass on a second model. For a migration or a multi-file refactor that is a trade worth making once; for typo fixes it is noise.

## Three ways it works against you

**The subagents do not know your conventions.** The docs record that `general-purpose` receives `copilot-instructions.md`, `AGENTS.md` and `CLAUDE.md`. `explore`, `task` and `code-review` are recorded as receiving none of them. So `/review` judges your diff against general good practice, not against the three rules your team actually enforces. Keep a repository-level review prompt in your own words rather than trusting the slash command to carry it.

**Every subagent is another model conversation.** <span class="term" tabindex="0" data-def="How many subagents may run at once in a session. Your plan sets the ceiling.">Concurrency</span> is gated by plan: two at once on Free, four on Pro, up to 32 on Enterprise. Everything the subagents spend counts against the parent session's <span class="term" tabindex="0" data-def="The unit Copilot converts token usage into, priced per model. Subagents draw from the same pool, so a fan-out spends the cap faster than the main session would.">AI-credit limit</span>, so a fleet run can exhaust a cap you set for the main task. The docs say this directly: splitting work into subagents "may result in more LLM interactions than if the work was handled by the main agent".{% include ref.html n="3" url="https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/delegating-and-parallelizing-work-with-agents" text="may result in more LLM interactions than if the work was handled by the main agent" source="GitHub Docs, Delegating and parallelizing work" %} Subagents inherit the session's permissions and cannot escalate them.

**Parallelism is a decision the model makes, not a guarantee you get.** On a request that is genuinely sequential, `/fleet` adds coordination and credits and buys no time back. The CLI help says what `/fleet` does and nothing about when it helps, because the answer depends on the task.

## The rule

Delegation pays when a subtask reads a lot and reports little. That is `explore`, `research` and `task` almost by definition, and it is why they are worth naming explicitly in a prompt instead of hoping the model picks them:

```text
Use the explore agent to trace how the request pipeline touches these 40 files.
Report only the entry points and the two places where middleware order matters.
```

Fleet pays when the parts are independent: a refactor whose call sites do not overlap, a dependency bump that fans out across packages, a test suite split by module. It does not pay when the parts are a sequence that happens to have many steps, which is most of what feels like a big task.

The price of not configuring anything is that both of these look identical from the prompt box until you open `/tasks`. A <span class="term" tabindex="0" data-def="One prompt split into several subagents running at the same time, each in its own context, with the results merged back into the session.">fan-out</span> you did not want and a review that ignored your standards both arrive as a normal turn. The open decision, then: leave the model defaults as shipped, or spend five minutes in `/subagents` turning `explore` down to the cheapest model and `rubber-duck` on before the next large change.

Everything above also runs non-interactively: `copilot -p "..."` takes a prompt, and `--fleet` works with it, so a script can start the same work.

[1] [Copilot CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#built-in-agents) · [2] [Built-in agents](https://docs.github.com/en/copilot/concepts/customizations/custom-agents#built-in-agents) · [3] [Delegating and parallelizing work](https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/delegating-and-parallelizing-work-with-agents) · [4] [Research with Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/research-with-copilot-cli) · [5] [Speeding up task completion with /fleet](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/speed-up-task-completion) · [6] [Where the CLI keeps its cache](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference#changing-the-location-of-the-configuration-directory)
