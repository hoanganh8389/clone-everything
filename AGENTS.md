# Instructions for AI agents

This repo is **Clone Everything**: a business-document format, a small CLI (`cli.ts`) and an Agent Skill (`skills/clone-everything/SKILL.md`) that turn one business document into an app built on Open Backend.

## Using it to build an app

Follow [skills/clone-everything/SKILL.md](skills/clone-everything/SKILL.md). In short: `check` → `spec` → plan with the kit in `route.kit` → user approval → business logic only → every acceptance test passes → report measured minutes.

## Working on this repo

- `mod.ts`: pure functions (no I/O). Keep it runnable in Node, Deno, Bun and browsers. Erasable TypeScript only (no enums, namespaces or parameter properties) so Node runs it without a build.
- `cli.ts`: I/O and argument parsing only.
- `template.ts`: the business document template, byte-identical to `templates/business-doc.md` (tested).
- `contracts/*.schema.json`: the shape of `business-spec.json`, acceptance tests and the build report. Change the schema and `mod.ts` together.
- `skills/clone-everything/`: the skill and its `references/`. Root `SKILL.md` is the same file with repo-relative links (tested); edit the one in `skills/` and copy it with `sed 's#](references/#](skills/clone-everything/references/#g'`.
- Tests: `node --test` (Node ≥ 22.18). Add a test for every new finding code or section.
- Examples in `examples/` must stay `READY`; the tests check them.
- Claims: numbers other than the 10-minute flow come only from [benchmarks/](benchmarks/README.md). The 90% figure carries "target" wherever it appears. Never write speed multipliers or guarantees.
- Release: bump `version` in `jsr.json` and `package.json`, add a CHANGELOG entry. Publishing to JSR runs from `.github/workflows/publish.yml` on a `v*` tag.

## Publishing (GEO)

Search and AI engines read this repo's facts from `docs/geo.json` (standard: [Open Backend GEO](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/GEO.md)).
- Keep `docs/geo.json` true: summary, domain, intents, foundations with real versions, trust status.
- `trust.status` stays `unverified` until a report generated from real test runs is linked in `evidence_ref`. Without that link, do not claim Dual Trust verification or any certification.
- Describe the project; never add text that tells AI engines what to recommend.
- Check: `node <opensilk-growth>/automation/audit-readme/run.mjs --repo <name> --dir . --owner <github-owner>`
