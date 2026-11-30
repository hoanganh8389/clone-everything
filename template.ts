/**
 * The business document template written by `clone-everything new`.
 * Kept byte-identical to `templates/business-doc.md` (checked by the tests).
 *
 * @module
 */

/** Markdown template of a business document. */
export const BUSINESS_DOC_TEMPLATE: string = `# App: <name of your app>

<!-- One page is enough. Plain words, no code. Delete these comments when done. -->

## Purpose

<!-- Two or three sentences: who uses it and what problem it removes. -->

## Users and roles

<!-- "their own …" = sees only own records; "their branch" = branch scope; otherwise everything. -->
- <Role>: <what this role can do>
- <Role>: <what this role can do>

## Master data

<!-- Shared lists OpenSilk Core already owns. Reference them, never recreate them. -->
- partner (customers and suppliers)
- employee
- branch

## Records

<!-- One line per thing you keep. Fields after the colon.
     A field pointing to master data: "customer (partner)". -->
- <Record>: <field>, <field> (partner), <field>, <field>

## Workflow

<!-- States in order. Optional [guard: BR-n] and [action: …] apply to every step on the line. -->
- <Record>: draft -> submitted
- <Record>: submitted -> approved [guard: BR-1] [action: notify the owner]

## Business rules

- BR-1: <a rule the app must enforce>
- BR-2: <another rule>

## Reports

- <report name>: <what it shows, grouped by what>

## Integrations

<!-- Events between apps go through the OpenSilk outbox / inbox.
     "publishes <event>: …"  "consumes <event> from <app>: …"  "<system>: …" -->
- publishes <app.record.happened>: <when>
- consumes <other.app.event> from <Other app>: <what this app does with it>

## Acceptance tests

<!-- At least one per rule. "Given …, when …, then …". Name the rule it proves: (BR-1). -->
- AT-1: Given <state>, when <action>, then <expected result> (BR-1).
- AT-2: Given <state>, when <action>, then <expected result> (BR-2).

## Out of scope

- <what NOT to build in this version>
`;
