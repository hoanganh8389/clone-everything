# Step 1: understand the business document (1 minute)

```bash
clone-everything check <doc>
```

## READY

Read the summary line: records, transitions, rules, integrations, tests, `route` and `fit`. Go to step 2.

## NOT READY

Each error names a section and a line. Turn them into questions for the user in plain words, for example:

| Finding | Ask |
| --- | --- |
| `CE-SECTION` roles | "Who uses this app, and what can each of them do?" |
| `CE-RULES` | "What must the app refuse or calculate? Give me the rules as one sentence each." |
| `CE-TESTS` | "For each rule, give me one example with numbers: starting from …, when …, the result is …" |
| `CE-PLACEHOLDER` | "These parts of the template are still empty: …" |
| `CE-GUARD` | "The workflow uses BR-n but there is no such rule. Which rule decides this step?" |

Never fill a gap with your own guess about the business. A wrong rule costs more than a question.

## Warnings

Mention them in one line each. Continue unless the user wants to fix them.

- `CE-MASTER`: the document defines a table OpenSilk already owns (customers, items, employees…). Propose moving it to `## Master data`.
- `CE-COVERAGE`: fewer tests than rules. Offer to draft the missing tests and get them confirmed.
- `CE-GWT`: a test without Given / When / Then. Offer a rewrite.

## No document yet

`clone-everything new business-doc.md`, then fill it in with the user one section at a time: purpose, roles, records, rules, tests. Workflow, integrations and reports can come later.

## Fit

- `high`: proceed.
- `conditional` (inventory, manufacturing, many integrations): propose the smallest MVP that passes the tests.
- `needs-proof` (payroll, tax rates, costing outside the accounting kit): tell the user these rules need expert-checked test data and are outside the 10-minute flow. Build the rest first.
