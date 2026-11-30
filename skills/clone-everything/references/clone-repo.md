# Cloning an existing code repository

The source is a repository the user owns or may legally reuse (an old PHP / .NET / Node app, a Laravel or Django project…). Goal: the same business behaviour on OpenSilk, without carrying over its framework code.

## 1. Read, don't run

Read only what tells you the business:

| Look in | For |
| --- | --- |
| database schema, migrations, models | records and fields |
| foreign keys to customers / products / users / branches | master data references |
| status enums, state columns, `approve()` / `submit()` methods | workflow |
| validation, `if … throw`, service classes | business rules |
| role checks, middleware, policies | roles and data scope |
| jobs, webhooks, queues, API clients | integrations |
| existing tests, fixtures | acceptance tests with real numbers |

Skip: auth, ORM setup, generic CRUD controllers, UI framework code, build config. OpenSilk replaces all of it.

## 2. Write the business document

Write `business-doc.md` from what you found. For every rule and test, note in a comment where it came from (`<!-- from app/Services/OrderService.php:120 -->`). Ask the user to confirm the rules: code often contains dead branches and old bugs that are not business rules.

## 3. Continue with step 1

`clone-everything check business-doc.md`, then the normal flow. The old repository is a reference only; do not copy files from it into the new module. Data migration is a separate, approved task: import through OpenSilk master data and document APIs, never straight into tables.

Check the source's licence first. If it is not the user's own code and the licence forbids reuse, stop and tell them.
