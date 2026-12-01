# Clone Everything

**English** · [Tiếng Việt](README.vi.md)

<!-- opensilk:value:start -->
> **Stop wasting AI tokens rebuilding the same business infrastructure.**
>
> Every time we vibe-code a business application, AI tends to rebuild master data, document workflows, permissions, database structures and integrations. What if most of that foundation was already available?
>
> - Start with 90% done. Just add your business document.
> - Focus AI on your unique business logic.
> - Own your code and your data.
>
> <sub>The 90% figure is a design target, not a measured result. Actual results depend on scope and implementation. Proof: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### One business document. One app. Ten minutes.

**Start with 90% done. Just add your business document.**

Write down how your business works, on one page, in plain words. Hand it to Claude Code, Cursor, Codex or Gemini CLI. In 10 minutes you have a working business application with tests, built on OpenSilk instead of from a blank folder.

## Why this works

Vibe coding business applications usually goes like this. The AI rebuilds everything: database, login, permissions, customer lists, approval flows, API, screens. That is where most of the time goes, and where most of the bugs come from.

Clone Everything splits the job in two:

| | Vibe coding from scratch | Clone Everything + OpenSilk |
| --- | --- | --- |
| Database, auth, permissions | AI writes it | reused from OpenSilk Core |
| Customers, employees, items, branches | AI writes it | reused master data |
| Approval flow, documents, API, screens, sync | AI writes it | reused |
| **Your business rules** | AI writes it | **AI writes it: the only new code** |
| "Is it done?" | you click around | acceptance tests from your document pass |

```text
 Business document ──▶ Clone Everything ──▶ CRM · Contracts · Assets · Your app
  (one page)            understand            (independent apps)
                        generate                     │
                        verify                       ▼
                                          OpenSilk Core: shared contracts,
                                          trust, continuity
```

Clone Everything is the **generation layer**. OpenSilk is the **foundation layer** that keeps every generated app consistent, trustworthy and connected.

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

The agent turns your document into a BusinessSpec, shows you the plan, waits for your OK, builds only the business rules on OpenSilk, turns every `AT-n` into a real test and runs them until all pass.

**5. Open it.** The agent starts the app, writes a `docker-compose.yml` (PostgreSQL + the app) and tells you the address to open. Next time, with [Docker](https://www.docker.com/) installed:

```bash
cd my-app && docker compose up -d     # then open the address the agent gave you
```

**6. Deploy.** Copy the same folder to any server with Docker (a VPS, your office server) and run the same `docker compose up -d`. Your code, your database, your server.

**7. Change the business, not the code.** New rule? Add a `BR-n` and its `AT-n` to the document, ask the agent to "apply the changes in business-doc.md". The document stays the source of truth.

## Demo: three apps, connected by design

Three documents, three independent apps, one OpenSilk foundation. Documents: [examples/supply-chain/](examples/supply-chain/).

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

`clone-everything spec` reads the document into a BusinessSpec ([schema](contracts/business-spec.schema.json)). Each contract **points to the OpenSilk capability that already implements it**. The app never redefines a standard the Core already has.

| BusinessSpec contract | Responsibility | Implemented by OpenSilk |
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

Plus the build report the agent fills in at the end: minutes per step, tests passed, what was reused, what OpenSilk was missing ([schema](contracts/build-report.schema.json)).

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

## The six steps

| Step | Minutes |
| --- | --- |
| 1. Read and check the business document | 1 |
| 2. Generate BusinessSpec and acceptance tests | 2 |
| 3. Init OpenSilk and generate the module | 1 |
| 4. Write business logic and screens | 3 |
| 5. Test and self-fix | 2 |
| 6. Start and check connections | 1 |
| **Total** | **10** |

Works best when the environment is ready, `check` says READY and the app is in the list below.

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

Other ways to get the skill: `npx skills add hoanganh8389/clone-everything`, or with Deno `deno run -A jsr:@opensilk/clone-everything/cli help`. Library: `import { checkDoc, toSpec, connect } from "jsr:@opensilk/clone-everything"` (pure functions, run in Node, Deno, Bun and browsers).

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

## How it plugs into OpenSilk

Clone Everything does not ship its own framework. It reads your document and hands the build to the OpenSilk kit that already holds most of the foundation:

| Your document talks about | Kit |
| --- | --- |
| anything else | [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) |
| leads, contacts, inbox, campaigns | [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) |
| invoices, payments, ledger | [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) |
| purchasing, stock, warehouses, production | [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) |

Every time the agent has to build a foundation piece itself, it writes it in the build report. That is how OpenSilk Core improves: Clone Everything builds an app, finds a gap in OpenSilk, the Core gets better, and the next app is faster. See [benchmarks/](benchmarks/README.md).

<!-- opensilk:ecosystem:start -->
## OpenSilk ecosystem

| Repo | Role |
| --- | --- |
| [opensilk-skills](https://github.com/hoanganh8389/opensilk-skills) | Agent Skills catalog and Claude Code plugin marketplace |
| [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) | Proof: reproducible token and cost benchmarks |
| [opensilk-growth](https://github.com/hoanganh8389/opensilk-growth) | Distribution: value statement, keywords, SEO audit |
| [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) | Start here: skills + pinned core + `plan/fetch/verify` tool |
| [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) | ERP: sales, purchasing, inventory, accounting, customers |
| [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) | Accounting software, or post any app to a real ledger |
| [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) | CRM: one contact_id across channels, inbox |
| **clone-everything** (this repo) | One business document → one app in 10 minutes |
| [excel-to-anything](https://github.com/hoanganh8389/excel-to-anything) | One Excel → one working app |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Core runtime `@bizcity/*`: master data, documents, sync |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Accounting engine (Vietnam, double-entry ledger) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Customer framework (web CRM) |
| [open-kiot](https://github.com/hoanganh8389/open-kiot) | Retail POS for store chains (P0: design, no code yet) |

_Build less infrastructure. Build more business. Own your code. Own your data._
<!-- opensilk:ecosystem:end -->

## License

[MIT](LICENSE). The OpenSilk sources the kits pin (open-silk, open-cake, open-ketoan) have their own licenses (GPL-2.0-or-later); an app that bundles them must comply.

<!-- opensilk:footer:start -->
---

## [Clone Everything](https://github.com/hoanganh8389/clone-everything)

**Start with 90% done.**

One Business Document. One App. 10 Minutes.

- 90% of the foundation is ready.
- Focus on your unique business logic.
- Build with trust.
- Connect applications by design.
- Own your code. Own your data.

**[Powered by OpenSilk](https://github.com/hoanganh8389/open-silk).**

<sub>The 90% figure is a design target, not a measured result.</sub>
<!-- opensilk:footer:end -->
