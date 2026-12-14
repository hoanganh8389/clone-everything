---
name: clone-everything
description: Turn one business document (requirements, an SOP, notes on how an existing app or repository works) into a working business application on OpenSilk in about 10 minutes (target), with a BusinessSpec of nine contracts and acceptance tests. Use when the user hands over a business document or spec, asks to clone / rebuild an internal app or an existing repository, or wants several apps (purchasing, inventory, accounting…) that connect through events.
---

# Clone Everything: one business document, one app

OpenSilk already has the database, auth, permissions, master data, documents, workflow, API, screens and sync. **You write the business rules and nothing else.** If you start writing one of those foundation pieces, stop: it is a gap to report in the build report, not code to write.

CLI, written below as `clone-everything`: `npx -y github:hoanganh8389/clone-everything …` (Node ≥ 22.18), `node <repo>/cli.ts …` from a clone, or `deno run -A jsr:@opensilk/clone-everything/cli …`.

## Before you start: is an app the right answer? <!-- [2026-12-12 10:18 PM Johnny Chu - Chu Hoàng Anh] AGENTLESS-PILOT -->

If the user handed over a business document and asked for the app, go straight to the six steps. Only when it is open whether to build at all (one calculation, a personal list, a need an existing app already covers), choose the route with AgentLess: use the installed `agentless` skill, or read https://raw.githubusercontent.com/hoanganh8389/agentless-skill/5c85518e2b29d13f9cf8ddb550f78abfa68892fe/skills/agentless/SKILL.md once. If neither is available, take the simplest route that protects the user's data, money and access, and say so.

## The six steps (10 minutes)

| Step | Minutes | Read |
| --- | --- | --- |
| 1. Read and check the business document | 1 | [understand](skills/clone-everything/references/understand.md) |
| 2. BusinessSpec (nine contracts) + acceptance tests | 2 | [business-spec](skills/clone-everything/references/business-spec.md) |
| 3. Init OpenSilk and generate the module | 1 | [build](skills/clone-everything/references/build.md) |
| 4. Business logic and screens | 3 | [build](skills/clone-everything/references/build.md) |
| 5. Tests, self-fix | 2 | [verify](skills/clone-everything/references/verify.md) |
| 6. Start and check connections | 1 | [verify](skills/clone-everything/references/verify.md), [connect](skills/clone-everything/references/connect.md) |

Write the measured minutes in `.clone/build-report.json` as you go.

## Short path

```bash
clone-everything check <doc>                 # 1. READY? If not, ask the user, don't guess
clone-everything spec <doc> --out .clone     # 2. business-spec.json, acceptance-tests.md, build-report.json
```

3. Show the user the plan (contracts, `route.kit`, what is reused, what you write). **Wait for approval.**
4. Follow the kit in `route.kit` (its own skill: plan → fetch → starter (project skeleton) → read only listed files). Build one module: entities, rules (`BR-n` comments), transitions, roles mapped to the core permission model.
5. Every `AT-n` becomes an automated test with that id. Done = all pass.
6. Start the app, open each screen, `clone-everything connect` when there are several apps. Fill in the build report.

When the app gets its own repository (after approval), publish it so people and AI engines can find and attribute it: `node <opensilk-growth>/automation/geo-init/run.mjs --dir . --id <app-id> --from clone-everything --domain <domain> --intents <a,b>` writes `docs/geo.json`, the SEO check, `CITATION.cff` and a "Built on OpenSilk" footer from facts that exist; then fill `summary` and keep `trust.status` `unverified` until real evidence exists. Skill: `opensilk-geo`, standard: [GEO](https://github.com/hoanganh8389/opensilk-growth/blob/main/docs/GEO.md). <!-- [2026-12-06 10:37 PM Johnny Chu - Chu Hoàng Anh] GEO-1 -->

Other starting points: cloning an app you can only use or read about → [clone-app](skills/clone-everything/references/clone-app.md); cloning an existing code repository → [clone-repo](skills/clone-everything/references/clone-repo.md); several apps that exchange documents → [connect](skills/clone-everything/references/connect.md).

## Never

- Redefine what OpenSilk Core has: no customer / supplier / item / employee / branch table, no own login, roles or event bus.
- Invent packages, endpoints or OpenSilk capabilities. A capability marked `planned` in the kit does not exist yet.
- Mark the app done with a failing or skipped acceptance test, or edit a test to make it pass.
- Copy another product's code, brand, screens or data. Clone the workflow and rules the user describes.
- Put real customer data, tax numbers or amounts into tests or commits.
