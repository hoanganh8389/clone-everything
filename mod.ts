/**
 * Clone Everything: turn one business document into a BusinessSpec and a
 * list of acceptance tests that a coding agent builds against on OpenSilk.
 *
 * The functions here are pure (no I/O) so they run in Node, Deno, Bun and
 * the browser. The CLI lives in `cli.ts`.
 *
 * @example
 * ```ts
 * import { checkDoc, toSpec } from "jsr:@opensilk/clone-everything";
 * const report = checkDoc(markdown);
 * if (report.ok) console.log(toSpec(markdown));
 * ```
 *
 * @module
 */

/** One `## Section` of the business document. */
export interface Section {
  /** Canonical key, for example `records` or `acceptance-tests`. */
  key: string;
  /** Heading as written by the author. */
  title: string;
  /** Raw lines under the heading (without the heading). */
  lines: string[];
}

/** A record (table / entity) the app keeps. */
export interface RecordSpec {
  name: string;
  fields: string[];
  /** Fields that point to shared master data, for example `customer (partner)`. */
  masterData: Array<{ field: string; ref: string }>;
}

/** A state machine for one record type. */
export interface WorkflowSpec {
  record: string;
  states: string[];
}

/** One business rule, numbered `BR-n`. */
export interface RuleSpec {
  id: string;
  text: string;
}

/** One acceptance test, numbered `AT-n`, in Given / When / Then form. */
export interface AcceptanceTest {
  id: string;
  given: string;
  when: string;
  then: string;
  raw: string;
}

/** Which OpenSilk kit should build this app, and why. */
export interface Route {
  kit: string;
  repo: string;
  reason: string;
}

/** Rough fit with the 10-minute target. A planning hint, not a measurement. */
export interface Fit {
  level: "high" | "conditional" | "needs-proof";
  reasons: string[];
}

/** Machine-readable result of reading a business document. */
export interface BusinessSpec {
  schema: "clone_everything_spec@1";
  app: string;
  purpose: string;
  roles: string[];
  masterData: string[];
  records: RecordSpec[];
  workflows: WorkflowSpec[];
  rules: RuleSpec[];
  reports: string[];
  integrations: string[];
  acceptanceTests: AcceptanceTest[];
  outOfScope: string[];
  route: Route;
  fit: Fit;
}

/** One problem found by {@link checkDoc}. */
export interface Finding {
  level: "error" | "warn";
  code: string;
  message: string;
}

/** Result of {@link checkDoc}. `ok` is true when there is no error. */
export interface CheckReport {
  ok: boolean;
  app: string;
  findings: Finding[];
}

const SECTION_KEYS: Array<[string, RegExp]> = [
  ["purpose", /^(purpose|goal|m[uụ]c (đích|tiêu))/i],
  ["roles", /^(users?|roles?|ng[uư][oờ]i d[uù]ng|vai tr[oò])/i],
  ["master-data", /^(master data|d[uữ] li[eệ]u g[oố]c|danh m[uụ]c)/i],
  ["records", /^(records?|entities|data|h[oồ] s[oơ]|b[aả]n ghi)/i],
  ["workflow", /^(workflow|documents?|states?|lu[oồ]ng|quy tr[iì]nh)/i],
  ["rules", /^(business rules?|rules?|quy t[aắ]c|lu[aậ]t)/i],
  ["reports", /^(reports?|b[aá]o c[aá]o)/i],
  ["integrations", /^(integrations?|connections?|k[eế]t n[oố]i|t[ií]ch h[oợ]p)/i],
  ["acceptance-tests", /^(acceptance|tests?|nghi[eệ]m thu|ki[eể]m th[uử])/i],
  ["out-of-scope", /^(out of scope|not in scope|ngo[aà]i ph[aạ]m vi)/i],
];

/** Sections a document must have before an agent starts building. */
export const REQUIRED_SECTIONS: readonly string[] = [
  "purpose",
  "roles",
  "records",
  "rules",
  "acceptance-tests",
];

/** Master data that OpenSilk already provides; the app must reuse it. */
export const SHARED_MASTER_DATA: readonly string[] = [
  "partner",
  "customer",
  "supplier",
  "employee",
  "item",
  "branch",
  "unit",
  "account",
  "contact",
];

/** Split a markdown document into its title and `##` sections. */
export function parseSections(markdown: string): { app: string; sections: Section[] } {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  let app = "";
  const sections: Section[] = [];
  let current: Section | null = null;
  for (const line of lines) {
    const h1 = /^#\s+(.+?)\s*$/.exec(line);
    if (h1 && !app) {
      app = h1[1].replace(/^(app|ứng dụng|ung dung)\s*:\s*/i, "").trim();
      continue;
    }
    const h2 = /^##\s+(.+?)\s*$/.exec(line);
    if (h2) {
      const title = h2[1].trim();
      const found = SECTION_KEYS.find(([, re]) => re.test(title));
      current = { key: found ? found[0] : slug(title), title, lines: [] };
      sections.push(current);
      continue;
    }
    if (current) current.lines.push(line);
  }
  return { app, sections };
}

/** Check that a business document is complete enough to build from. */
export function checkDoc(markdown: string): CheckReport {
  const { app, sections } = parseSections(markdown);
  const findings: Finding[] = [];
  const has = (key: string) => sections.find((s) => s.key === key);
  if (!app) findings.push({ level: "error", code: "CE-TITLE", message: "Missing '# App: <name>' title on the first heading." });
  const placeholders = markdown.replace(/<!--[\s\S]*?-->/g, "").match(/<[a-zA-Z][^<>\n]*>/g) ?? [];
  if (placeholders.length) {
    findings.push({ level: "error", code: "CE-PLACEHOLDER", message: `${placeholders.length} template placeholder(s) left, for example ${placeholders[0]}.` });
  }
  for (const key of REQUIRED_SECTIONS) {
    const s = has(key);
    if (!s) findings.push({ level: "error", code: "CE-SECTION", message: `Missing required section '## ${label(key)}'.` });
    else if (bullets(s.lines).length === 0 && text(s.lines) === "") {
      findings.push({ level: "error", code: "CE-EMPTY", message: `Section '## ${s.title}' is empty.` });
    }
  }
  const spec = buildSpec(app, sections);
  if (has("records") && spec.records.length === 0) {
    findings.push({ level: "error", code: "CE-RECORDS", message: "No record found. Write records as '- Contract: number, customer (partner), value'." });
  }
  for (const r of spec.records) {
    if (r.fields.length === 0) findings.push({ level: "warn", code: "CE-FIELDS", message: `Record '${r.name}' has no fields.` });
  }
  if (has("acceptance-tests")) {
    if (spec.acceptanceTests.length === 0) {
      findings.push({ level: "error", code: "CE-TESTS", message: "No acceptance test found. Write '- AT-1: Given …, when …, then …'." });
    }
    for (const t of spec.acceptanceTests) {
      if (!t.given || !t.when || !t.then) {
        findings.push({ level: "warn", code: "CE-GWT", message: `${t.id} is not in Given / When / Then form; the agent will have to guess the expected result.` });
      }
    }
    if (spec.acceptanceTests.length > 0 && spec.acceptanceTests.length < spec.rules.length) {
      findings.push({ level: "warn", code: "CE-COVERAGE", message: `${spec.rules.length} rules but only ${spec.acceptanceTests.length} acceptance tests; add a test per rule.` });
    }
  }
  if (has("rules") && spec.rules.length === 0) {
    findings.push({ level: "error", code: "CE-RULES", message: "No business rule found. Write '- BR-1: …'." });
  }
  const own = spec.records.filter((r) => SHARED_MASTER_DATA.includes(singular(r.name)));
  for (const r of own) {
    findings.push({ level: "warn", code: "CE-MASTER", message: `'${r.name}' is shared master data in OpenSilk. Move it to '## Master data' and reference it instead of creating a new table.` });
  }
  if (!has("out-of-scope")) {
    findings.push({ level: "warn", code: "CE-SCOPE", message: "No '## Out of scope' section; agents build less when you say what not to build." });
  }
  return { ok: !findings.some((f) => f.level === "error"), app, findings };
}

/** Read a business document into a {@link BusinessSpec}. Does not validate; call {@link checkDoc} first. */
export function toSpec(markdown: string): BusinessSpec {
  const { app, sections } = parseSections(markdown);
  return buildSpec(app, sections);
}

/** Render acceptance tests as a markdown checklist the agent turns into real tests. */
export function acceptanceChecklist(spec: BusinessSpec): string {
  const out = [`# Acceptance tests: ${spec.app}`, "", "Generated by clone-everything. Each item must become an automated test before the app is called done.", ""];
  for (const t of spec.acceptanceTests) {
    out.push(`- [ ] **${t.id}**`);
    if (t.given) out.push(`  - Given ${t.given}`);
    if (t.when) out.push(`  - When ${t.when}`);
    if (t.then) out.push(`  - Then ${t.then}`);
    if (!t.given || !t.when || !t.then) out.push(`  - (raw) ${t.raw}`);
  }
  out.push("");
  return out.join("\n");
}

function buildSpec(app: string, sections: Section[]): BusinessSpec {
  const get = (key: string) => sections.find((s) => s.key === key)?.lines ?? [];
  const records = bullets(get("records")).map(parseRecord).filter((r): r is RecordSpec => r !== null);
  const workflows = bullets(get("workflow")).map(parseWorkflow).filter((w): w is WorkflowSpec => w !== null);
  const rules = numbered(bullets(get("rules")), "BR").map(({ id, text }) => ({ id, text }));
  const acceptanceTests = numbered(bullets(get("acceptance-tests")), "AT").map(({ id, text }) => ({ id, ...gwt(text), raw: text }));
  const masterData = bullets(get("master-data"));
  for (const r of records) for (const m of r.masterData) if (!masterData.some((x) => x.toLowerCase().startsWith(m.ref))) masterData.push(m.ref);
  const spec: BusinessSpec = {
    schema: "clone_everything_spec@1",
    app,
    purpose: text(get("purpose")),
    roles: bullets(get("roles")),
    masterData,
    records,
    workflows,
    rules,
    reports: bullets(get("reports")),
    integrations: bullets(get("integrations")),
    acceptanceTests,
    outOfScope: bullets(get("out-of-scope")),
    route: { kit: "", repo: "", reason: "" },
    fit: { level: "high", reasons: [] },
  };
  spec.route = route(spec);
  spec.fit = fit(spec);
  return spec;
}

/** Whole-word, case-insensitive match that also works for Vietnamese letters. */
function w(...alternatives: string[]): RegExp {
  return new RegExp(`(?<!\\p{L})(?:${alternatives.join("|")})(?!\\p{L})`, "iu");
}

const KITS: Array<{ kit: string; words: RegExp; reason: string }> = [
  { kit: "opensilk-accounting-kit", words: w("ledger", "invoices?", "payments?", "receivables?", "payables?", "tax", "vat", "journal", "accounting", "kế toán", "hoá đơn", "hóa đơn", "công nợ", "thuế"), reason: "money reaches a ledger" },
  { kit: "opensilk-erp-kit", words: w("inventory", "warehouses?", "stock", "purchase orders?", "sales orders?", "bom", "manufactur\\p{L}*", "kho", "tồn kho", "mua hàng", "bán hàng", "sản xuất"), reason: "orders and stock across departments" },
  { kit: "opensilk-crm-kit", words: w("leads?", "pipeline", "contacts?", "inbox", "campaigns?", "crm", "customer care", "chăm sóc khách", "khách hàng tiềm năng"), reason: "customer-facing work around one contact" },
];

/** Pick the OpenSilk kit that already holds most of the foundation for this app. */
export function route(spec: BusinessSpec): Route {
  const haystack = JSON.stringify([spec.purpose, spec.records, spec.rules, spec.integrations, spec.reports]);
  for (const k of KITS) {
    if (k.words.test(haystack)) return { kit: k.kit, repo: `https://github.com/hoanganh8389/${k.kit}`, reason: k.reason };
  }
  return { kit: "opensilk-agent-kit", repo: "https://github.com/hoanganh8389/opensilk-agent-kit", reason: "general business app on the OpenSilk core" };
}

const HARD: Array<[RegExp, string]> = [
  [w("payroll", "salary", "salaries", "tính lương", "bảng lương", "social insurance", "bảo hiểm xã hội"), "payroll rules change by law and need expert-checked test data"],
  [w("tax", "vat", "thuế"), "tax rules need expert-checked test data"],
  [w("costing", "fifo", "average cost", "giá vốn", "bình quân"), "inventory costing must be proven against a ledger"],
];
const CONDITIONAL: Array<[RegExp, string]> = [
  [w("inventory", "warehouses?", "stock", "kho"), "inventory needs stock movements and period close"],
  [w("bom", "manufactur\\p{L}*", "production", "sản xuất"), "manufacturing needs a bill of materials and routing"],
];

/** Estimate how well an app fits the 10-minute target. A hint for planning only. */
export function fit(spec: BusinessSpec): Fit {
  const haystack = JSON.stringify([spec.purpose, spec.records, spec.rules, spec.workflows, spec.reports]);
  const hard = HARD.filter(([re]) => re.test(haystack)).map(([, why]) => why);
  if (hard.length) return { level: "needs-proof", reasons: hard };
  const reasons = CONDITIONAL.filter(([re]) => re.test(haystack)).map(([, why]) => why);
  if (spec.records.length > 6) reasons.push(`${spec.records.length} records; split into an MVP first`);
  if (spec.integrations.length > 2) reasons.push(`${spec.integrations.length} integrations; each one adds setup time`);
  if (reasons.length) return { level: "conditional", reasons };
  return { level: "high", reasons: ["records, workflow and rules fit the shared foundation"] };
}

function parseRecord(line: string): RecordSpec | null {
  const m = /^([^:]+):\s*(.*)$/.exec(line);
  if (!m) return null;
  const name = m[1].replace(/[*`]/g, "").trim();
  const fields: string[] = [];
  const masterData: Array<{ field: string; ref: string }> = [];
  for (const raw of splitTop(m[2])) {
    const f = raw.trim();
    if (!f) continue;
    const ref = /^(.+?)\s*\((?:→|->)?\s*([a-zA-Z-]+)\s*\)$/.exec(f);
    if (ref && SHARED_MASTER_DATA.includes(ref[2].toLowerCase())) {
      fields.push(ref[1].trim());
      masterData.push({ field: ref[1].trim(), ref: ref[2].toLowerCase() });
    } else fields.push(f);
  }
  return { name, fields, masterData };
}

function parseWorkflow(line: string): WorkflowSpec | null {
  const m = /^([^:]+):\s*(.+)$/.exec(line);
  if (!m || !/(->|→)/.test(m[2])) return null;
  return { record: m[1].replace(/[*`]/g, "").trim(), states: m[2].split(/\s*(?:->|→)\s*/).map((s) => s.trim()).filter(Boolean) };
}

function gwt(s: string): { given: string; when: string; then: string } {
  const m = /^\s*(?:given|cho|biết)\s+(.+?)[,;]?\s+(?:when|khi)\s+(.+?)[,;]?\s+(?:then|thì)\s+(.+?)\.?\s*$/i.exec(s);
  return m ? { given: m[1].trim(), when: m[2].trim(), then: m[3].trim() } : { given: "", when: "", then: "" };
}

function numbered(items: string[], prefix: string): Array<{ id: string; text: string }> {
  return items.map((item, i) => {
    const m = new RegExp(`^\\**(${prefix}-?\\d+)\\**\\s*[:.)-]\\s*(.*)$`, "i").exec(item);
    return m ? { id: m[1].toUpperCase().replace(/^([A-Z]+)(\d)/, "$1-$2"), text: m[2].trim() } : { id: `${prefix}-${i + 1}`, text: item };
  });
}

function bullets(lines: string[]): string[] {
  return lines.map((l) => /^\s*(?:[-*+]|\d+[.)])\s+(.+)$/.exec(l)?.[1]?.trim() ?? "").filter(Boolean);
}

function text(lines: string[]): string {
  return lines.map((l) => l.trim()).filter((l) => l && !l.startsWith("<!--")).join(" ").trim();
}

function splitTop(s: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

function singular(name: string): string {
  return name.toLowerCase().replace(/ies$/, "y").replace(/s$/, "");
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function label(key: string): string {
  const map: Record<string, string> = { purpose: "Purpose", roles: "Users and roles", records: "Records", rules: "Business rules", "acceptance-tests": "Acceptance tests" };
  return map[key] ?? key;
}
