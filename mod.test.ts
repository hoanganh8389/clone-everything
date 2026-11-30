import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { acceptanceChecklist, buildReportSkeleton, checkDoc, connect, toSpec } from "./mod.ts";
import { BUSINESS_DOC_TEMPLATE } from "./template.ts";

const read = (p: string) => readFile(new URL(p, import.meta.url), "utf8");
const EXAMPLES = [
  "./examples/contract-management.md",
  "./examples/asset-maintenance.md",
  "./examples/supply-chain/purchasing.md",
  "./examples/supply-chain/inventory.md",
  "./examples/supply-chain/accounting.md",
];

test("every example is READY with no warning", async () => {
  for (const p of EXAMPLES) {
    const report = checkDoc(await read(p));
    assert.equal(report.ok, true, `${p}: ${JSON.stringify(report.findings)}`);
    assert.deepEqual(report.findings, [], p);
  }
});

test("contract example: nine contracts with OpenSilk owners and traceability", async () => {
  const spec = toSpec(await read("./examples/contract-management.md"));
  const c = spec.contracts;
  assert.equal(spec.schema, "clone_everything_spec@2");
  assert.deepEqual(Object.keys(c), ["entity", "masterData", "document", "workflow", "permission", "rule", "integration", "acceptance", "traceability"]);
  assert.equal(c.masterData.opensilk, "master-data");
  assert.equal(c.permission.opensilk, "authz");
  assert.equal(c.integration.opensilk, "sync");
  assert.deepEqual(c.entity.items[0].fields.filter((f) => f.ref), [{ name: "customer", ref: "partner" }, { name: "owner", ref: "employee" }]);
  assert.deepEqual(c.masterData.items.map((m) => m.name), ["partner", "employee", "branch"]);
  const approve = c.workflow.items.find((t) => t.from === "submitted" && t.to === "approved");
  assert.equal(approve?.guard, "BR-3");
  assert.equal(approve?.action, "notify the owner");
  const doc = c.document.items[0];
  assert.equal(doc.initial, "draft");
  assert.deepEqual(doc.final, ["expired"]);
  assert.equal(c.permission.items.find((r) => r.name === "Sales")?.scope, "own");
  assert.equal(c.rule.items.length, 5);
  const at4 = c.acceptance.items[3];
  assert.equal(at4.then, "its status is approved.".replace(/\.$/, ""));
  assert.deepEqual(at4.rules, ["BR-3"]);
  assert.ok(c.traceability.items.some((t) => t.id === "BR-3" && t.line > 0));
  assert.equal(spec.route.kit, "opensilk-agent-kit");
  assert.equal(spec.fit.level, "high");
});

test("supply chain: routes, fit and connections", async () => {
  const [p, i, a] = await Promise.all(EXAMPLES.slice(2).map(async (f) => toSpec(await read(f))));
  assert.equal(p.route.kit, "opensilk-erp-kit");
  assert.equal(i.route.kit, "opensilk-erp-kit");
  assert.equal(a.route.kit, "opensilk-accounting-kit");
  assert.equal(i.fit.level, "conditional");
  const report = connect([p, i, a]);
  assert.equal(report.ok, true, JSON.stringify(report.findings));
  assert.ok(report.links.some((l) => l.event === "purchase.order.sent" && l.from === "Purchasing" && l.to === "Inventory"));
  assert.ok(report.links.some((l) => l.event === "ledger.entry.posted" && l.to === "Purchasing"));
  assert.deepEqual(report.sharedMasterData.find((m) => m.name === "item")?.apps.length, 3);
});

test("connect reports a consumed event nobody publishes", async () => {
  const i = toSpec(await read("./examples/supply-chain/inventory.md"));
  const report = connect([i]);
  assert.equal(report.ok, false);
  assert.ok(report.findings.some((f) => f.code === "CE-NO-PUBLISHER"));
});

test("the template is the same as templates/business-doc.md and is not ready", async () => {
  assert.equal(BUSINESS_DOC_TEMPLATE, await read("./templates/business-doc.md"));
  const report = checkDoc(BUSINESS_DOC_TEMPLATE);
  assert.equal(report.ok, false);
  assert.ok(report.findings.some((f) => f.code === "CE-PLACEHOLDER"));
});

test("root SKILL.md mirrors the skill with repo-relative links", async () => {
  const skill = await read("./skills/clone-everything/SKILL.md");
  assert.equal(await read("./SKILL.md"), skill.replaceAll("](references/", "](skills/clone-everything/references/"));
});

test("missing sections, unknown guard rule", () => {
  assert.ok(checkDoc("# App: X\n\n## Purpose\n\nDo things.\n").findings.some((f) => f.code === "CE-SECTION"));
  const md = "# App: X\n## Purpose\nP\n## Users and roles\n- A: a\n## Records\n- Order: n\n## Workflow\n- Order: a -> b [guard: BR-9]\n## Business rules\n- BR-1: r\n## Acceptance tests\n- AT-1: Given a, when b, then c.\n## Out of scope\n- x\n";
  const report = checkDoc(md);
  assert.equal(report.ok, false);
  assert.ok(report.findings.some((f) => f.code === "CE-GUARD" && f.line === 9));
});

test("a customers table is flagged as master data owned by OpenSilk", () => {
  const md = "# App: X\n## Purpose\nP\n## Users and roles\n- A: a\n## Records\n- Customers: name\n## Business rules\n- BR-1: r\n## Acceptance tests\n- AT-1: Given a, when b, then c.\n";
  assert.ok(checkDoc(md).findings.some((f) => f.code === "CE-MASTER"));
});

test("Vietnamese sections, routing and fit", () => {
  const md = "# Ứng dụng: Lương\n## Mục đích\nTính lương hằng tháng và công nợ nhân viên.\n## Vai trò\n- HR: xem của mình\n## Bản ghi\n- Phiếu lương: nhân viên (employee), tháng, tổng\n## Quy tắc\n- BR-1: r\n## Nghiệm thu\n- AT-1: Cho a, khi b, thì c.\n";
  const report = checkDoc(md);
  assert.equal(report.ok, true, JSON.stringify(report.findings));
  const spec = toSpec(md);
  assert.equal(spec.app, "Lương");
  assert.equal(spec.contracts.acceptance.items[0].then, "c");
  assert.equal(spec.contracts.permission.items[0].scope, "own");
  assert.equal(spec.route.kit, "opensilk-accounting-kit");
  assert.equal(spec.fit.level, "needs-proof");
});

test("checklist and build report list every acceptance test", async () => {
  const spec = toSpec(await read("./examples/contract-management.md"));
  const md = acceptanceChecklist(spec);
  for (const t of spec.contracts.acceptance.items) assert.ok(md.includes(`**${t.id}**`));
  const report = buildReportSkeleton(spec);
  assert.equal(report.steps.reduce((s, x) => s + x.targetMinutes, 0), 10);
  assert.equal(report.acceptance.skipped.length, spec.contracts.acceptance.items.length);
});
