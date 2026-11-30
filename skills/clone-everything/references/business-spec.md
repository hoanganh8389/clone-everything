# Step 2: BusinessSpec and acceptance tests (2 minutes)

```bash
clone-everything spec <doc> --out .clone
```

Writes three files:

- `.clone/business-spec.json`: nine contracts (schema `contracts/business-spec.schema.json`).
- `.clone/acceptance-tests.md`: the checklist of `AT-n` to turn into tests.
- `.clone/build-report.json`: the report you fill in (schema `contracts/build-report.schema.json`).

## The nine contracts

Each contract says which OpenSilk capability implements it (`opensilk` field). **Reference that capability; never redefine a standard the Core already has.**

| Contract | Holds | OpenSilk | You write |
| --- | --- | --- | --- |
| Entity | objects, fields, relations | `module` | the module's tables |
| Master Data | identity, authority, reference | `master-data` | nothing: reference `partner`, `item`, `employee`, `branch`, `warehouse`… by id |
| Document | business documents and lifecycle | `documents` | the document type declaration |
| Workflow | transition, guard, action | `documents` | guards as calls to rule functions |
| Permission | roles, rights, data scope | `authz` | role → permission mapping |
| Business Rule | rules and invariants | app | **pure domain functions, one per `BR-n`** |
| Integration | events, API, inbox / outbox | `sync`, `actions-api` | event payloads, handlers |
| Acceptance | acceptance criteria | app | one automated test per `AT-n` |
| Traceability | link back to the document | app | `BR-n` / `AT-n` ids in code and test names |
| (Reports) | lists and totals | `actions-api` list queries | the query |

Capability status comes from the kit's `opensilk.json` (`available`, `partial`, `planned`). Read it; do not assume.

## Show the user

Before writing code, show in plain words:

1. Records and their fields; which fields are references to master data.
2. Each workflow as `a → b → c`, with guards.
3. Roles and their data scope (`own`, `branch`, `all`).
4. Rules `BR-n` and the tests `AT-n` that prove them.
5. Events published and consumed.
6. The kit (`route.kit`) and what is reused vs written.

Wait for approval. Changes go into the business document first, then `spec` again, so the document stays the source of truth.
