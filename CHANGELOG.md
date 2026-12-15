# Changelog

## Unreleased

- Skill: the pinned AgentLess commit is now v0.1.1 (`94f4d4b`), which adds how to read business rules written as Silk Threads. The normal workflow is unchanged. <!-- [2026-12-15 04:14 PM Johnny Chu - Chu Hoàng Anh] MAT-14 ON-06 -->
- SKILL, build step 3: after `fetch`, the kit's `starter` command adds the project skeleton (canon, architecture, domain model, capability map, acceptance, contributing). The confirmed business document is kept as `docs/BUSINESS-SPEC.md`. <!-- [2026-12-13 02:57 AM Johnny Chu - Chu Hoàng Anh] BAS-12 -->
- SKILL: the pinned AgentLess commit is now experimental.3, which suggests an existing app before code for common business needs. <!-- [2026-12-12 10:56 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS-PIN -->
- SKILL: when it is open whether to build at all, the route is chosen with the [AgentLess](https://github.com/hoanganh8389/agentless-skill) skill at a pinned commit, with a built-in fallback. A request with a business document still goes straight to the six steps. <!-- [2026-12-12 10:18 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS-PILOT -->
- GEO <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 -->: `docs/geo.json`, `CITATION.cff`, AGENTS.md "Publishing (GEO)"; the skill tells the agent to publish a new app repo with `geo-init` (OpenSilk GEO standard, opensilk-growth). README blocks regenerated (scoreboard).
- Installable from GitHub with npm: `npx -y github:hoanganh8389/clone-everything check <doc>`, and importable as a library (`import { checkDoc, toSpec } from "clone-everything"`). A zero-dependency build (`scripts/build.mjs`, Node's own type stripping) writes `dist/` on install, because Node does not run `.ts` files inside `node_modules`.
- `install-skill` finds its files from `dist/` too; the CLI is detected as the entry point through npm's bin symlinks.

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
