# Clone Everything — Start with 90% done

**English** · [Tiếng Việt](README.vi.md)

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — opening talks to developers; the target label moved to the numbers section -->
<!-- [2026-12-22 02:28 PM Johnny Chu - Chu Hoàng Anh] KSN — chủ 2026-12-22: "10 phút" / "90% đã xong" là tuyên bố, bỏ (target) / (mục tiêu) -->
**One business document. One app. 10 minutes.**

Write down how your business works, on one page, in plain words. Hand it to Claude Code, Cursor, Codex or Gemini CLI. The target is 10 minutes to a working business application with tests, built on Open Backend instead of from a blank folder.

You stay in control: the document is yours, the code is yours, the database runs on your server. The agent spends its time and your tokens on your business rules only, because login, permissions, master data, documents, workflow and sync already exist. And when the business changes, you change one page and ship again.

<!-- opensilk:campaign:start -->
<p align="center"><a href="https://github.com/hoanganh8389/awesome-kill-saas"><img src="https://raw.githubusercontent.com/hoanganh8389/opensilk-growth/main/brand/kill-saas-now.svg" alt="KILL SAAS NOW. 10 minutes. 90% done. If you want." width="720"></a></p>

**KILL SAAS NOW. 10 minutes. 90% done. If you want.**

**Kill one SaaS. Own your business.**

- **Own your customers** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Own your sales** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Own your numbers** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Own your technology** — [Open Backend](https://github.com/hoanganh8389/open-backend).

**This repo: Stop Rebuilding.**

<sub>Kill means ending a subscription by choice, after you migrate, back up and accept the result. Keep your SaaS if it is the right choice.</sub>
<!-- opensilk:campaign:end -->

<!-- opensilk:value:start -->
> **AI has intelligence. Silks give it experience.**
>
> **Agent Less. Build More.** Why pay AI to solve the same problem twice?
>
> - **Less Rebuilding:** reuse the Open Backend foundation.
> - **Less Rewriting:** reuse capabilities from Open BA.
> - **Less Rediscovery:** reuse business knowledge through Silk Threads.
>
> **This repo — Less Rebuilding:** one business document becomes an app on a ready foundation.
>
> [Try AgentLess Skill](https://github.com/hoanganh8389/agentless-skill#quick-start) · [Open Backend](https://github.com/hoanganh8389/open-backend) · [Open BA](https://bizcity.vn/open-library/) · [See the benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks/blob/main/BENCHMARKS.md)
>
> **Open Backend — An open-source, self-hostable, experience-driven backend for developers and AI agents.** Open Neuralese, our open semantic standard for helping AI agents find and reuse business knowledge and capabilities, is a draft today. Correct books. Your own data.
<!-- opensilk:value:end -->

<!-- [2026-12-08 12:15 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — section 2: the pain, how Dual Trust helps, the two-axis table (owner 2026-12-08: no internal caveats in the README) -->
## Building an app with AI is easy. But...

AI can write you a sales, contract or asset app in an afternoon. The UI looks great. The features work.

Then, as you get ready to use it for real, the questions start:

- Did the AI design the database correctly? Is it secure?
- Are the numbers (revenue, stock, profit) actually right?
- Will the next app you build share the same customers and items, or will you enter everything twice?
- Can your staff actually work with it?
- When you add a feature, will the AI break one that already works?
- When something goes wrong, will anyone know where, and how to recover?
- A year from now, will you (or the next AI agent) still understand the system, and still own it?

Writing an app that runs has become easy. **Writing one reliable enough to run a business is still hard.** Clone Everything starts from your business document and builds on a shared foundation, so you don't solve those problems from zero every time.

### Why Dual Trust

AI can build a sales app very fast. But an app that runs is not necessarily correct about stock, debt, cost of goods and profit. That is why every app Clone Everything builds stands on two kinds of trust: a **technical standard** that comes from Open Backend Core, and a **business standard** that comes from Business Specs (your document, turned into a BusinessSpec) and Open-Kế Toán (the double-entry ledger).

| Technical Trust (Open Backend Core) | Business Trust (Business Specs + Open-Kế Toán) |
| --- | --- |
| Security | Business standards |
| Data integrity | Correct stock figures |
| Permissions | Correct revenue and expenses |
| Transaction safety | Document traceability |
| Upgradability | Ledger reconciliation |
| System recovery | Accounting controls |
| SelfCheck & SelfFix | Basis for tax reports |

Every app Clone Everything builds starts on both columns: the technical side comes with the Open Backend core, the business side comes from your document and, wherever money moves, from the Open-Kế Toán ledger. You write the rules; the foundation that keeps them honest is already there. Check by check: [Trust Scoreboard](https://github.com/hoanganh8389/open-silk/blob/main/docs/trust/TRUST-SCOREBOARD.md).

### Vibe coding business applications: every pain, and what Clone Everything does

| Pain when vibe coding | Value | What Clone Everything does |
| --- | --- | --- |
| You don't know whether the AI designed the database correctly | [Standard](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | The AI doesn't design it from scratch: records map to Open Backend entities and shared master data (BusinessSpec Entity / Master Data contracts). |
| You don't know whether the system has security holes | [Standard](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Sign-in, roles and data scope come from Open Backend `authz`; "their own" / "their branch" in your document sets the scope. |
| The demo works, then production throws errors | [Trust](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | `check` flags gaps in the document before any code; "done" means every `AT-n` acceptance test from your document passes. |
| You don't know whether the numbers are really correct | [Trust](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Each rule has an example with real numbers, turned into a test. Money goes to a real double-entry ledger through the accounting kit. |
| You don't know where an error is or how to recover | [Trust](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Every `BR-n` / `AT-n` id is traced into code and tests; the build report records what ran, what passed and what was missing. |
| You build another app, but the data doesn't flow between them | [Continuity](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | `connect` checks that several documents fit together: events, outbox / inbox, shared identities ([supply-chain demo](#demo-three-apps-connected-by-design)). |
| Every app has its own master data, so you enter everything twice | [Continuity](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Customers, items, employees, branches are shared Open Backend master data, one identity across apps. |
| The UI looks good, but staff struggle to use it | [Usability](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Screens use Open Backend's shared list, form, detail, import / export building blocks instead of a new UI per app. |
| The more data you have, the slower the software gets | [Scalability](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Apps run on the Open Backend core and PostgreSQL rather than an ad-hoc stack; large-scale performance is still being measured. |
| A new feature breaks an old one | [Evolvability](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Change the document, not the code: add a `BR-n` and its `AT-n`, and all earlier acceptance tests must still pass. |
| A new AI agent or developer joins and can't understand the system | [Evolvability](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | The business document and BusinessSpec stay the source of truth, readable by people and any coding agent. |
| The AI keeps rewriting code, burning tokens and time | [Simplicity](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | The AI writes only your business rules; everything else is reused. Plan first, build after your approval. |
| Thousands of people rebuild the same features again and again | [Reusability](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Each build report lists what Open Backend was missing, so the core improves and the next app starts further ahead. |
| You replace SaaS, only to depend on a vibe-coding platform | [Sovereignty](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#values) | Any coding agent; `docker compose up -d` on your own server. Your code, your database, your server. |

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — section 3: whole time table from POSITIONING, target label once, measured numbers with date and source -->
## How much time you save

Time to the first working version of the main workflow (real persistence, acceptance tests passing). Clone Everything is the last row:

| Software | From scratch (estimate) | Open Backend, no skill (target) | Open Backend + skill (target) |
| --- | --- | --- | --- |
| Business accounting | 4–8 weeks | 1–2 weeks | 1–3 days |
| Inventory management | 2–4 weeks | 3–5 days | 4–8 hours |
| Pawn shop | 3–5 weeks | about 1 week | 1–2 days |
| Fashion and clothing store | 3–6 weeks | about 1 week | 1–2 days |
| CRM and customer care | 2–4 weeks | 3–5 days | 4–8 hours |
| One Excel file into an app | 1–2 weeks | 1–2 days | 1–2 hours |
| One business document into a simple app | 1–2 weeks | about 1 day | 10 minutes |

Not included: staff training, initial data entry, bank/tax/shipping integrations, accountant review, server deployment, safety controls before real operations.


<!-- [2026-12-08 05:50 PM Johnny Chu - Chu Hoàng Anh] README-STANDARD — chủ 2026-12-08: bỏ ghi chú nội bộ, câu gây hoài nghi -->
<sub>Targets for a typical scope. "Start with 90% done" is our design target for the reusable foundation. Source and rules: [POSITIONING](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/POSITIONING.md#numbers-we-may-say-and-how).</sub>

Where the 10 minutes go, when the environment is ready, `check` says READY and the app is in the [fit list](#what-you-can-clone):

| Step | Minutes |
| --- | --- |
| 1. Read and check the business document | 1 |
| 2. Generate BusinessSpec and acceptance tests | 2 |
| 3. Init Open Backend and generate the module | 1 |
| 4. Write business logic and screens | 3 |
| 5. Test and self-fix | 2 |
| 6. Start and check connections | 1 |
| **Total** | **10** |

**Measured so far** (with date and source):

- OpenSilk core trust check: **97 / 100**, 26 of 27 checks pass, measured 2026-12-07 on the [Trust Scoreboard](https://github.com/hoanganh8389/open-silk/blob/main/docs/trust/TRUST-SCOREBOARD.md).
- This repository: `node --test` runs 10 tests, 10 pass (local run, 2026-12-08); the examples are checked `READY` by those tests.
- The 10-app agent benchmark that times document → running app is **planned**: [benchmarks/](benchmarks/README.md), results will go to [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

<!-- opensilk:scoreboard:start -->
## Vision and scoreboard for AI-built business applications

**Vision:** Anyone can build and own trustworthy software with AI.

**Mission:** Democratize ownership of technology, data and business operations, so people and AI can build, use, replace and upgrade applications independently as one continuous, trusted, self-owned system.

**North Star:** Time and cost to turn a business intent into a correct, safe, verifiable and maintainable result, not lines of code generated.

| North Star metric | D90 target | D365 target |
| --- | ---: | ---: |
| PE03 · Cost per accepted app reduction | ≥ 40 % | ≥ 60 % |
| PE04 · Time to trusted app reduction | ≥ 50 % | ≥ 70 % |
| AD11 · Organic agent selection rate | ≥ 15 % | ≥ 35 % |
| BR03 · Business reuse rate | ≥ 40 % | ≥ 65 % |
| FW01 · Verified learning conversion | ≥ 75 % | ≥ 95 % |
| FW03 · Known error recurrence | ≤ 15 / 1000 runs | ≤ 4 / 1000 runs |
| TR08 · Context continuity task success | ≥ 90 % | ≥ 98 % |
| AP01 · Repeat adoption | ≥ 35 % | ≥ 60 % |
| AP03 · Verified cross-app agent task rate | ≥ 90 % | ≥ 98 % |

<sub>D90 and D365 targets. Live status, evidence and all 59 metrics: [Open Backend Agent Adoption Scoreboard](https://github.com/hoanganh8389/opensilk-growth/blob/main/reports/scoreboard.md) · strategy: [Bizcity Agent-Centric](https://github.com/hoanganh8389/bizcity-platform/blob/main/docs/strategy/BIZCITY-AGENT-CENTRIC-STRATEGY.md).</sub>
<!-- opensilk:scoreboard:end -->

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — section 4: three commands that run today, then the prompt -->
## Try it in three commands

You need [Node.js 22.18+](https://nodejs.org), git and a coding agent (Claude Code, Codex, Cursor or Gemini CLI). Docker is only needed later, to run the app on a server.

```bash
git clone https://github.com/hoanganh8389/clone-everything.git
node clone-everything/cli.ts install-skill --project my-app      # the skill goes into my-app/.claude and my-app/.agents
node clone-everything/cli.ts new my-app/business-doc.md          # the one-page template
```

Fill in `my-app/business-doc.md` in plain words (a complete example: [examples/contract-management.md](examples/contract-management.md)), run `node clone-everything/cli.ts check my-app/business-doc.md` until it says `READY`, then open `my-app` in your agent and paste:

```text
Build the app in business-doc.md with the clone-everything skill.
Plan first and wait for my approval. Reuse OpenSilk for everything except
the business rules. Done = every acceptance test passes.
```

Step by step, with the run and deploy commands: [full walkthrough](#demo-from-a-business-document-to-a-running-app).

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — section 5: what already exists, each with its real status and a link -->
## What is already built

The split is simple. The AI used to write everything; now it writes only your rules:

| | Vibe coding from scratch | Clone Everything + Open Backend |
| --- | --- | --- |
| Database, auth, permissions | AI writes it | reused from Open Backend Core |
| Customers, employees, items, branches | AI writes it | reused master data |
| Approval flow, documents, API, screens, sync | AI writes it | reused |
| **Your business rules** | AI writes it | **AI writes it: the only new code** |
| "Is it done?" | you click around | acceptance tests from your document pass |

**In this repository:**

| Piece | Status | Where |
| --- | --- | --- |
| Business document format and template | shipped | [docs/business-document.md](docs/business-document.md), [templates/business-doc.md](templates/business-doc.md) |
| CLI: `new`, `check`, `spec`, `connect`, `prompt`, `install-skill` | shipped, tested | [cli.ts](cli.ts), [mod.ts](mod.ts), [mod.test.ts](mod.test.ts) |
| BusinessSpec, acceptance and build-report schemas | shipped | [contracts/](contracts/) |
| Agent Skill and its references | shipped | [skills/clone-everything/](skills/clone-everything/SKILL.md) |
| Examples: contract management, equipment maintenance, supply chain (3 connected apps) | shipped, `READY` in tests | [examples/](examples/) |
| JSR package `@opensilk/clone-everything` | planned (release workflow in place, not published yet) | [.github/workflows/publish.yml](.github/workflows/publish.yml) |
| 10-app agent benchmark | planned | [benchmarks/](benchmarks/README.md) |

**In OpenSilk, what the built app relies on** (status checked against open-silk `3c79fa6` on 2026-12-07):

| Capability | Status | Code |
| --- | --- | --- |
| Identity Framework (sign-in) | shipped | [auth.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/auth.ts) |
| Permission Framework | partial: roles and row-level security enforced, new policy engine in shadow mode | [roles.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/roles.ts) |
| Contact Master and Universal Item Framework (master data) | shipped | [partner.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/catalog/src/partner.ts), [item-record.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/item-record.ts) |
| Universal Document Framework and Workflow | shipped | [document-spine.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/document-spine.ts), [workflow.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/workflow.ts) |
| View Framework (list, form, detail) | shipped | [web-shell](https://github.com/hoanganh8389/open-silk/tree/main/packages/web-shell/src) |
| Outbox / Inbox (sync between apps) | shipped | [sync-inbox.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/sync-inbox.ts) |
| Audit & Traceability | shipped | [audit.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/platform/src/core/audit.ts) |
| Accounting entries | in its own repo: the double-entry ledger is [open-ketoan](https://github.com/hoanganh8389/open-ketoan); Open Backend holds the posting contract | [documents.ts](https://github.com/hoanganh8389/open-silk/blob/main/packages/contracts/src/documents.ts) |

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — section 6: skills, each with "use it when" and a sample prompt -->
## Skills that work with it

| Skill | Use it when | Try |
| --- | --- | --- |
| [clone-everything](skills/clone-everything/SKILL.md) (this repo) | you can describe the business on one page and want the app | "Build the app in business-doc.md with the clone-everything skill. Plan first." |
| [clone-app](skills/clone-everything/references/clone-app.md) / [clone-repo](skills/clone-everything/references/clone-repo.md) | you already use an app, or have a code repo, and want your own version of its workflow | "Write a business document from this repo, then build it with clone-everything." |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | the business lives in a spreadsheet (Excel to app) | "Turn sales.xlsx into an app. Show me the business document and the open questions first." |
| [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything) | all you have is the screens of software you rent | "Rebuild the software in ./screenshots as my own app with the screenshot-to-anything skill." |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | you already built an app with AI and want evidence it can be relied on | "Audit this app with vibe-to-production and show me the gate report." |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | you want every Open Backend skill in your agent at once | `npx skills add hoanganh8389/opensilk-skills` |

Install this skill on its own with `npx skills add hoanganh8389/clone-everything`, or with `install-skill` as above.

<!-- opensilk:ecosystem:start -->
## Open Backend ecosystem

| Repo | Role | Reduces |
| --- | --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Agent Skills catalog and Claude Code plugin marketplace | Less Rewriting |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Proof: reproducible token and cost benchmarks | Less Rediscovery |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Distribution: value statement, keywords, SEO audit | Less Rewriting |
| [open-agent](https://github.com/hoanganh8389/open-agent) | Thin bridge for AI agents: local identity and signed work receipts, no account, no telemetry (experimental) | Less Rewriting |
| [awesome-ke-toan](https://github.com/hoanganh8389/awesome-ke-toan) | AI skills for Vietnamese accounting (retail focus), with tests and evidence | — |
| [awesome-kill-saas](https://github.com/hoanganh8389/awesome-kill-saas) | Executable list: open-source alternatives and recipes to own one SaaS workflow | Less Rediscovery |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Start here: skills + pinned core + `plan/fetch/verify` tool | Less Rebuilding |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: sales, purchasing, inventory, accounting, customers | Less Rebuilding |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Accounting software, or post any app to a real ledger | Less Rediscovery |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: one contact_id across channels, inbox | Less Rebuilding |
| **clone-everything** (this repo) | One business document → one app in 10 minutes | Less Rebuilding |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | One Excel → one working app | Less Rediscovery |
| [screenshot-to-anything](https://github.com/hoanganh8389/screenshot-to-anything) | Screenshots of rented software → your own app | Less Rebuilding |
| [html-to-anything](https://github.com/hoanganh8389/html-to-anything) | A Claude artifact link → a web page that remembers and shares | Less Rewriting |
| [vibe-to-production](https://github.com/hoanganh8389/vibe-to-production) | The app you built with AI → evidence it is ready for production | Less Rebuilding |
| [agentless-skill](https://github.com/hoanganh8389/agentless-skill) | Decision skill: the simplest safe route first, Open Backend only when needed (experimental) | — |
| [open-backend](https://github.com/hoanganh8389/open-backend) | Open Backend: self-hostable backend for developers and AI agents, with a business framework for accounting-connected business software (`@bizcity/*`) | Less Rebuilding |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Accounting engine (Vietnam, double-entry ledger) | Less Rediscovery |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Customer framework (web CRM) | Less Rediscovery |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | Retail POS for store chains (API skeleton and pricing engine; checkout planned) | Less Rediscovery |
| [open-ba](https://github.com/hoanganh8389/open-ba) | Open BA: open-source business analysis library (business map, playbooks, Silk lookup, daily scoreboard) | Less Rediscovery |
| [tracking-open-library](https://github.com/hoanganh8389/tracking-open-library) | Open BA website: WordPress plugin for bizcity.vn (read-only intake, verified sync, agent API) | Less Rewriting |
| [opensilk-pilot](https://github.com/hoanganh8389/opensilk-pilot) | Pilot: stock transfer between two stores, built with the Business App Starter | Less Rebuilding |

_More projects. More Silks. More experience to inherit._
<!-- opensilk:ecosystem:end -->

## Demo: from a business document to a running app

You don't need to know how to code. You need to know how your business works.

**1. Install (once, 1 minute).** You need [Node.js 22.18+](https://nodejs.org), git and a coding agent (Claude Code, Codex, Cursor or Gemini CLI).

```bash
git clone https://github.com/hoanganh8389/clone-everything.git
mkdir my-app
node clone-everything/cli.ts install-skill --project my-app
node clone-everything/cli.ts new my-app/business-doc.md
```

**2. Write your business document (as long as you need).** Open `my-app/business-doc.md` and replace each `<…>` in plain words. Say who uses the app, what you keep (records), the steps a record goes through, the rules, and for each rule one example with real numbers:

```markdown
- BR-3: A contract above the approval limit needs a Manager.
- AT-3: Given a limit of 100,000,000 and a contract of 150,000,000,
  when Sales submits it, then only a Manager can approve it (BR-3).
```

A complete one-page example: [examples/contract-management.md](examples/contract-management.md).

**3. Check it (seconds).**

```bash
node clone-everything/cli.ts check my-app/business-doc.md
```

```text
Contract Management: READY
  route  opensilk-agent-kit (general business app on the OpenSilk core)
  fit    high: records, workflow and rules fit the shared foundation
  size   3 records, 6 transitions, 5 rules, 1 integrations, 7 acceptance tests
```

`NOT READY` lists what is missing, with line numbers. Fix the document, not the code.

**4. Let the agent build it (10 minutes).** Open `my-app` in your coding agent and paste:

```text
Build the app in business-doc.md with the clone-everything skill.
Plan first and wait for my approval. Reuse OpenSilk for everything except
the business rules. Done = every acceptance test passes.
```

The agent turns your document into a BusinessSpec, shows you the plan, waits for your OK, builds only the business rules on Open Backend, turns every `AT-n` into a real test and runs them until all pass.

**5. Open it.** The agent starts the app, writes a `docker-compose.yml` (PostgreSQL + the app) and tells you the address to open. Next time, with [Docker](https://www.docker.com/) installed:

```bash
cd my-app && docker compose up -d     # then open the address the agent gave you
```

**6. Deploy.** Copy the same folder to any server with Docker (a VPS, your office server) and run the same `docker compose up -d`. Your code, your database, your server.

**7. Change the business, not the code.** New rule? Add a `BR-n` and its `AT-n` to the document, ask the agent to "apply the changes in business-doc.md". The document stays the source of truth.

## Demo: three apps, connected by design

Three documents, three independent apps, one Open Backend foundation. Documents: [examples/supply-chain/](examples/supply-chain/).

```text
   purchasing.md        inventory.md         accounting.md
        │                    │                     │
        ▼                    ▼                     ▼
 ┌──────────────┐    ┌──────────────┐     ┌──────────────┐
 │  Purchasing  │    │  Inventory   │     │  Accounting  │   independent apps
 └──────┬───────┘    └──────┬───────┘     └──────┬───────┘
        └──── REST API · transactional outbox / inbox ────┘
                          OpenSilk Core
```

1. Purchasing creates a purchase order and publishes `purchase.order.sent`.
2. Inventory receives it, records the goods receipt and publishes `inventory.receipt.posted`.
3. Accounting receives the receipt and the supplier invoice, matches them and posts them to the ledger.
4. All three apps share the same item, supplier and branch identities, so you can trace the ledger entry back to the receipt and the order.
5. The tests send the same event twice and cut the connection, and the books still come out right: one receipt, one ledger entry.

```bash
node cli.ts connect examples/supply-chain/*.md
```

```text
Accounting intake + Inventory + Purchasing: CONNECTED
  Purchasing         --purchase.order.sent--> Inventory
  Inventory          --inventory.receipt.posted--> Accounting intake
  Purchasing         --purchase.invoice.recorded--> Accounting intake
  Accounting intake  --ledger.entry.posted--> Purchasing
  shared partner     Accounting intake, Inventory, Purchasing
  shared item        Accounting intake, Inventory, Purchasing
```

## The BusinessSpec: nine contracts

`clone-everything spec` reads the document into a BusinessSpec ([schema](contracts/business-spec.schema.json)). Each contract **points to the Open Backend capability that already implements it**. The app never redefines a standard the Core already has.

| BusinessSpec contract | Responsibility | Implemented by Open Backend |
| --- | --- | --- |
| Entity Contract | objects, field types, relations | `module` |
| Master Data Contract | identity, authority, reference | `master-data` (partner, item, employee, branch, warehouse…) |
| Document Contract | business documents and their lifecycle | `documents` |
| Workflow Contract | transition, guard, action | `documents` lifecycle |
| Permission Contract | roles, rights, data scope | `authz` |
| Business Rule Contract | business rules and invariants | **the app: the only code the AI writes** |
| Integration Contract | events, API, inbox / outbox | `sync`, `actions-api` |
| Acceptance Contract | acceptance criteria ([schema](contracts/acceptance.schema.json)) | the app's tests |
| Traceability Contract | every item traced back to a line of the document | `BR-n` / `AT-n` ids in code and tests |

Plus the build report the agent fills in at the end: minutes per step, tests passed, what was reused, what Open Backend was missing ([schema](contracts/build-report.schema.json)).

## The business document

One Markdown page. Bold sections are required. English or Vietnamese headings both work (`## Mục đích`, `## Quy tắc nghiệp vụ`, `## Nghiệm thu`…). Full reference: [docs/business-document.md](docs/business-document.md).

| Section | Write | Example |
| --- | --- | --- |
| `# App: <name>` | **the title** | `# App: Contract Management` |
| `## Purpose` | **who uses it, what problem it removes** | 2–3 sentences |
| `## Users and roles` | **one line per role; "their own" / "their branch" sets data scope** | `- Sales: edits their own contracts` |
| `## Master data` | shared lists you reference | `- partner (customers)` |
| `## Records` | **one line per thing you keep** | `- Contract: number, customer (partner), value` |
| `## Workflow` | states in order, optional guard and action | `- Contract: submitted -> approved [guard: BR-3]` |
| `## Business rules` | **numbered rules** | `- BR-3: above the limit needs a Manager` |
| `## Reports` | what to see, grouped by what | `- Expiring soon, by owner` |
| `## Integrations` | events and other systems | `- publishes contract.approved: when approved` |
| `## Acceptance tests` | **Given / When / Then, one per rule** | `- AT-4: Given …, when …, then … (BR-3).` |
| `## Out of scope` | what not to build yet | `- Electronic signature` |

## What you can clone

| Software | Fit with 10 minutes |
| --- | --- |
| Asset management | High |
| Contract management | High |
| Task / work management | High |
| Approvals | High |
| Purchasing | High for an MVP |
| Vertical CRM | High for an MVP |
| Equipment maintenance | High for an MVP |
| Inventory | Conditional |
| Manufacturing | Conditional |
| HRM, payroll | Needs proof first |

`check` estimates this for every document (`fit: high | conditional | needs-proof`). You can also clone an app you use today ([clone-app](skills/clone-everything/references/clone-app.md)) or an existing code repository ([clone-repo](skills/clone-everything/references/clone-repo.md)): the agent writes the business document from it first. Clone the workflow and the rules, never another product's code, brand or data.

## CLI

| Command | Does |
| --- | --- |
| `new <file>` | write the business document template |
| `check <doc> [--json]` | READY / NOT READY with line numbers, kit route, fit, size |
| `spec <doc> [--out .clone]` | write `business-spec.json`, `acceptance-tests.md`, `build-report.json` |
| `connect <doc> <doc> …` | check that several apps fit together: events, shared master data |
| `prompt <doc>` | print the prompt for your coding agent |
| `install-skill --project <dir>` | copy the skill to `<dir>/.claude/skills` and `<dir>/.agents/skills` |

<!-- [2026-12-08 12:01 AM Johnny Chu - Chu Hoàng Anh] README-STANDARD — JSR package is not published yet: marked planned -->
Other ways to get the skill: `npx skills add hoanganh8389/clone-everything`. The library (`checkDoc`, `toSpec`, `connect` in [mod.ts](mod.ts): pure functions that run in Node, Deno, Bun and browsers) is planned on JSR as `@opensilk/clone-everything`; it is not published yet, so import it from a clone for now.

## Repository layout

```text
clone-everything/
├── SKILL.md                      the skill, for tools that read the repo root
├── skills/clone-everything/
│   ├── SKILL.md
│   └── references/               understand · business-spec · clone-app · clone-repo · build · verify · connect
├── contracts/                    business-spec · acceptance · build-report JSON Schemas
├── templates/business-doc.md     the template `new` writes
├── examples/                     contract management, equipment maintenance, supply chain (3 apps)
├── benchmarks/                   the 10-app benchmark
├── mod.ts                        library (JSR)
└── cli.ts                        CLI
```

## How it plugs into Open Backend

Clone Everything does not ship its own framework. It reads your document and hands the build to the Open Backend kit that already holds most of the foundation:

| Your document talks about | Kit |
| --- | --- |
| anything else | [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) |
| leads, contacts, inbox, campaigns | [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) |
| invoices, payments, ledger | [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) |
| purchasing, stock, warehouses, production | [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) |

Every time the agent has to build a foundation piece itself, it writes it in the build report. That is how Open Backend Core improves: Clone Everything builds an app, finds a gap in Open Backend, the Core gets better, and the next app is faster. See [benchmarks/](benchmarks/README.md).

## License

[MIT](LICENSE). The Open Backend sources the kits pin (open-silk, open-cake, open-ketoan) have their own licenses (GPL-2.0-or-later); an app that bundles them must comply.

<!-- opensilk:footer:start -->
---

## [KILL SAAS NOW](https://github.com/hoanganh8389/awesome-kill-saas)

**10 minutes. 90% done. If you want.**

Kill one SaaS. Own your business.

- **Own your customers** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Own your sales** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Own your numbers** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Own your technology** — [Open Backend](https://github.com/hoanganh8389/open-backend).

Start with 90% done. Aim for up to 90% fewer AI tokens.

Tools of the campaign: [Clone Everything](https://github.com/hoanganh8389/clone-everything) · [Excel to Anything](https://github.com/hoanganh8389/excel-to-anything) · [Screenshot to Anything](https://github.com/hoanganh8389/screenshot-to-anything) · [HTML to Anything](https://github.com/hoanganh8389/html-to-anything) · [AgentLess](https://github.com/hoanganh8389/agentless-skill).

**[Powered by Open Backend](https://github.com/hoanganh8389/open-backend).**

⭐ [Star Open Backend on GitHub](https://github.com/hoanganh8389/open-backend) · [Report an issue](https://github.com/hoanganh8389/clone-everything/issues) — Built in the open by the Open Backend maintainers.
<!-- opensilk:footer:end -->

<!-- opensilk:contact:start -->
**Contact:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
