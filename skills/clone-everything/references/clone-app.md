# Cloning an app you can use or read about

The source is an application the user runs today (an old in-house tool, a spreadsheet with macros, a SaaS they use) and they want their own version on OpenSilk. You only have what they show you: screens, exported files, manuals, their explanation.

## Rules

- Clone the **business behaviour** (records, workflow, rules), never the product's code, brand, layout, text or images.
- Use only data the user owns, with their approval. No scraping, no logging into third-party systems on their behalf.

## Turn the app into a business document

Ask, or read from what they give you, and write it into `business-doc.md`:

| Look at | Becomes |
| --- | --- |
| each list / form screen | a record in `## Records`, columns → fields |
| dropdowns of customers, products, staff, branches | `## Master data` references |
| status column, buttons like Submit / Approve / Close | `## Workflow` transitions |
| error messages, disabled buttons, "only managers can…" | `## Business rules` and `## Users and roles` |
| exports, dashboards | `## Reports` |
| emails sent, files imported, other systems | `## Integrations` |
| "when I do X, Y must happen" stories from the user | `## Acceptance tests` with real numbers |
| features nobody uses | `## Out of scope` |

Then `clone-everything check business-doc.md` and continue with step 1. Have the user confirm the rules; behaviour you inferred from a screen is a guess until they do.
