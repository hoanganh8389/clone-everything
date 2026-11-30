# Instructions for AI agents

This repo is **Clone Everything**: a business-document format, a small CLI (`cli.ts`) and an Agent Skill (`skills/clone-everything/SKILL.md`) that turn one business document into an app built on OpenSilk.

## Using it to build an app

Follow [skills/clone-everything/SKILL.md](skills/clone-everything/SKILL.md). In short: `check` → `spec` → plan with the kit in `route.kit` → user approval → business logic only → every acceptance test passes → report measured minutes.

## Working on this repo

- `mod.ts`: pure functions (no I/O). Keep it runnable in Node, Deno, Bun and browsers. Erasable TypeScript only (no enums, namespaces or parameter properties) so Node runs it without a build.
- `cli.ts`: I/O and argument parsing only.
- `template.ts`: the business document template.
- Tests: `node --test` (Node ≥ 22.18). Add a test for every new finding code or section.
- Examples in `examples/` must stay `READY`; the tests check them.
- Claims: "10 minutes" and any token figure are targets until [BENCHMARKS.md](BENCHMARKS.md) links a measured result. Never write speed multipliers, savings percentages stated as fact, or guarantees.
- Release: bump `version` in `jsr.json` and `package.json`, add a CHANGELOG entry. Publishing to JSR runs from `.github/workflows/publish.yml` on a `v*` tag.
