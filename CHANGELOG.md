# Changelog

## 0.2.0 — 2026-12-01

- BusinessSpec `clone_everything_spec@2`: nine contracts (Entity, Master Data, Document, Workflow, Permission, Business Rule, Integration, Acceptance, Traceability), each naming the OpenSilk capability that implements it.
- JSON Schemas in `contracts/`: business-spec, acceptance, build-report.
- Workflow guards and actions (`[guard: BR-n] [action: …]`), role data scope, events published / consumed, rule links in tests, line numbers in every finding.
- `spec` also writes `build-report.json`; new `connect` command checks several apps together.
- Skill split into `references/` (understand, business-spec, clone-app, clone-repo, build, verify, connect); root `SKILL.md`.
- Supply-chain demo: purchasing, inventory, accounting documents connected by events.
- `templates/business-doc.md`, `benchmarks/` (10-app plan).
- Kit routing scores keywords instead of taking the first match.

## 0.1.0 — 2026-11-30

- Business document format (English and Vietnamese section names) and template.
- CLI: `new`, `check`, `spec`, `prompt`, `install-skill`.
- Library on JSR: `checkDoc`, `toSpec`, `acceptanceChecklist`, `route`, `fit`.
- Agent Skill `clone-everything`.
- Examples: contract management, equipment maintenance.
