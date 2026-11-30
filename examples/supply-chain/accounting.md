# App: Accounting intake

## Purpose

Accounting receives goods receipts and supplier invoices from two other apps. This app checks that they match, submits them to the double-entry ledger and tells the other apps when they are booked. It never picks account numbers: the OpenSilk accounting kernel does.

## Users and roles

- Accountant: reviews and submits documents of every branch
- Chief accountant: releases documents put on hold

## Master data

- partner (suppliers)
- item
- branch

## Records

- Intake document: source event id, kind, supplier (partner), branch (branch), amount, status, hold reason
- Match: goods receipt, supplier invoice, difference

## Workflow

- Intake document: received -> matched -> submitted -> booked
- Intake document: received -> on hold [guard: BR-2]
- Intake document: on hold -> matched [action: chief accountant releases it]

## Business rules

- BR-1: Each source event is taken once: a second delivery with the same event id changes nothing.
- BR-2: A supplier invoice whose amount differs from received quantity x order price by more than 1,000 goes on hold.
- BR-3: Matched documents are submitted to the ledger through the accounting intake; the kernel chooses the accounts.
- BR-4: When the ledger confirms a booking, the app publishes ledger.entry.posted.
- BR-5: If the ledger cannot be reached, the submission waits in the outbox and is sent once when the connection is back.

## Reports

- On hold, by supplier and reason
- Booked documents by day

## Integrations

- consumes inventory.receipt.posted from Inventory: create an intake document
- consumes purchase.invoice.recorded from Purchasing: create an intake document and match it
- publishes ledger.entry.posted: when the ledger books a matched document (BR-4)

## Acceptance tests

- AT-1: Given inventory.receipt.posted delivered twice, when both are processed, then one intake document exists and one ledger entry is booked (BR-1).
- AT-2: Given a receipt of 100 at 10,000 and an invoice of 1,005,000, when they are matched, then the invoice is on hold (BR-2).
- AT-3: Given a matched receipt and invoice, when the Accountant submits them, then the ledger shows balanced debits and credits and the app sent no account number (BR-3).
- AT-4: Given a booked document, when the ledger confirms it, then ledger.entry.posted is published with the purchase order number (BR-4).
- AT-5: Given the ledger is down, when a matched document is submitted and the ledger comes back, then exactly one entry is booked (BR-5).

## Out of scope

- Payments to suppliers
- Financial statements (the ledger provides them)
