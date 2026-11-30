# Benchmarks

Status: planned, nothing measured yet. Results will be published in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

## The 10-app benchmark

Ten business documents, from simple to complex. Each one is built from scratch by Claude Code and by Codex, from the document alone, following the clone-everything skill. The list and the documents that already exist: [apps.json](apps.json).

| # | App | Document |
| --- | --- | --- |
| 1 | Task management | planned |
| 2 | Approvals | planned |
| 3 | Contract management | [examples/contract-management.md](../examples/contract-management.md) |
| 4 | Asset management | planned |
| 5 | Equipment maintenance | [examples/asset-maintenance.md](../examples/asset-maintenance.md) |
| 6 | Purchasing | [examples/supply-chain/purchasing.md](../examples/supply-chain/purchasing.md) |
| 7 | Inventory | [examples/supply-chain/inventory.md](../examples/supply-chain/inventory.md) |
| 8 | Accounting intake | [examples/supply-chain/accounting.md](../examples/supply-chain/accounting.md) |
| 9 | Vertical CRM | planned |
| 10 | HRM and payroll | planned |

## What every run records

The agent's `.clone/build-report.json` ([schema](../contracts/build-report.schema.json)):

| Measure | Field |
| --- | --- |
| Time from document to running app, per step | `steps[].minutes` |
| Tokens | `tokens` |
| Reuse of OpenSilk Core | `reused` |
| Business acceptance tests passed | `acceptance` |
| Foundation pieces the agent had to write | `gaps` |
| Human interventions | `interventions` |

Plus, checked by a reviewer: security and data-integrity defects, and whether the app connects to the others (`clone-everything connect`).

## The loop

Every entry in `gaps` is an issue for OpenSilk Core or a kit. Clone Everything builds an app → finds what OpenSilk is missing → the Core gets better → the next app is faster.
