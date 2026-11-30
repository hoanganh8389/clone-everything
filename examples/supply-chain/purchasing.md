# App: Purchasing

## Purpose

The purchasing team of a retail company orders goods from about 40 suppliers. Orders are emailed from spreadsheets, so the warehouse does not know what is coming and accounting chases paper invoices. This app creates purchase orders, gets them approved, sends them to the warehouse and records supplier invoices.

## Users and roles

- Buyer: creates and edits their own purchase orders, records supplier invoices
- Purchasing manager: approves purchase orders of their branch
- Accountant: reads every purchase order and invoice

## Master data

- partner (suppliers)
- item
- branch
- warehouse
- employee (buyer)

## Records

- Purchase order: number, supplier (partner), branch (branch), warehouse (warehouse), buyer (employee), order date, expected date, status
- Purchase order line: purchase order, item (item), quantity, unit price
- Supplier invoice: number, supplier (partner), purchase order, invoice date, amount

## Workflow

- Purchase order: draft -> submitted
- Purchase order: submitted -> approved [guard: BR-2]
- Purchase order: approved -> sent [action: publish purchase.order.sent]
- Purchase order: sent -> received -> invoiced -> posted

## Business rules

- BR-1: A purchase order has at least one line, every quantity and unit price is above zero.
- BR-2: Orders above 50,000,000 need the Purchasing manager of the same branch; smaller orders are approved on submit.
- BR-3: An order that has been sent cannot be edited; changes are a new order.
- BR-4: A supplier invoice must reference a received purchase order of the same supplier.
- BR-5: The order is marked posted when accounting confirms the invoice was booked.

## Reports

- Open orders: sent but not received, by supplier and expected date

## Integrations

- publishes purchase.order.sent: when an order is sent; carries supplier, warehouse, items and quantities
- consumes inventory.receipt.posted from Inventory: mark the order received
- publishes purchase.invoice.recorded: when a supplier invoice is saved
- consumes ledger.entry.posted from Accounting: mark the order posted (BR-5)

## Acceptance tests

- AT-1: Given an order with no line, when the Buyer submits it, then it is rejected (BR-1).
- AT-2: Given an order of 80,000,000 in branch HN, when the Buyer submits it, then only the Purchasing manager of HN can approve it (BR-2).
- AT-3: Given an order of 20,000,000, when the Buyer submits it, then its status is approved (BR-2).
- AT-4: Given a sent order, when the Buyer edits a quantity, then the app refuses (BR-3).
- AT-5: Given an invoice for an order that is not received, when the Buyer saves it, then it is rejected (BR-4).
- AT-6: Given an invoiced order, when ledger.entry.posted arrives for its invoice, then its status is posted (BR-5).

## Out of scope

- Supplier portal
- Price lists and quotations
