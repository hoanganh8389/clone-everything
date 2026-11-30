# App: Contract Management

## Purpose

A small services company signs 30 to 50 customer contracts a month. Contracts live in shared folders and spreadsheets, renewals are missed and nobody knows which contracts are waiting for approval. This app keeps every contract in one place, routes it for approval and warns before it expires.

## Users and roles

- Sales: creates and edits draft contracts for their own customers
- Manager: approves or rejects contracts above the approval limit
- Admin: manages contract types and sees every contract

## Master data

- partner (customers)
- employee (sales owner)
- branch

## Records

- Contract: number, customer (partner), owner (employee), contract type, start date, end date, value, currency, status
- Contract type: name, approval limit, default duration in months
- Renewal reminder: contract, remind on, sent at

## Workflow

- Contract: draft -> submitted
- Contract: submitted -> approved [guard: BR-3] [action: notify the owner]
- Contract: approved -> active -> expired
- Contract: submitted -> rejected -> draft

## Business rules

- BR-1: Contract number is unique and generated as HD-YYYY-#### when the contract is submitted.
- BR-2: End date must be after start date.
- BR-3: A contract whose value is above the approval limit of its type needs a Manager to approve it; below the limit it is approved on submit.
- BR-4: An approved or active contract cannot be edited; a change is a new amendment contract linked to the original.
- BR-5: A renewal reminder is created 30 days before the end date of every active contract.

## Reports

- Contracts by status: count and total value per status, per branch
- Expiring soon: active contracts ending in the next 60 days, by owner

## Integrations

- Email: send the renewal reminder to the owner

## Acceptance tests

- AT-1: Given a submitted contract in 2026, when the number is generated, then it matches HD-2026-0001 and is unique (BR-1).
- AT-2: Given a draft with end date before start date, when Sales submits it, then the app rejects it with a clear message (BR-2).
- AT-3: Given a contract type with approval limit 100,000,000 and a contract of 150,000,000, when Sales submits it, then its status is submitted and only a Manager can approve it (BR-3).
- AT-4: Given a contract of 50,000,000 under the same type, when Sales submits it, then its status is approved (BR-3).
- AT-5: Given an active contract, when Sales tries to edit its value, then the app refuses and offers to create an amendment (BR-4).
- AT-6: Given an active contract ending on 2026-12-31, when the daily job runs on 2026-12-01, then one renewal reminder exists for it (BR-5).
- AT-7: Given a Sales user, when they open the contract list, then they see only contracts they own.

## Out of scope

- Electronic signature
- Invoicing and payments (send those to an accounting app later)
- Contract templates with clause libraries
