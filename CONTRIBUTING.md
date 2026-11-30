# Contributing

The most useful contribution is a **business document**: a real (anonymised) process written in the format of [docs/business-document.md](docs/business-document.md), placed in `examples/`, that `node cli.ts check` reports as READY. Each new example is a candidate for the benchmark.

Code changes:

1. `node --test` passes (Node ≥ 22.18).
2. New finding code or section → a test and a row in `docs/business-document.md`.
3. CHANGELOG entry.
4. No performance claim without a link to a measured run in opensilk-benchmarks.

Do not add real customer names, tax numbers or amounts to examples.
