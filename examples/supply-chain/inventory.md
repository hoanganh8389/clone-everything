# App: Inventory

## Purpose

Warehouse staff receive goods against purchase orders they only see on paper. This app shows what is expected, records what actually arrives and keeps on-hand quantities per warehouse.

## Users and roles

- Storekeeper: records receipts for their branch warehouses
- Warehouse manager: posts receipts and sees stock of their branch
- Head office: sees stock of every warehouse

## Master data

- item
- warehouse
- partner (suppliers)
- branch

## Records

- Expected receipt: purchase order number, supplier (partner), warehouse (warehouse), expected date
- Goods receipt: number, expected receipt, warehouse (warehouse), received date, status
- Goods receipt line: goods receipt, item (item), ordered quantity, received quantity
- Stock balance: item (item), warehouse (warehouse), on hand

## Workflow

- Goods receipt: draft -> posted [guard: BR-2] [action: publish inventory.receipt.posted]

## Business rules

- BR-1: Every purchase.order.sent creates one expected receipt, even if the event arrives twice.
- BR-2: Received quantity cannot exceed ordered quantity by more than 5%.
- BR-3: Posting a receipt adds received quantities to the stock balance of its warehouse, once.
- BR-4: A posted receipt cannot be edited; a correction is a new receipt.

## Reports

- Stock on hand by warehouse and item
- Expected receipts by date

## Integrations

- consumes purchase.order.sent from Purchasing: create the expected receipt (BR-1)
- publishes inventory.receipt.posted: when a receipt is posted; carries order number, items, received quantities

## Acceptance tests

- AT-1: Given purchase.order.sent delivered twice with the same id, when the inbox processes both, then exactly one expected receipt exists (BR-1).
- AT-2: Given 100 ordered, when the Storekeeper enters 106 received, then posting is refused (BR-2).
- AT-3: Given 100 ordered and 0 on hand, when a receipt of 100 is posted, then on hand is 100 (BR-3).
- AT-4: Given a posted receipt, when the Storekeeper edits a quantity, then the app refuses (BR-4).
- AT-5: Given a Storekeeper of branch HN, when they open receipts, then no receipt of branch HCM is shown.

## Out of scope

- Transfers between warehouses
- Stock counting
- Inventory costing (the accounting ledger owns it)
