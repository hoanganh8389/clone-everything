# Writing a business document

The business document is the only input. A clear document is the biggest factor in how fast an agent builds the app.

## Format

Markdown. The first `#` heading is the app name (`# App: Contract Management`). Every `##` heading is a section; section names are matched loosely, in English or Vietnamese.

| Key | Accepted headings | Required | Parsed as |
| --- | --- | --- | --- |
| `purpose` | Purpose, Goal, Mục đích, Mục tiêu | yes | text |
| `roles` | Users and roles, Roles, Người dùng, Vai trò | yes | bullets |
| `master-data` | Master data, Dữ liệu gốc, Danh mục | no | bullets |
| `records` | Records, Entities, Data, Hồ sơ, Bản ghi | yes | `- Name: field, field (ref), …` |
| `workflow` | Workflow, Documents, States, Luồng, Quy trình | no | `- Record: a -> b -> c` |
| `rules` | Business rules, Rules, Quy tắc, Luật | yes | `- BR-n: text` |
| `reports` | Reports, Báo cáo | no | bullets |
| `integrations` | Integrations, Connections, Kết nối, Tích hợp | no | bullets |
| `acceptance-tests` | Acceptance tests, Tests, Nghiệm thu, Kiểm thử | yes | `- AT-n: Given …, when …, then …` |
| `out-of-scope` | Out of scope, Ngoài phạm vi | no | bullets |

A field written `customer (partner)` is a reference to shared master data. Known shared lists: partner, customer, supplier, employee, item, branch, unit, account, contact.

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
| `CE-FIELDS` | warn | a record has no fields |
| `CE-GWT` | warn | a test is not Given / When / Then |
| `CE-COVERAGE` | warn | fewer tests than rules |
| `CE-MASTER` | warn | a record duplicates shared master data |
| `CE-SCOPE` | warn | no out-of-scope section |

## BusinessSpec

`spec` writes `business-spec.json` (`schema: clone_everything_spec@1`): app, purpose, roles, masterData, records, workflows, rules, reports, integrations, acceptanceTests, outOfScope, `route` (kit to use) and `fit` (`high`, `conditional`, `needs-proof`, with reasons). Sample: [examples/contract-management.out/business-spec.json](../examples/contract-management.out/business-spec.json).
