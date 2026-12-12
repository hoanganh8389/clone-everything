# Steps 3 and 4: init OpenSilk, build the business logic (1 + 3 minutes)

## Step 3: init

Open the kit named in `route.kit` of `.clone/business-spec.json` and follow its own skill:

```bash
node <kit>/tools/opensilk.mjs install-skill --project <app>
node <kit>/tools/opensilk.mjs plan --project <app> --need <needs>
# show the plan, wait for approval
node <kit>/tools/opensilk.mjs fetch --project <app>
```

Then give the app its project skeleton <!-- [2026-12-13 02:57 AM Johnny Chu - Chu Hoàng Anh] BAS-12 -->. Save the confirmed business document as `<app>/docs/BUSINESS-SPEC.md` first, so the skeleton does not add an empty one:

```bash
node <kit>/tools/opensilk.mjs starter --project <app> --need <needs> --dry-run   # show the list
node <kit>/tools/opensilk.mjs starter --project <app> --need <needs>             # never overwrites a file
```

It adds the canon, architecture rules, domain model, capability map, acceptance record, `CONTRIBUTING.md` and agent instructions. Decide each row of `docs/CAPABILITY-MAP.md` (reuse, adapt or write) before writing code. In `docs/ACCEPTANCE.md`, keep the `AT-n` ids of `.clone/acceptance-tests.md`; do not number them again.

Read the sources' `AGENTS.md`, then only the files the plan lists. Generate one module for the app with the core's module generator or the kit's starter (the kit says which). Name it after the app.

## Step 4: map each contract

| Contract | Build |
| --- | --- |
| Entity | module tables for the app's own records only. A field with `ref` is a foreign id to OpenSilk master data, never a copy of its name or code. |
| Master Data | nothing new. Reference by id; read through the core master-data API. |
| Document | declare each record with a lifecycle as a core document type. |
| Workflow | one action per transition (`submit`, `approve`…). The guard calls the rule function named in `[guard: BR-n]`; the action runs after the state change. |
| Permission | one role per `roles` entry. `own` / `branch` / `all` scopes map to the core permission scopes. |
| Business Rule | `domain/` pure functions, no database, no HTTP. One function per `BR-n`, with `// BR-n` above it. |
| Integration | `publish` → write the event to the core outbox in the same transaction as the state change. `consume` → an inbox handler that is idempotent on the event id. REST → core actions. |
| Reports | core list queries; no hand-written SQL dashboards unless the kit has none. |

Screens: list, form and detail from the core web shell. No custom design system, no extra UI library.

## Stop and report instead of building

- The kit marks a capability `planned` and the app needs it: tell the user, offer a local stub behind an interface, log it in `gaps`.
- A rule needs money posted to a ledger and the kit is not the accounting kit: send that part through opensilk-accounting-kit; never compute balances in the app.
