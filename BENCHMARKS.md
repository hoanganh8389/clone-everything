# Benchmarks

**Status: planned. No result has been measured yet.** "10 minutes" and every token figure in this repo are design targets.

## The 10-app benchmark

Ten business documents, from simple to complex, each built from scratch by Claude Code and by Codex:

1. Task management
2. Approvals
3. Contract management ([examples/contract-management.md](examples/contract-management.md))
4. Asset management
5. Equipment maintenance ([examples/asset-maintenance.md](examples/asset-maintenance.md))
6. Purchasing
7. Vertical CRM
8. Inventory
9. Manufacturing
10. HRM and payroll

For each run we record:

| Measure | How |
| --- | --- |
| Time from document to running app | wall clock, per step |
| Tokens | agent usage report |
| Reuse of OpenSilk Core | foundation pieces reused vs written |
| Business acceptance tests passed | `AT-n` from the document |
| Security and data-integrity defects | review checklist |
| Connects to other apps | master data and sync checks |
| Human interventions | count |

Each foundation piece the agent had to write itself is logged as a gap for OpenSilk Core or a kit.

Results will be published in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) with N ≥ 5 runs per arm before any number is quoted here.
