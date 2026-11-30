import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { acceptanceChecklist, checkDoc, toSpec } from "./mod.ts";
import { BUSINESS_DOC_TEMPLATE } from "./template.ts";

const read = (p: string) => readFile(new URL(p, import.meta.url), "utf8");

test("contract example is ready and parsed", async () => {
  const md = await read("./examples/contract-management.md");
  const report = checkDoc(md);
  assert.equal(report.ok, true, JSON.stringify(report.findings));
  const spec = toSpec(md);
  assert.equal(spec.app, "Contract Management");
  assert.equal(spec.records.length, 3);
  assert.deepEqual(spec.records[0].masterData, [{ field: "customer", ref: "partner" }, { field: "owner", ref: "employee" }]);
  assert.deepEqual(spec.workflows[0].states, ["draft", "submitted", "approved", "active", "expired"]);
  assert.equal(spec.rules.length, 5);
  assert.equal(spec.acceptanceTests.length, 7);
  assert.equal(spec.acceptanceTests[1].when, "Sales submits it");
  assert.equal(spec.route.kit, "opensilk-agent-kit");
  assert.equal(spec.fit.level, "high");
});

test("maintenance example is ready", async () => {
  assert.equal(checkDoc(await read("./examples/asset-maintenance.md")).ok, true);
});

test("the blank template is not ready", () => {
  const report = checkDoc(BUSINESS_DOC_TEMPLATE);
  assert.equal(report.ok, false);
  assert.ok(report.findings.some((f) => f.code === "CE-PLACEHOLDER"));
});

test("missing sections and tests are errors", () => {
  const report = checkDoc("# App: X\n\n## Purpose\n\nDo things.\n");
  assert.equal(report.ok, false);
  const codes = report.findings.map((f) => f.code);
  assert.ok(codes.includes("CE-SECTION"));
});

test("a customers table is flagged as shared master data", () => {
  const md = "# App: X\n## Purpose\nP\n## Users and roles\n- A: a\n## Records\n- Customers: name\n## Business rules\n- BR-1: r\n## Acceptance tests\n- AT-1: Given a, when b, then c.\n";
  assert.ok(checkDoc(md).findings.some((f) => f.code === "CE-MASTER"));
});

test("routing and fit react to the domain, including Vietnamese words", () => {
  const md = "# App: Lương\n## Purpose\nTính lương hằng tháng và công nợ.\n## Users and roles\n- HR: h\n## Records\n- Phiếu lương: nhân viên (employee), tháng, tổng\n## Business rules\n- BR-1: r\n## Acceptance tests\n- AT-1: Given a, when b, then c.\n";
  const spec = toSpec(md);
  assert.equal(spec.route.kit, "opensilk-accounting-kit");
  assert.equal(spec.fit.level, "needs-proof");
});

test("checklist lists every acceptance test", async () => {
  const spec = toSpec(await read("./examples/contract-management.md"));
  const md = acceptanceChecklist(spec);
  for (const t of spec.acceptanceTests) assert.ok(md.includes(`**${t.id}**`));
});
