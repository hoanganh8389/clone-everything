# Writing a business document

The business document is the only input. A clear document is the biggest factor in how fast an agent builds the app. Template: [templates/business-doc.md](../templates/business-doc.md).

## Sections

The first `#` heading is the app name (`# App: Contract Management`, `# Ứng dụng: …`). Every `##` heading is a section, matched loosely in English or Vietnamese. HTML comments are ignored.

| Key | Accepted headings | Required | Write | Contract |
| --- | --- | --- | --- | --- |
| `purpose` | Purpose, Goal, Mục đích, Mục tiêu | yes | 2–3 sentences | — |
| `roles` | Users and roles, Roles, Permissions, Người dùng, Vai trò, Phân quyền | yes | `- Role: what they can do` | Permission |
| `master-data` | Master data, Dữ liệu gốc, Danh mục | no | `- partner (customers)` | Master Data |
| `records` | Records, Entities, Data, Hồ sơ, Bản ghi, Đối tượng | yes | `- Name: field, field (ref), …` | Entity |
| `workflow` | Workflow, Documents, States, Luồng, Quy trình, Chứng từ | no | `- Record: a -> b -> c [guard: BR-n] [action: …]` | Document, Workflow |
| `rules` | Business rules, Rules, Quy tắc, Luật | yes | `- BR-n: text` | Business Rule |
| `reports` | Reports, Báo cáo | no | `- name: what, grouped by what` | — |
| `integrations` | Integrations, Connections, Events, Kết nối, Tích hợp, Sự kiện | no | see below | Integration |
| `acceptance-tests` | Acceptance tests, Tests, Nghiệm thu, Kiểm thử | yes | `- AT-n: Given …, when …, then … (BR-n).` | Acceptance |
| `out-of-scope` | Out of scope, Ngoài phạm vi | no | bullets | — |

Every item keeps its line number: that is the Traceability Contract.

### Details

- **Master data references.** `customer (partner)` makes `customer` a reference to OpenSilk master data `partner`. Known: partner (customer, supplier and vendor map to it), employee, item, branch, warehouse, unit, account, contact.
- **Relations.** A field named like another record of the same document (`contract` in `Renewal reminder`) is a relation.
- **Data scope.** A role whose text says "their own" / "assigned to them" / "của mình" gets scope `own`; "their branch" / "chi nhánh" gets `branch`; otherwise `all`.
- **Workflow.** `a -> b -> c` makes one transition per arrow. `[guard: BR-3]` and `[action: notify the owner]` apply to every transition of that line, so put a guarded step on its own line.
- **Integrations.** `publishes <event>: …` (outbox), `consumes <event> from <App>: …` (inbox), `api <name>: …` (REST), anything else `<System>: …` (connector).
- **Tests.** End a test with `(BR-n)` to link it to the rule it proves. Vietnamese works: `Cho …, khi …, thì …`.

## Findings

| Code | Level | Meaning |
| --- | --- | --- |
| `CE-TITLE` | error | no `#` title |
| `CE-PLACEHOLDER` | error | `<…>` template text left |
| `CE-SECTION` | error | a required section is missing |
| `CE-EMPTY` | error | a required section is empty |
| `CE-RECORDS` | error | no record line could be read |
| `CE-RULES` | error | no business rule |
| `CE-TESTS` | error | no acceptance test |
| `CE-GUARD` | error | a workflow guard names a rule that does not exist |
| `CE-FIELDS` | warn | a record has no fields |
| `CE-MASTER` | warn | a record duplicates master data OpenSilk owns |
| `CE-WORKFLOW` | warn | a workflow names no known record |
| `CE-GWT` | warn | a test is not Given / When / Then |
| `CE-COVERAGE` | warn | fewer tests than rules |
| `CE-SCOPE` | warn | no out-of-scope section |

`connect` adds: `CE-NO-PUBLISHER` (error: an event is consumed but nobody publishes it), `CE-MANY-PUBLISHERS`, `CE-UNUSED-EVENT` (warn).

## Output

`spec` writes `business-spec.json` ([schema](../contracts/business-spec.schema.json)), `acceptance-tests.md` and `build-report.json` ([schema](../contracts/build-report.schema.json)). Sample: [examples/contract-management.out/](../examples/contract-management.out/).
