# Connecting several apps

Each business document gives one independent app. Apps connect through OpenSilk, not through each other's databases:

- **Shared master data**: the same `partner`, `item`, `branch`, `warehouse` ids in every app.
- **REST**: core actions for reads and commands.
- **Transactional outbox / inbox**: an event is written to the outbox in the same transaction as the change that caused it; the receiving app's inbox handler is idempotent on the event id.

```text
 Purchasing ──purchase.order.sent──▶ Inventory
 Inventory ──inventory.receipt.posted──▶ Accounting, Purchasing
 Purchasing ──purchase.invoice.recorded──▶ Accounting
 Accounting ──ledger.entry.posted──▶ Purchasing
```

## Check before building

```bash
clone-everything connect purchasing.md inventory.md accounting.md
```

- `CE-NO-PUBLISHER` (error): an app consumes an event no app publishes. Fix the documents.
- `CE-MANY-PUBLISHERS`: one event, two owners. Pick one.
- `CE-UNUSED-EVENT`: published, never consumed. Fine if another system will use it later.

Build the apps one at a time, publisher first.

## Prove it is reliable

Each consuming app needs these acceptance tests (the examples in `examples/supply-chain/` have them):

1. **Duplicate**: the same event delivered twice → one result.
2. **Lost connection**: the receiver is down when the event is published → it is processed once when the receiver is back.
3. **Traceability**: from the final document (a ledger entry) you can walk back to the receipt and the purchase order through their ids.

Never call another app's database, never share tables, never send events outside a transaction.
