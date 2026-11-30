/** The business document template written by `clone-everything new`. */
export const BUSINESS_DOC_TEMPLATE: string = `# App: <name of your app>

<!-- One page is enough. Plain words, no code. Delete these comments when done. -->

## Purpose

<!-- Two or three sentences: who uses it and what problem it removes. -->

## Users and roles

- <Role>: <what this role can do>
- <Role>: <what this role can do>

## Master data

<!-- Shared lists OpenSilk already has. Reuse them, do not recreate them. -->
- partner (customers and suppliers)
- employee
- branch

## Records

<!-- One line per thing you keep. Fields after the colon.
     A field pointing to master data: "customer (partner)". -->
- <Record>: <field>, <field> (partner), <field>, <field>

## Workflow

<!-- States of a record, in order. -->
- <Record>: draft -> submitted -> approved -> closed

## Business rules

- BR-1: <a rule the app must enforce>
- BR-2: <another rule>

## Reports

- <report name>: <what it shows, grouped by what>

## Integrations

- <other app or system>: <what is exchanged>

## Acceptance tests

<!-- One test per rule at least. "Given …, when …, then …". -->
- AT-1: Given <state>, when <action>, then <expected result>.
- AT-2: Given <state>, when <action>, then <expected result>.

## Out of scope

- <what NOT to build in this version>
`;
