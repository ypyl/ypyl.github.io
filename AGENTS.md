# AGENTS.md

## Repository Overview

Jekyll blog published to GitHub Pages at `https://ypyl.github.io/`. GitHub Pages builds on push to `master`.

Pages, layouts, and collections are wired by hand, so a new content type takes more than a folder:

- Root pages: `index.md` (home), `tools.md`, `learning.md`, `apps.md`. Each one picks a layout.
- `_config.yml` registers every collection (`output: false` for card collections) and lists the nav pages under `header_pages`. A collection is invisible until it is registered there and given a root page.

## Design

This site follows the **[Kami](https://github.com/tw93/Kami)** design system. See [Kami design reference](https://github.com/tw93/Kami/blob/main/references/design.md) for the full specification.

Key Kami constraints applied here:
- **Surfaces**: warm parchment (`#f5f4ed`, `--parchment`), never pure white.
- **Accent**: single ink-blue (`#1B365D`, `--brand`). No second chromatic color.
- **Typography**: serif hierarchy (Charter/Georgia), weight locked at 400/500, no italic.
- **Grays**: all warm-toned (yellow-brown undertone), no cool blue-grays.
- **Tags**: three tiers — default (`--tag-bg: #E4ECF5`), lightest (`--tag-bg-light: #EEF2F7`), and gradient. Solid hex only, never rgba.
- **Shadows**: whisper shadow (`0 4px 24px rgba(0,0,0,0.05)`) or ring (`0 0 0 1px var(--border)`), never hard drop shadows.

Design tokens are defined in `assets/css/style.css` (section 2, Design Tokens). Every custom stylesheet in `assets/css/` (`tools.css`, `learning.css`, `apps.css`, `presentation.css`) and all inline styles must use Kami tokens, never raw values.

## Diagrams

Diagrams follow the **[Kami diagrams reference](https://github.com/tw93/Kami/blob/main/references/diagrams.md)**: self-contained inline SVG, parchment + ink-blue + warm grays, no second design system.

- **Draw only when needed**: "Would a well-written paragraph teach the reader less than this diagram?" If no, don't draw.
- **Embedding**: inline the `<svg>` directly in a post inside a `<figure>`, wrapped in `{::nomarkdown}...{:/nomarkdown}` so Kramdown passes it through untouched. Include `role="img"`, `<title>`, and `<desc>`. Use an in-SVG "FIGURE N · TITLE" header instead of a `<figcaption>`. Set `style="width:100%;height:auto"` on the root.
- **Palette**: never hardcode hex in a diagram. Use the `--fig-*` tokens from `assets/css/style.css`, which hold the Kami palette in light mode and dark equivalents under `[data-theme="dark"]`: `--fig-canvas` (canvas behind the dotted overlay), `--fig-node` (node fill), `--fig-stroke` (node stroke), `--fig-focal-fill` and `--fig-focal-stroke` (the 1-2 focal nodes), `--fig-arrow`, `--fig-muted` (secondary text, retired/dashed nodes), `--fig-text`, `--fig-dot` (noise overlay). Inline SVG inherits the page variables, so a figure follows the theme; a raw hex stays light on a dark page. Solid colors only, never `rgba()`.
- **Complexity budget**: max 9 nodes per figure; 1–2 focal elements max (ink-blue); node widths 128/144/160, heights 32/64; names in sans, mono only for small tags/labels.
- **Line discipline**: orthogonal lines only (no curves, no diagonals); main path in brand, auxiliary lines in olive; open chevron arrowheads (two-stroke path, never `<marker>` or filled triangles); arrow endpoints land exactly on node edges.
- **Maturity encoding**: dashed `--stone` stroke + reduced opacity (≈0.55–0.65) for nodes that don't persist (future/concept-only), never focal color.
- **Anti-patterns to check before shipping**: no gradients, shadows, pure `#fff`, scripts, external images, em dashes, `rgba()`, raw palette hex instead of `--fig-*` tokens, text on top of lines without a masking rect, or text clipped at the viewBox top (`text` `y` is the baseline — pad the top by font-size × 1.2).

Reference example in this repo: the SKILL.state execution cycle figure in `_posts/2026-08-28-skills-need-state-not-history.md`.

## Tooltips and references

Two mechanisms carry the background of a post, and both are opt-in on the sentence they serve. Explanations go in tooltips, facts go in reference markers, and a claim that can be checked leaves a trail to the sentence that proves it.

### Explanations go in tooltips

A term a reader may not know explains itself on hover, in place, once:

```html
<span class="term" tabindex="0" data-def="An agent that runs one delegated task in a separate context window and reports the result back.">subagent</span>
```

- Use it at first use of the term, and only where the term carries weight. Not every noun deserves one.
- `data-def` adds what the sentence cannot carry: the mechanism, the number, the consequence. Never a dictionary gloss that restates the word.
- `tabindex="0"` is required, or keyboard focus never reaches it. No double quotes and no em dashes inside `data-def`.
- Put it on the prose mention, never on a backticked identifier (the span would strip the code font), inside a table cell (it fights the row), or in a heading.
- If you are about to write a parenthetical gloss, use a tooltip instead. The CSS is section 18 of `assets/css/style.css`.

### Facts go in reference markers

Every sentence that asserts a checkable fact ends with a marker, not only with a link at the bottom:

```liquid
{% include ref.html n="2"
   url="https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/delegating-and-parallelizing-work-with-agents"
   text="may result in more LLM interactions than if the work was handled by the main agent"
   source="GitHub Docs, Delegating and parallelizing work" %}
```

The marker is a superscript number with the same whisper tooltip as a term (`.ref`, section 19). Hover or focus shows the source and the sentence it will highlight; clicking opens the page scrolled to `text`, highlighted by a text fragment (`#:~:text=`).

- `text` must match the rendered page verbatim, not its Markdown source. Check it with a fetch before committing.
- A URL may carry its own anchor; the include appends the directive inside that fragment.
- Numbers match the reference line at the end of the post: `[1] [title](url) · [2] ...`.
- Support: Chromium 80+, Firefox 131+, Safari 16.1+. Older engines open the page without the highlight, which is why the tooltip carries the sentence too.

### Every claim carries its proof

What ships must be checkable by the reader, in one of three forms:

1. **A reference marker.** The fact came from a page you opened, and the marker points at the sentence that says it.
2. **A measurement in the text.** A count, a size, a timing, a version you ran yourself. State the number and how it was obtained; the method is the proof.
3. **A labelled judgement.** "The catch is", "that trade is", "my reading is". Inference is allowed and useful, but it never wears the clothes of a sourced fact.

Anything else does not ship as fact. If a claim cannot be proved by a page or a measurement, delete it, soften it to opinion, or record it as unresolved in the draft notes. Never round an unverified number into a confident one.

Some proofs live on a reader's disk rather than at a URL: a CLI's shipped files, a local config, a build log. Those cannot be linked, so the post gives the path or the command that reproduces the evidence, and the sentence says which version it was read from.

### Verify before you push

- Fetch every URL in an `include ref.html` and confirm `text` still appears on the page. A reworded sentence fails silently: the link opens, the highlight does not.
- Confirm the numbered reference line matches the markers, in order, with no number used twice.
- Keep the closing reference line for the sources the post leans on, even when individual sentences carry their own markers.

## Content Quality

Content follows the **[Kami anti-patterns reference](https://github.com/tw93/Kami/blob/main/references/anti-patterns.md)**: one claim, one proof. Rewrite drafts that exhibit any of the following — they are the common AI-document failures, not style preferences.

**Substance**
- No adjective pile-up without numbers: "significant growth" → "revenue grew 34% YoY". No opening-paragraph filler ("In today's rapidly evolving landscape..."); start with the first real claim. Body must add information the heading does not carry. Pin vague time references to a date ("launched Q1 2026"). One claim, one proof, move on — never restate the same point in fresh synonyms.
- Match the source's precision: "around 10K" stays approximate; never add decimal precision without a citation; never invent comparison baselines ("3x faster than alternatives" needs a named benchmark); never mix comparison windows (YoY vs QoQ) without labeling each; text must always match any figure it accompanies.

**Sources**
- Every checkable claim carries a reference marker, and every term that needs one carries a tooltip: see [Tooltips and references](#tooltips-and-references). A claim with neither a marker nor a measurement is an opinion, and must read like one.
- Verify version numbers and availability before citing ("uses the latest framework" → "uses Next.js 15, as of 2026-04"). Ranking/market claims need a cited source, or soften to "one of the established solutions". Hand-copied dynamic counts (GitHub stars, prices) are expiring facts — print a snapshot date next to them or omit.

**Tone**
- No corporate speak ("leverage", "unlock synergies", "end-to-end solution") and no AI-tone cliches ("essentially", "notably", "it is worth noting"). No em dashes in prose — use a colon or a full stop. Self-check with a grep for `leverag|unlock|synerg|notably|worth noting|——|–` before pushing.
- Captions (figures, images, diagrams) must give a judgment the visual alone cannot: what to conclude, not what the drawing shows. A caption that restates the diagram or title is wasted attention.

**Visuals**
- One accent color for emphasis (the single Kami brand); hierarchy comes from weight and size, not additional colors or decorative icons — no emoji or decorative icons as section markers.
- Every chart or figure must carry an insight the surrounding text does not already state; a decorative restatement of the prose gets deleted.
- Images: decide the slot ratio before generating; keep real screenshots real (never redraw them as fake UI); normalize mixed screenshot ratios within one group; never substitute abstract atmosphere for a missing screenshot — mark the material gap or omit the panel.

**Slides** (presentations)
- Titles must form a coherent argument read alone (the ghost-deck test). Maximum one evidence shape per slide (chart, code block, screenshot, or quote — not several together).

## Content Structure

- `_posts/` — Blog posts. Filename format `YYYY-MM-DD-title.md`. Layout: `post`.
- `_news/` — Short news entries (Jekyll collection, `output: true`). Filename format `YYYY-MM-DD-title.md`. Rendered as cards on the home page; reference the source.
- `_tools/` — Tool reference cards (Jekyll collection, `output: false`). Rendered by `tools.md` through `_layouts/tools.html`; browse at `/tools/`.
- `_learning/` — Learning resource cards (Jekyll collection, `output: false`). Rendered by `learning.md` through `_layouts/learning.html`; browse at `/learning/`.
- `_apps/` — Apps built by me (Jekyll collection, `output: false`). Rendered by `apps.md` through `_layouts/apps.html`; browse at `/apps/`.
- `_presentations/` — Reveal.js slide decks (Jekyll collection, `output: true`). Paired with a post by matching filename slug (without the date prefix). Layout: `presentation`; browse at `/present/<slug>/`.
- `_drafts/` — Unpublished drafts. Not rendered.

## Frontmatter Conventions

**Posts** (`_posts/`):
```yaml
---
layout: post
title: Post Title
date: YYYY-MM-DD
tags: [tag1, tag2]
categories: category-name
---
```

**Tools** (`_tools/`):
```yaml
---
name: Tool Name
link: https://github.com/...
category: Category
tags: [YYYY-MM-DD, tag1, tag2]   # first tag is the date the card was added
description: One-line description.
---
```

**Learning Resources** (`_learning/`):
```yaml
---
name: Resource Name
link: https://github.com/...
category: Category      # required: Book, Course, Curated List, Guide, Research Paper, Tutorial
tags: [YYYY-MM-DD, tag1, tag2]   # first tag is the date the record was added
description: One-line description.
completed: YYYY-MM-DD   # optional: set when finished, moves the card to the Archive section
skipped: true           # optional: with completed, labels an archived card "Skipped" instead of "Finished"
---
```

`category` is the only place a learning resource records what it is. Never repeat it as a tag.

On `/learning/`, cards without `completed` are listed first; cards with it move into the **Archive** section at the bottom, sorted newest first and labelled "Finished Mon YYYY". Archive cards still match the search box.

**Apps** (`_apps/`):
```yaml
---
name: App Name
link: https://live-app-url/
repo: https://github.com/...   # optional
order: 1                       # display order, ascending
tags: [YYYY-MM-DD, tag1, tag2] # first tag is the date the card was added
description: One or two sentences on what the app does.
---
```

### Valid Tool Categories

New categories can be added when a tool doesn't fit any existing one — keep them broad enough to group related tools.

| Category | Use for |
|----------|---------|
| AI Agent Framework | Frameworks/SDKs for building AI agents |
| AI Model | Pre-trained models, model inference, serving |
| AI Tool | AI-powered applications and utilities |
| API | API directories and guidelines |
| Automation | Automation and browser-automation tools |
| Communication | Chat, messaging, notifications |
| Data & Visualization | Charts, graphs, data analytics |
| Database | Database tools, clients, management |
| Design | Design tools, icon sets, resources |
| Developer Tool | Dev utilities, CLI tools, testing |
| Document | PDF, spreadsheets, document processing |
| Infrastructure | Monitoring, networking, home automation, distributed systems |
| Machine Learning | ML frameworks, training, data tools |
| Mapping | Geospatial and map tools |
| Media | Audio, video, streaming |
| Productivity | Productivity and note-taking tools |
| Programming | Languages, libraries, frameworks |
| Project Management | PM and planning tools |
| Search | Search engines and tools |
| Security | Security tools, privacy, governance |
| Simulation | Monte Carlo / scenario simulators and forecasting engines |
| UI Component | UI component libraries and frameworks |

### Valid Learning Resource Categories

| Category | Use for |
|----------|---------|
| Book | Full-length textbooks and book companion repositories |
| Course | Structured learning with progressive sessions, workshops, hands-on platforms |
| Curated List | Aggregations of links, tools, or resources (awesome-* repos, curated collections) |
| Guide | Articles, blog posts, documentation guides on a specific topic |
| Research Paper | Academic research or deep technical analysis papers |
| Tutorial | Step-by-step how-to walkthroughs of a specific technique |

### Tag Guidelines

**Format**: All tags MUST use YAML array (flow sequence) format: `tags: [tag1, tag2]`. This applies to posts, tools, learning resources, and all other content types. Jekyll processes YAML arrays natively; comma-separated and other formats are not valid.

Create new tags freely when they describe a meaningful aspect of the content (e.g., a technology, domain, or capability).

- Use lowercase, hyphenated tags (e.g., `machine-learning`, `web-scraping`). Spaces, underscores, capitals, and `.`/`#` prefixes are not allowed.
- **The first tag of a card record is the date it was added** (`YYYY-MM-DD`), e.g. `tags: [2026-06-09, rag, python, llm]`. It records when the entry entered the collection, so an old card stays distinguishable from a new one. When the frontmatter has a `date` field, the tag must equal it. All tools, learning resources, and apps carry one; the older tool and app cards were backfilled from their git add-date. Card includes hide this tag from the visible tag chips and from the search index (`_includes/tool-item.html`, `learning-item.html`, `app-item.html` keep only non-date tags).
- Tags otherwise describe the subject only. Never put metadata in them: no collection name (`news`), and for learning resources no resource type (`book`, `course`, `curated-list`, `guide`, `research-paper`, `tutorial`) because that is the job of `category`.
- `stale` is the only status tag. Use it on a tool whose upstream repo is archived, deleted, or has gone quiet for over a year.
- Avoid vague qualifiers like `fast`, `lightweight`, `scalable`, `free`, and empty labels like `useful`, `links`, `general`, `todo`.
- Keep tags to 3–8 meaningful keywords. More than 8 means the classification is too fine to filter on.

**One canonical spelling per concept.** These aliases were reconciled in October 2026 and must not reappear:

| Canonical | Rejected variants |
|-----------|-------------------|
| `ai-agents` | `agents`, `agent`, `agentic`, `agentic-ai`, `llm-agents`, `agent-framework`, `agent-runtime` |
| `csharp` | `c#` |
| `dotnet` | `.net`, `net`, `.NET` |
| `go` | `golang` |
| `real-time` | `realtime` |
| `nlp` | `natural-language-processing` |
| `llm` | `language-model` |
| `prompt-engineering` | `prompting`, `prompts`, `meta-prompting` |
| `spec-driven-development` | `sdd`, `spdd` |
| `developer-tool` | `dev-tool`, `developer-tools` |
| `ui-library` | `uikit`, `ui-component`, `uicomponents`, `components` |
| `orchestration` | `agent-orchestration` |
| `plugin` | `plugins`, `agent-plugin` |
| `diagrams` | `diagramming` |
| `aspnet` | `asp`, `asp-net-core` |
| `ef-core` | `ef` |
| `cosmos-db` | `cosmosDB` |
| `influxdb` | `indluxdb` |
| `opentelemetry` | `open-telemetry` |
| `react-query` | `tanstack-query` |
| `testing` | `test` |
| `mocking` | `mock` |
| `desktop-application` | `desktop` |
| `mathematics` | `math` |

- Common tags include: `open-source`, `ai`, `python`, `typescript`, `react`, `javascript`, `rust`, `go`, `dotnet`, `llm`, `ai-agents`

Before pushing a content change, check the frontmatter with:

```bash
python scripts/check-frontmatter.py          # _news, _tools, _learning, _apps
python scripts/check-frontmatter.py _posts   # any collection, on request
```

It parses every frontmatter block with a real YAML parser, so it catches what the build only warns about: Jekyll prints `YAML Exception reading ...` for a broken block and still exits 0. The usual cause is an unquoted value containing `: `, which breaks the mapping. The script also enforces the tag rules below: YAML array format, lowercase hyphenated tags, the add-date as the first tag on cards, and a valid `category` on learning resources that is not repeated as a tag. It needs PyYAML, and it prints every problem it finds before exiting non-zero.

## Adding Content

- **New post**: Create `YYYY-MM-DD-descriptive-title.md` in `_posts/`
- **New news**: Create `YYYY-MM-DD-title.md` in `_news/` with `layout: post`, `title`, and `date` frontmatter. No `categories` or `tags` needed — the collection itself identifies the content type. Keep short and reference the source.
- **New tool**: Create `*.md` in `_tools/` with the tool frontmatter. Choose from valid tool categories above and follow tag guidelines.
- **New learning resource**: Create `*.md` in `_learning/` with the learning resource frontmatter, including `category` from the valid categories above. Follow tag guidelines.
- **New app**: Create `*.md` in `_apps/` with the app frontmatter (`link` is the live app, `repo` the source). Follow tag guidelines.
- **New presentation**: Create `<post-slug>.md` in `_presentations/` with `layout: presentation`. The filename must match the companion post's slug (without date prefix). Use `---` separators for slide breaks. **Code blocks**: specify a language identifier on fenced code blocks (e.g., ```` ```bash ````, ```` ```typescript ````). Jekyll's Kramdown invokes Rouge to pre-highlight language-tagged blocks, but a JS bridge in the presentation layout strips the Rouge spans and passes the language hint to Reveal.js's highlight.js plugin, which applies the monokai theme.
- **Draft**: Place in `_drafts/` (not rendered)

## Layouts

The `minima` theme supplies the base; overrides live in `_layouts/`.

| Layout | Used by |
|--------|---------|
| `default` | Every page: head, header nav, footer, scroll-to-top. |
| `home` | `index.md`: news carousel and the post list. |
| `post` | `_posts/` and `_news/`. |
| `presentation` | `_presentations/`: Reveal.js deck. |
| `tools` | `tools.md`: categories plus search. |
| `learning` | `learning.md`: searchable resource cards. |
| `apps` | `apps.md`: app cards ordered by `order`. |

Card markup lives in one include per collection: `_includes/tool-item.html`, `learning-item.html`, `app-item.html`.

## Local Validation with wslc

Use the Windows Subsystem for Linux Container CLI (`wslc`) to check a change before pushing. Docker Desktop is not involved and its daemon does not need to be running. Run these from the repo root in Git Bash.

The CLI reaches the WSL service through a named pipe, which the DSH sandbox blocks in `read-only` and `workspace-write` mode: the command fails with `E_ACCESSDENIED`. `wslc --version` still answers, so a successful version check does not prove the service is reachable. Run these commands directly; no per-command confirmation is needed.

`MSYS_NO_PATHCONV=1` stops Git Bash from rewriting the container path, and `$(pwd -W)` gives the Windows path that `wslc` needs for the bind mount.

**Build check.** Fails on a Liquid or YAML error:

```bash
export MSYS_NO_PATHCONV=1
wslc run --rm \
  -v "$(pwd -W):/srv/jekyll" \
  -w /srv/jekyll \
  jekyll/jekyll:4 jekyll build --trace
```

**Preview server** at http://localhost:4000. Start it only when a page actually needs looking at.

```bash
export MSYS_NO_PATHCONV=1
wslc run -d --name jekyll-preview \
  -p 4000:4000 \
  -v "$(pwd -W):/srv/jekyll" \
  -w /srv/jekyll \
  jekyll/jekyll:4 jekyll serve \
  --host 0.0.0.0 --port 4000 --incremental --force_polling
```

```bash
wslc logs jekyll-preview      # build output
wslc stop jekyll-preview      # stop it the moment the page has been checked
wslc rm -f jekyll-preview     # remove the container, a stopped name blocks the next run
rm -rf _site .jekyll-cache .jekyll-metadata   # remove build artifacts
wslc ps -a                    # confirm nothing preview-related is still up
```

**The preview is a short-lived tool.** Start it, look at the page, stop it in the same turn. One `jekyll serve` left running for three days held 4.7 GB of the container VM's memory and sat at 25% of a core on an idle tree. Do not leave it up between turns, overnight, or in the background after a push.

- **The process that ran away was not the build, it was the rebuild loop.** `_site/` lives inside the bind mount, so every write to the output retriggered the watcher: one container logged **131** full rebuilds, each growing the Ruby heap, which reached 4.9 GB RSS. `exclude:` in `_config.yml` now lists `_site/`, `.jekyll-cache/`, `.jekyll-metadata`, `.git/`, `node_modules/`, `vendor/`, `.tmp/`, `nul` and `repomix-output.xml`. Do not remove those entries. With them, a fresh server does one build and then idles.
- **Do not pass `--disable-disk-cache`.** It is what made each of those rebuilds re-parse every post, page, collection and Sass file instead of the changed ones.
- **Keep `--force_polling`.** The bind mount delivers no inotify events: a server started without it served correctly but never noticed an edit (verified: touch a file, zero rebuilds). Polling is also the idle cost, about **25% of one core** measured over 45 s of an untouched tree, and it scales with the source tree.
- **Both flags together, then stop it.** `--incremental --force_polling` gave one initial build, one rebuild per edit, and 115 to 133 MB RSS. For a long browse session where edits are rare, start without `--force_polling` and restart the container after each edit; that trades a 45 s full build for zero idle CPU.
- **A stopped container keeps its name.** `wslc run --name jekyll-preview` fails with exit 1 until `wslc rm -f jekyll-preview` runs, and `wslc logs` then prints the previous container's log, which reads like a fresh failure. Check `wslc ps -a` for an `Exited` row before reading a stack trace.
- **The VM is not the distro.** `vmmemwslc-cli-ypyl` in Task Manager is the container VM that `wslc` runs containers in, not the Ubuntu distro, and its committed memory stays high while any container is up. `wslc list` shows what is actually running; stopping a container hands the memory back.
- The first run pulls the `jekyll/jekyll:4` image.
- The build prints Sass `lighten()` deprecation warnings from the `minima` theme. They are not errors. Treat the build as failed only on a real error or a non-zero exit.
- `_site/`, `.jekyll-cache/` and `.jekyll-metadata` are gitignored.

## Publishing

**Validate the frontmatter and build the change with `wslc` first.** A Liquid or YAML error caught locally costs one command; caught after a push it costs a Pages run and a follow-up commit. Run `python scripts/check-frontmatter.py`, then the build check from the section above, against the working tree, read the output, and only then commit and push. Do not treat "not pushed yet" as a reason to skip the check, and do not describe a change as verified when only the live page was inspected after the fact. Grep the build output for `YAML Exception`: the command exits 0 even when a file failed to parse. Then check the references: fetch every URL used by `include ref.html` and confirm its `text` still appears on the page, because a reworded source breaks the highlight without breaking the link.

Push to `master`. GitHub Pages rebuilds and the change is live in about a minute; confirm the URL returns 200 rather than trusting the push alone.

```bash
git push github master
```

`master` tracks the `github` remote. A `nas` remote also exists; GitHub Pages does not use it.
