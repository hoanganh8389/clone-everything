---
name: clone-everything
description: Turn one business document (requirements, a process description, or notes on how an existing in-house tool works) into a working business application on OpenSilk, with a BusinessSpec and acceptance tests, aiming for about 10 minutes. Use when the user hands over a business document, spec, SOP or description of software they want rebuilt, or asks to "clone" an internal app such as contracts, assets, maintenance, approvals, tasks, purchasing or a vertical CRM.
---

# Clone Everything: one business document, one app

You build the **business logic only**. Database, authentication, permissions, master data, documents, workflow, API, screens and sync come from OpenSilk through the kit chosen in step 2. If you catch yourself writing one of those from scratch, stop and say so: it is a gap to report, not code to write.

The CLI below is written as `clone-everything`. Run it as `node <repo>/cli.ts` from a clone (Node ≥ 22.18) or `deno run -A jsr:@opensilk/clone-everything/cli`. Every command prints plain text, or JSON with `--json`.

## Time budget (design target, not a measured result)

| Step | Target |
| --- | --- |
| 1. Read and check the document | 1 min |
| 2. BusinessSpec + acceptance tests | 2 min |
| 3. Init OpenSilk and generate the module | 1 min |
| 4. Business logic and screens | 3 min |
| 5. Tests, fix | 2 min |
| 6. Start and check connections | 1 min |

Record the real minutes for each step and report them. Never claim the 10 minutes were met unless you measured it.

## 1. Check the document (no writes)

```bash
clone-everything check <doc>
```

`NOT READY` → show the user the errors in plain words and ask the missing questions. Do not guess rules or expected results. Warnings (`CE-GWT`, `CE-COVERAGE`, `CE-MASTER`, `CE-SCOPE`) → mention them, continue only if the user agrees.

If the user gave no document, run `clone-everything new business-doc.md` and help them fill it in, one section at a time.

Rebuilding an existing tool: describe its **workflow and rules** in the document. Do not copy its code, screens, brand or data; only the user's own data, with their approval.

## 2. BusinessSpec and acceptance tests

```bash
clone-everything spec <doc> --out .clone
```

Read `.clone/business-spec.json`: `route.kit` is the OpenSilk kit to use, `fit.level` is `high`, `conditional` or `needs-proof`.

- `needs-proof` (payroll, tax, costing): tell the user this is outside the 10-minute target and needs expert-checked test data. Build an MVP without those rules unless they insist.
- `conditional`: propose the smallest MVP that passes the acceptance tests.

Show the user: records, workflows, rules, acceptance tests, the kit, what you will reuse and what you will write. **Wait for approval.**

## 3. Init OpenSilk

Follow the kit named in `route.kit` (its own skill does the work): `plan` → approval → `fetch` → read only the files the plan lists. Kits:

- `opensilk-agent-kit`: any business app on the core.
- `opensilk-crm-kit`: customers, inbox, pipeline.
- `opensilk-accounting-kit`: anything that reaches a ledger.
- `opensilk-erp-kit`: orders, stock, purchasing.

Master data in `masterData` (partner, employee, item, branch…) is **reused**, never a new table. Fields marked `(partner)` etc. are references to it.

## 4. Business logic and screens

- One module for the app. Records → tables owned by the module; workflows → the core document / state machine; rules → domain functions with no I/O, each tagged with its `BR-n` in a comment.
- Screens: list, form and detail from the core UI kit. No custom design system.
- Permissions: one role per entry in `roles`, mapped to the core permission model.

## 5. Tests

Turn every item in `.clone/acceptance-tests.md` into an automated test named after its `AT-n`. Done means **all pass**. Fix code, not tests; if a test contradicts a rule, ask the user.

## 6. Start and report

Run the kit's `verify`, start the app, open one screen per record. Report:

- minutes per step (measured),
- acceptance tests passed / failed,
- what you reused from OpenSilk,
- what you had to build that OpenSilk did not have (feed this back to the kit as an issue),
- times the user had to step in.

## Never

Invent packages, endpoints or OpenSilk capabilities; recreate master data, auth or permissions; mark the app done with a failing or skipped acceptance test; claim time or token savings without a measured, comparable run; copy another product's code, brand or proprietary data.
