# Clone Everything

**English** · [Tiếng Việt](README.vi.md)

<!-- opensilk:value:start -->
> **Stop wasting AI tokens rebuilding the same business infrastructure.**
>
> Every time we vibe-code a business application, AI tends to rebuild master data, document workflows, permissions, database structures and integrations. What if most of that foundation was already available?
>
> - Start with 90% of the common foundation ready.
> - Reduce AI token consumption by up to 90%.
> - Focus AI on your unique business logic.
> - Own your code and your data.
>
> <sub>The 90% figures are design targets, not measured results. Actual results depend on scope and implementation. Proof: [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).</sub>
<!-- opensilk:value:end -->

### One business document. One app. Ten minutes.

Write down how your business works, on one page, in plain words. Hand it to Claude Code, Cursor, Codex or Gemini CLI. Get a working business application with tests, built on a shared foundation instead of from a blank folder.

> **10 minutes is a design target, not a measured result.** It assumes a prepared environment, a clear document, and an app inside the supported scope (see [What you can clone](#what-you-can-clone)). We are measuring it in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks); see [BENCHMARKS.md](BENCHMARKS.md).

## Why this works

Vibe coding business applications usually goes like this. The AI rebuilds everything: database, login, permissions, customer lists, approval flows, API, screens. That is where most of the time and tokens go, and where most of the bugs come from.

Clone Everything splits the job in two:

| | Vibe coding from scratch | Clone Everything + OpenSilk |
| --- | --- | --- |
| Database, auth, permissions | AI writes it | reused from OpenSilk Core |
| Customers, employees, items, branches | AI writes it | reused master data |
| Approval flow, documents, API, screens | AI writes it | reused |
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

## Quick start

Requires Node ≥ 22.18 (or Deno 2) and git.

**1. Get the tool and the skill**

```bash
git clone https://github.com/hoanganh8389/clone-everything.git
cd clone-everything
node cli.ts install-skill --project ../my-app     # your agent in my-app now has the skill
```

Using the skills CLI instead: `npx skills add hoanganh8389/clone-everything`.
Using Deno: `deno run -A jsr:@opensilk/clone-everything/cli help`.

**2. Write your business document**

```bash
node cli.ts new ../my-app/business-doc.md
```

Fill in the template. A finished example: [examples/contract-management.md](examples/contract-management.md).

**3. Check it**

```bash
node cli.ts check ../my-app/business-doc.md
```

```text
Contract Management: READY
  route  opensilk-agent-kit (general business app on the OpenSilk core)
  fit    high: records, workflow and rules fit the shared foundation
  size   3 records, 5 rules, 7 acceptance tests
```

`NOT READY` tells you exactly what is missing. Fix the document, not the code: a vague document is the main reason a 10-minute build turns into an hour.

**4. Ask your agent**

Open `my-app` in your coding agent and paste:

```text
Build the app in business-doc.md with the clone-everything skill.
Plan first and wait for my approval. Reuse OpenSilk for everything except
the business rules. Done = every acceptance test passes.
```

`node cli.ts prompt ../my-app/business-doc.md` prints a longer prompt tailored to your document.

The agent then checks the document, writes `.clone/business-spec.json` and `.clone/acceptance-tests.md`, picks the right OpenSilk kit, shows you a plan, builds only the business logic, turns every acceptance test into a real test, and reports the minutes it took per step.

## The business document

One Markdown page with these sections. Bold ones are required.

| Section | Write | Example |
| --- | --- | --- |
| `# App: <name>` | **the title** | `# App: Contract Management` |
| `## Purpose` | **who uses it, what problem it removes** | 2–3 sentences |
| `## Users and roles` | **one line per role** | `- Manager: approves contracts above the limit` |
| `## Master data` | shared lists you reuse | `- partner (customers)` |
| `## Records` | **one line per thing you keep, fields after the colon** | `- Contract: number, customer (partner), value` |
| `## Workflow` | states in order | `- Contract: draft -> submitted -> approved` |
| `## Business rules` | **numbered rules** | `- BR-3: above the limit needs a Manager` |
| `## Reports` | what to see, grouped by what | `- Expiring soon, by owner` |
| `## Integrations` | other systems | `- Email: renewal reminder` |
| `## Acceptance tests` | **Given / When / Then, at least one per rule** | `- AT-4: Given …, when …, then …` |
| `## Out of scope` | what not to build yet | `- Electronic signature` |

Tips:

- **Acceptance tests are the contract.** The agent stops when they pass. Write the numbers you expect, not "it works".
- Mark references to shared lists: `customer (partner)`, `owner (employee)`. The agent reuses them instead of creating a second customer table.
- Rebuilding an old in-house tool? Describe its workflow and rules, not its screens. Don't copy another product's code, brand or data.
- Section names in Vietnamese work too (`## Mục đích`, `## Quy tắc nghiệp vụ`, `## Nghiệm thu`…).

## The six steps and the time budget

Design budget, not a benchmark:

| Step | Target |
| --- | --- |
| 1. Read and check the business document | 1 min |
| 2. Generate BusinessSpec and acceptance tests | 2 min |
| 3. Init OpenSilk and generate the module | 1 min |
| 4. Write business logic and screens | 3 min |
| 5. Test and self-fix | 2 min |
| 6. Start and check connections | 1 min |
| **Total target** | **10 min** |

Conditions: the environment is ready, the document is complete (`check` says READY), the domain is in scope, and no complex sign-off is needed along the way.

## What you can clone

`check` estimates the fit for every document (`fit: high | conditional | needs-proof`).

| Software | Fit with the 10-minute target |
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
| Tax, inventory costing | Needs proof first |

"Needs proof" means the rules change by law or must reconcile with a ledger; the agent builds an MVP without them and tells you so.

## CLI

| Command | Does |
| --- | --- |
| `new <file>` | write the business document template |
| `check <doc> [--json]` | READY / NOT READY, findings, kit route, fit, size |
| `spec <doc> [--out .clone]` | write `business-spec.json` and `acceptance-tests.md` |
| `prompt <doc>` | print the prompt for your coding agent |
| `install-skill --project <dir>` | copy the skill to `<dir>/.claude/skills` and `<dir>/.agents/skills` |

Library (JSR): `import { checkDoc, toSpec } from "jsr:@opensilk/clone-everything"`. Pure functions, no I/O, run in Node, Deno, Bun and browsers.

## How it plugs into OpenSilk

Clone Everything does not ship its own framework. It reads your document and hands the build to the OpenSilk kit that already holds most of the foundation:

| Your document talks about | Kit |
| --- | --- |
| anything else | [opensilk-agent-kit](https://github.com/hoanganh8389/opensilk-agent-kit) |
| leads, contacts, inbox, campaigns | [opensilk-crm-kit](https://github.com/hoanganh8389/opensilk-crm-kit) |
| invoices, payments, ledger, tax | [opensilk-accounting-kit](https://github.com/hoanganh8389/opensilk-accounting-kit) |
| stock, warehouses, orders, production | [opensilk-erp-kit](https://github.com/hoanganh8389/opensilk-erp-kit) |

Every time the agent has to build a foundation piece itself, it reports it. That report is how OpenSilk Core improves: Clone Everything builds an app → finds a gap in OpenSilk → the core gets better → the next app is faster.

## Status

Early (v0.1). Shipped: the document format, `new / check / spec / prompt / install-skill`, the Agent Skill, two example documents. Planned: the 10-app benchmark ([BENCHMARKS.md](BENCHMARKS.md)), a `report` command that records minutes and tokens per step.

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
| **clone-everything** (this repo) | One business document → one app (10-minute target) |
| [open-silk](https://github.com/hoanganh8389/open-silk) | Core runtime `@bizcity/*`: master data, documents, sync |
| [open-ketoan](https://github.com/hoanganh8389/open-ketoan) | Accounting engine (Vietnam, double-entry ledger) |
| [open-cake](https://github.com/hoanganh8389/open-cake) | Customer framework (web CRM) |

_Build less infrastructure. Build more business. Own your code. Own your data._
<!-- opensilk:ecosystem:end -->

## License

[MIT](LICENSE). The OpenSilk sources the kits pin (open-silk, open-cake, open-ketoan) have their own licenses (GPL-2.0-or-later); an app that bundles them must comply.
