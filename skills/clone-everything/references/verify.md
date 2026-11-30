# Steps 5 and 6: verify, start (2 + 1 minutes)

## Step 5: tests

1. For every item in `.clone/acceptance-tests.md`, write one automated test named `AT-n: <short title>`. Use the numbers from the document.
2. Add a test per rule that has none, named `BR-n: …`, and tell the user it was not in the document.
3. Run the tests. On failure fix the code, not the test. If a test contradicts a rule, ask the user which one is right and update the business document.
4. Run the kit's `verify` (pinned sources unchanged, registry paths, dependencies) and the project's typecheck.

Done means: every `AT-n` passes, nothing skipped.

## Step 6: start

1. Start the app (the kit's README says how; usually Postgres + the app's start command). Write a `docker-compose.yml` with Postgres 16 and the app plus a `.env.example` if the project has none, so the user can run it the same way on a server.
2. Open one screen per record. Create one record and walk it through its workflow.
3. Several apps: run `clone-everything connect <docs…>` and see [connect](connect.md).

## Build report

Fill in `.clone/build-report.json`:

- `agent`, `model`;
- `steps[].minutes`: measured, `null` if you did not measure;
- `tokens` if the agent shows them;
- `acceptance.passed / failed / skipped` by id;
- `reused`: OpenSilk capabilities you used;
- `gaps`: each foundation piece you had to write yourself (`capability`, `what`);
- `interventions`: times the user had to step in.

Then tell the user in a few lines: how long each step took, tests passed, what was reused, what was missing in OpenSilk.
