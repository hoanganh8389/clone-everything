# App: Equipment Maintenance

## Purpose

A clinic chain with four branches owns about 300 pieces of medical equipment. Maintenance is tracked on paper, so overdue checks are found during audits. The app schedules preventive maintenance, records each job and shows what is overdue per branch.

## Users and roles

- Technician: sees jobs assigned to them, records results
- Branch manager: assigns jobs and closes them for their branch
- Head office: sees every branch, edits maintenance plans

## Master data

- branch
- employee (technicians)
- supplier (partner)

## Records

- Equipment: code, name, branch (branch), serial number, supplier (partner), bought on, status
- Maintenance plan: equipment, every N days, checklist
- Maintenance job: equipment, plan, due on, technician (employee), done on, result, notes

## Workflow

- Maintenance job: planned -> assigned -> done -> closed
- Maintenance job: assigned -> failed -> assigned

## Business rules

- BR-1: When a job is closed, the next job of the same plan is created with due date = done date + N days.
- BR-2: A job is overdue when today is after its due date and it is not done.
- BR-3: Equipment with a failed job is marked "out of service" until a later job of the same equipment is done.
- BR-4: A technician only sees jobs of their own branch.

## Reports

- Overdue jobs by branch
- Maintenance history per equipment

## Acceptance tests

- AT-1: Given a plan every 90 days and a job done on 2026-01-10, when the manager closes it, then a new job due on 2026-04-10 exists.
- AT-2: Given a job due on 2026-03-01 not done, when the report runs on 2026-03-02, then the job is listed as overdue.
- AT-3: Given a job marked failed, when it is saved, then its equipment status is out of service.
- AT-4: Given out-of-service equipment, when a later job on it is done, then its status is back in service.
- AT-5: Given a technician of branch A, when they open the job list, then no job of branch B is shown.

## Out of scope

- Spare parts inventory
- Supplier contracts and costs
