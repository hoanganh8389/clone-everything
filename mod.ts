/**
 * Clone Everything: turn one business document into a BusinessSpec made of
 * nine contracts, each pointing at the OpenSilk capability that already
 * implements it, plus acceptance tests a coding agent builds against.
 *
 * Pure functions (no I/O): they run in Node, Deno, Bun and browsers.
 * The CLI lives in `cli.ts`.
 *
 * @example
 * ```ts
 * import { checkDoc, toSpec } from "jsr:@opensilk/clone-everything";
 * const report = checkDoc(markdown);
 * if (report.ok) console.log(toSpec(markdown).contracts.workflow);
 * ```
 *
 * @module
 */

/** Where an item came from in the business document (Traceability Contract). */
export interface Source {
  section: string;
  line: number;
}

/** One `## Section` of the business document. */
export interface Section {
  /** Canonical key, for example `records` or `acceptance-tests`. */
  key: string;
  /** Heading as written by the author. */
  title: string;
  /** 1-based line number of the heading. */
  line: number;
  /** Lines under the heading, with their 1-based line numbers. */
  lines: Array<{ text: string; line: number }>;
}

/** OpenSilk capability that owns a contract. Ids match the kits' `opensilk.json`. */
export type Capability = "module" | "actions-api" | "authz" | "master-data" | "documents" | "sync" | "web-shell" | "app";

/** A field of an entity. `ref` points to shared master data. */
export interface Field {
  name: string;
  ref?: string;
}

/** Entity Contract item: object, fields, relations. */
export interface Entity {
  name: string;
  fields: Field[];
  /** Other entities of this app this one points to. */
  relations: string[];
  source: Source;
}

/** Master Data Contract item: identity owned by OpenSilk, referenced by the app. */
export interface MasterDataRef {
  name: string;
  /** Who owns identity and codes. Always OpenSilk Core: the app never creates its own table. */
  authority: "opensilk-core";
  usedBy: string[];
  source?: Source;
}

/** Document Contract item: an entity with a number and a lifecycle. */
export interface DocumentSpec {
  entity: string;
  states: string[];
  initial: string;
  final: string[];
}

/** Workflow Contract item: one transition. */
export interface Transition {
  entity: string;
  from: string;
  to: string;
  guard?: string;
  action?: string;
  source: Source;
}

/** Permission Contract item. */
export interface Role {
  name: string;
  can: string;
  /** Data scope the role sees. */
  scope: "own" | "branch" | "all";
  source: Source;
}

/** Business Rule Contract item, numbered `BR-n`. */
export interface Rule {
  id: string;
  text: string;
  source: Source;
}

/** Integration Contract item. */
export interface Integration {
  kind: "publish" | "consume" | "api" | "other";
  /** Event name (`purchase.order.sent`) or system name (`Email`). */
  name: string;
  /** For consumed events: the app expected to publish it, when written. */
  from?: string;
  text: string;
  /** Delivery the app must use: events go through the OpenSilk outbox / inbox. */
  delivery: "outbox" | "inbox" | "rest" | "connector";
  source: Source;
}

/** Acceptance Contract item, numbered `AT-n`, in Given / When / Then form. */
export interface AcceptanceTest {
  id: string;
  given: string;
  when: string;
  then: string;
  raw: string;
  /** Rules this test proves, when the test text names them (`BR-3`). */
  rules: string[];
  source: Source;
}

/** Which OpenSilk kit builds the app, and why. */
export interface Route {
  kit: string;
  repo: string;
  reason: string;
}

/** Rough fit with the 10-minute flow. */
export interface Fit {
  level: "high" | "conditional" | "needs-proof";
  reasons: string[];
}

/** The nine contracts of a BusinessSpec. `opensilk` names the capability that implements each one. */
export interface Contracts {
  entity: { opensilk: Capability; items: Entity[] };
  masterData: { opensilk: Capability; items: MasterDataRef[] };
  document: { opensilk: Capability; items: DocumentSpec[] };
  workflow: { opensilk: Capability; items: Transition[] };
  permission: { opensilk: Capability; items: Role[] };
  rule: { opensilk: Capability; items: Rule[] };
  integration: { opensilk: Capability; items: Integration[] };
  acceptance: { opensilk: Capability; items: AcceptanceTest[] };
  traceability: { opensilk: Capability; items: Array<{ id: string } & Source> };
}

/** Machine-readable result of reading a business document. Schema: `contracts/business-spec.schema.json`. */
export interface BusinessSpec {
  schema: "clone_everything_spec@2";
  app: string;
  purpose: string;
  reports: string[];
  outOfScope: string[];
  contracts: Contracts;
  route: Route;
  fit: Fit;
}

/** One problem found by {@link checkDoc} or {@link connect}. */
export interface Finding {
  level: "error" | "warn";
  code: string;
  message: string;
  line?: number;
}

/** Result of {@link checkDoc}. `ok` is true when there is no error. */
export interface CheckReport {
  ok: boolean;
  app: string;
  findings: Finding[];
}

const SECTION_KEYS: Array<[string, RegExp]> = [
  ["purpose", /^(purpose|goal|m[uụ]c (đích|tiêu))/i],
  ["roles", /^(users?|roles?|permissions?|ng[uư][oờ]i d[uù]ng|vai tr[oò]|ph[aâ]n quy[eề]n)/i],
  ["master-data", /^(master data|d[uữ] li[eệ]u g[oố]c|danh m[uụ]c)/i],
  ["records", /^(records?|entities|data|h[oồ] s[oơ]|b[aả]n ghi|đ[oố]i t[uư][oợ]ng)/i],
  ["workflow", /^(workflow|documents?|states?|lu[oồ]ng|quy tr[iì]nh|ch[uứ]ng t[uừ])/i],
  ["rules", /^(business rules?|rules?|quy t[aắ]c|lu[aậ]t)/i],
  ["reports", /^(reports?|b[aá]o c[aá]o)/i],
  ["integrations", /^(integrations?|connections?|events?|k[eế]t n[oố]i|t[ií]ch h[oợ]p|s[uự] ki[eệ]n)/i],
  ["acceptance-tests", /^(acceptance|tests?|nghi[eệ]m thu|ki[eể]m th[uử])/i],
  ["out-of-scope", /^(out of scope|not in scope|ngo[aà]i ph[aạ]m vi)/i],
];

/** Sections a document must have before an agent starts building. */
export const REQUIRED_SECTIONS: readonly string[] = ["purpose", "roles", "records", "rules", "acceptance-tests"];

/** Master data that OpenSilk Core owns. An app references it and never recreates it. */
export const SHARED_MASTER_DATA: readonly string[] = [
  "partner",
  "customer",
  "supplier",
  "employee",
  "item",
  "branch",
  "warehouse",
  "unit",
  "account",
  "contact",
];

/** Split a markdown document into its title and `##` sections, keeping line numbers. */
export function parseSections(markdown: string): { app: string; sections: Section[] } {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  let app = "";
  const sections: Section[] = [];
  let current: Section | null = null;
  let inComment = false;
  lines.forEach((raw, i) => {
    const line = i + 1;
    if (inComment) {
      if (raw.includes("-->")) inComment = false;
      return;
    }
    if (/<!--/.test(raw) && !/-->/.test(raw)) {
      inComment = true;
      return;
    }
    const h1 = /^#\s+(.+?)\s*$/.exec(raw);
    if (h1 && !app) {
      app = h1[1].replace(/^(app|ứng dụng|ung dung)\s*:\s*/i, "").trim();
      return;
    }
    const h2 = /^##\s+(.+?)\s*$/.exec(raw);
    if (h2) {
      const title = h2[1].trim();
      const found = SECTION_KEYS.find(([, re]) => re.test(title));
      current = { key: found ? found[0] : slug(title), title, line, lines: [] };
      sections.push(current);
      return;
    }
    if (current) current.lines.push({ text: raw.replace(/<!--.*?-->/g, ""), line });
  });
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
    else if (bullets(s).length === 0 && text(s) === "") {
      findings.push({ level: "error", code: "CE-EMPTY", message: `Section '## ${s.title}' is empty.`, line: s.line });
    }
  }
  const spec = buildSpec(app, sections);
  const c = spec.contracts;
  if (has("records") && c.entity.items.length === 0) {
    findings.push({ level: "error", code: "CE-RECORDS", message: "No record found. Write records as '- Contract: number, customer (partner), value'." });
  }
  for (const e of c.entity.items) {
    if (e.fields.length === 0) findings.push({ level: "warn", code: "CE-FIELDS", message: `Record '${e.name}' has no fields.`, line: e.source.line });
    if (SHARED_MASTER_DATA.includes(singular(e.name))) {
      findings.push({ level: "warn", code: "CE-MASTER", message: `'${e.name}' is master data owned by OpenSilk Core. Move it to '## Master data' and reference it instead of creating a new table.`, line: e.source.line });
    }
  }
  if (has("rules") && c.rule.items.length === 0) {
    findings.push({ level: "error", code: "CE-RULES", message: "No business rule found. Write '- BR-1: …'." });
  }
  if (has("acceptance-tests")) {
    if (c.acceptance.items.length === 0) {
      findings.push({ level: "error", code: "CE-TESTS", message: "No acceptance test found. Write '- AT-1: Given …, when …, then …'." });
    }
    for (const t of c.acceptance.items) {
      if (!t.given || !t.when || !t.then) {
        findings.push({ level: "warn", code: "CE-GWT", message: `${t.id} is not in Given / When / Then form; the agent will have to guess the expected result.`, line: t.source.line });
      }
    }
    if (c.acceptance.items.length > 0 && c.acceptance.items.length < c.rule.items.length) {
      findings.push({ level: "warn", code: "CE-COVERAGE", message: `${c.rule.items.length} rules but only ${c.acceptance.items.length} acceptance tests; add a test per rule.` });
    }
  }
  const entityNames = new Set(c.entity.items.map((e) => e.name.toLowerCase()));
  for (const t of c.workflow.items) {
    if (!entityNames.has(t.entity.toLowerCase())) {
      findings.push({ level: "warn", code: "CE-WORKFLOW", message: `Workflow '${t.entity}' does not match any record.`, line: t.source.line });
    }
  }
  const ruleIds = new Set(c.rule.items.map((r) => r.id));
  for (const t of c.workflow.items) {
    for (const id of (t.guard ?? "").match(/BR-\d+/g) ?? []) {
      if (!ruleIds.has(id)) findings.push({ level: "error", code: "CE-GUARD", message: `Transition ${t.from} -> ${t.to} uses ${id}, which is not a business rule.`, line: t.source.line });
    }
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

/** Render the Acceptance Contract as a markdown checklist the agent turns into real tests. */
export function acceptanceChecklist(spec: BusinessSpec): string {
  const out = [
    `# Acceptance tests: ${spec.app}`,
    "",
    "Generated by clone-everything. Each item must become an automated test named after its id before the app is called done.",
    "",
  ];
  for (const t of spec.contracts.acceptance.items) {
    out.push(`- [ ] **${t.id}** (business document line ${t.source.line}${t.rules.length ? `, proves ${t.rules.join(", ")}` : ""})`);
    if (t.given) out.push(`  - Given ${t.given}`);
    if (t.when) out.push(`  - When ${t.when}`);
    if (t.then) out.push(`  - Then ${t.then}`);
    if (!t.given || !t.when || !t.then) out.push(`  - (raw) ${t.raw}`);
  }
  out.push("");
  return out.join("\n");
}

/** A step of the build report. */
export interface BuildStep {
  step: number;
  name: string;
  targetMinutes: number;
  minutes: number | null;
}

/** Build report the agent fills in at the end. Schema: `contracts/build-report.schema.json`. */
export interface BuildReport {
  schema: "clone_everything_build_report@1";
  app: string;
  agent: string;
  model: string;
  steps: BuildStep[];
  tokens: { input: number | null; output: number | null };
  acceptance: { passed: string[]; failed: string[]; skipped: string[] };
  reused: string[];
  gaps: Array<{ capability: string; what: string }>;
  interventions: number;
}

/** The six steps and their time budget (10 minutes in total). */
export const STEPS: ReadonlyArray<Omit<BuildStep, "minutes">> = [
  { step: 1, name: "Read and check the business document", targetMinutes: 1 },
  { step: 2, name: "Generate BusinessSpec and acceptance tests", targetMinutes: 2 },
  { step: 3, name: "Init OpenSilk and generate the module", targetMinutes: 1 },
  { step: 4, name: "Write business logic and screens", targetMinutes: 3 },
  { step: 5, name: "Test and self-fix", targetMinutes: 2 },
  { step: 6, name: "Start and check connections", targetMinutes: 1 },
];

/** An empty build report for this spec, ready for the agent to fill in. */
export function buildReportSkeleton(spec: BusinessSpec): BuildReport {
  return {
    schema: "clone_everything_build_report@1",
    app: spec.app,
    agent: "",
    model: "",
    steps: STEPS.map((s) => ({ ...s, minutes: null })),
    tokens: { input: null, output: null },
    acceptance: { passed: [], failed: [], skipped: spec.contracts.acceptance.items.map((t) => t.id) },
    reused: [],
    gaps: [],
    interventions: 0,
  };
}

/** Result of {@link connect}: how several apps exchange events and share master data. */
export interface ConnectReport {
  ok: boolean;
  apps: string[];
  links: Array<{ event: string; from: string; to: string }>;
  sharedMasterData: Array<{ name: string; apps: string[] }>;
  findings: Finding[];
}

/** Check that several apps fit together: every consumed event is published by one of them, master data is shared. */
export function connect(specs: BusinessSpec[]): ConnectReport {
  const findings: Finding[] = [];
  const publishers = new Map<string, string[]>();
  for (const s of specs) {
    for (const i of s.contracts.integration.items) {
      if (i.kind === "publish") publishers.set(i.name, [...(publishers.get(i.name) ?? []), s.app]);
    }
  }
  const links: ConnectReport["links"] = [];
  for (const s of specs) {
    for (const i of s.contracts.integration.items) {
      if (i.kind !== "consume") continue;
      const from = publishers.get(i.name) ?? [];
      if (from.length === 0) {
        findings.push({ level: "error", code: "CE-NO-PUBLISHER", message: `${s.app} consumes '${i.name}' but no app publishes it.`, line: i.source.line });
      }
      for (const f of from) links.push({ event: i.name, from: f, to: s.app });
    }
  }
  for (const [event, apps] of publishers) {
    if (apps.length > 1) findings.push({ level: "warn", code: "CE-MANY-PUBLISHERS", message: `'${event}' is published by ${apps.join(" and ")}; one app should own it.` });
    if (!links.some((l) => l.event === event)) findings.push({ level: "warn", code: "CE-UNUSED-EVENT", message: `'${event}' (${apps.join(", ")}) is published but nobody consumes it.` });
  }
  const md = new Map<string, string[]>();
  for (const s of specs) for (const m of s.contracts.masterData.items) md.set(m.name, [...new Set([...(md.get(m.name) ?? []), s.app])]);
  const sharedMasterData = [...md].filter(([, apps]) => apps.length > 1).map(([name, apps]) => ({ name, apps }));
  return { ok: !findings.some((f) => f.level === "error"), apps: specs.map((s) => s.app), links, sharedMasterData, findings };
}

function buildSpec(app: string, sections: Section[]): BusinessSpec {
  const sec = (key: string) => sections.find((s) => s.key === key);
  const items = (key: string) => {
    const s = sec(key);
    return s ? bulletLines(s).map((b) => ({ ...b, source: { section: s.title, line: b.line } })) : [];
  };

  const entities: Entity[] = items("records")
    .map((b) => parseEntity(b.text, b.source))
    .filter((e): e is Entity => e !== null);
  const names = entities.map((e) => e.name.toLowerCase());
  for (const e of entities) {
    for (const f of e.fields) {
      if (!f.ref && names.includes(f.name.toLowerCase()) && f.name.toLowerCase() !== e.name.toLowerCase()) e.relations.push(f.name);
    }
  }

  const masterData: MasterDataRef[] = [];
  const addMd = (name: string, usedBy?: string, source?: Source) => {
    const key = canonicalMaster(name);
    let m = masterData.find((x) => x.name === key);
    if (!m) {
      m = { name: key, authority: "opensilk-core", usedBy: [], ...(source ? { source } : {}) };
      masterData.push(m);
    }
    if (usedBy && !m.usedBy.includes(usedBy)) m.usedBy.push(usedBy);
  };
  for (const b of items("master-data")) addMd(b.text.split(/[\s(:,]/)[0], undefined, b.source);
  for (const e of entities) for (const f of e.fields) if (f.ref) addMd(f.ref, `${e.name}.${f.name}`);

  const transitions: Transition[] = [];
  const documents: DocumentSpec[] = [];
  for (const b of items("workflow")) {
    const t = parseTransitions(b.text, b.source);
    transitions.push(...t);
  }
  for (const entity of [...new Set(transitions.map((t) => t.entity))]) {
    const ts = transitions.filter((t) => t.entity === entity);
    const states: string[] = [];
    for (const t of ts) for (const s of [t.from, t.to]) if (!states.includes(s)) states.push(s);
    const targets = new Set(ts.map((t) => t.to));
    const sources = new Set(ts.map((t) => t.from));
    documents.push({
      entity,
      states,
      initial: states.find((s) => !targets.has(s)) ?? states[0],
      final: states.filter((s) => !sources.has(s)),
    });
  }

  const roles: Role[] = items("roles").map((b) => {
    const m = /^([^:]+):\s*(.*)$/.exec(b.text);
    const can = m ? m[2].trim() : b.text;
    const scope: Role["scope"] = w("own", "their own", "assigned to them", "của mình", "được giao").test(can)
      ? "own"
      : w("branch", "their branch", "chi nhánh").test(can)
      ? "branch"
      : "all";
    return { name: m ? m[1].replace(/[*`]/g, "").trim() : b.text, can, scope, source: b.source };
  });

  const rules: Rule[] = numbered(items("rules"), "BR").map((r) => ({ id: r.id, text: r.text, source: r.source }));

  const integrations: Integration[] = items("integrations").map((b) => parseIntegration(b.text, b.source));

  const acceptance: AcceptanceTest[] = numbered(items("acceptance-tests"), "AT").map((t) => ({
    id: t.id,
    ...gwt(t.text.replace(/\s*\((?:BR-\d+[,\s]*)+\)\s*(\.?)\s*$/, "$1")),
    raw: t.text,
    rules: [...new Set(t.text.match(/BR-\d+/g) ?? [])],
    source: t.source,
  }));

  const trace: Array<{ id: string } & Source> = [
    ...entities.map((e) => ({ id: `entity:${e.name}`, ...e.source })),
    ...transitions.map((t) => ({ id: `transition:${t.entity}:${t.from}->${t.to}`, ...t.source })),
    ...roles.map((r) => ({ id: `role:${r.name}`, ...r.source })),
    ...rules.map((r) => ({ id: r.id, ...r.source })),
    ...integrations.map((i) => ({ id: `${i.kind}:${i.name}`, ...i.source })),
    ...acceptance.map((t) => ({ id: t.id, ...t.source })),
  ];

  const spec: BusinessSpec = {
    schema: "clone_everything_spec@2",
    app,
    purpose: sec("purpose") ? text(sec("purpose") as Section) : "",
    reports: items("reports").map((b) => b.text),
    outOfScope: items("out-of-scope").map((b) => b.text),
    contracts: {
      entity: { opensilk: "module", items: entities },
      masterData: { opensilk: "master-data", items: masterData },
      document: { opensilk: "documents", items: documents },
      workflow: { opensilk: "documents", items: transitions },
      permission: { opensilk: "authz", items: roles },
      rule: { opensilk: "app", items: rules },
      integration: { opensilk: "sync", items: integrations },
      acceptance: { opensilk: "app", items: acceptance },
      traceability: { opensilk: "app", items: trace },
    },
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
  { kit: "opensilk-accounting-kit", words: w("ledger", "invoices?", "payments?", "receivables?", "payables?", "tax", "vat", "journal", "accounting", "kế toán", "hoá đơn", "hóa đơn", "công nợ", "thuế", "ghi sổ"), reason: "money reaches a ledger" },
  { kit: "opensilk-erp-kit", words: w("inventory", "warehouses?", "stock", "purchasing", "procurement", "purchase orders?", "sales orders?", "goods receipts?", "bom", "manufactur\\p{L}*", "kho", "tồn kho", "nhập kho", "mua hàng", "bán hàng", "sản xuất", "đơn đặt hàng"), reason: "orders and stock across departments" },
  { kit: "opensilk-crm-kit", words: w("leads?", "pipeline", "contacts?", "inbox", "campaigns?", "crm", "customer care", "chăm sóc khách", "khách hàng tiềm năng"), reason: "customer-facing work around one contact" },
];

/** Pick the OpenSilk kit that already holds most of the foundation for this app. */
export function route(spec: BusinessSpec): Route {
  const c = spec.contracts;
  // The app name counts three times: it is the strongest hint of the domain.
  const haystack = JSON.stringify([spec.app, spec.app, spec.app, spec.purpose, c.entity.items.map((e) => e.name), c.rule.items.map((r) => r.text)]);
  let best: { kit: string; reason: string; score: number } | null = null;
  for (const k of KITS) {
    const score = (haystack.match(new RegExp(k.words.source, "giu")) ?? []).length;
    if (score > 0 && (!best || score > best.score)) best = { kit: k.kit, reason: k.reason, score };
  }
  if (best) return { kit: best.kit, repo: `https://github.com/hoanganh8389/${best.kit}`, reason: best.reason };
  return { kit: "opensilk-agent-kit", repo: "https://github.com/hoanganh8389/opensilk-agent-kit", reason: "general business app on the OpenSilk core" };
}

const HARD: Array<[RegExp, string, string?]> = [
  [w("payroll", "salary", "salaries", "tính lương", "bảng lương", "social insurance", "bảo hiểm xã hội"), "payroll rules change by law and need expert-checked test data"],
  [w("tax rates?", "tax rules?", "thuế suất", "tính thuế"), "tax rules need expert-checked test data", "opensilk-accounting-kit"],
  [w("costing", "fifo", "average cost", "giá vốn", "bình quân"), "inventory costing must be proven against a ledger", "opensilk-accounting-kit"],
];
const CONDITIONAL: Array<[RegExp, string]> = [
  [w("inventory", "stock", "kho", "tồn kho"), "inventory needs stock movements and period close"],
  [w("bom", "manufactur\\p{L}*", "production", "sản xuất"), "manufacturing needs a bill of materials and routing"],
];

/** Estimate how well an app fits the 10-minute flow. A planning hint. */
export function fit(spec: BusinessSpec): Fit {
  const c = spec.contracts;
  const haystack = JSON.stringify([spec.app, spec.purpose, c.entity.items.map((e) => e.name), c.rule.items.map((r) => r.text)]);
  // Rules the routed kit already owns (tax, costing in the accounting kernel) are not the app's risk.
  const hard = HARD.filter(([re, , ownedBy]) => re.test(haystack) && ownedBy !== spec.route.kit).map(([, why]) => why);
  if (hard.length) return { level: "needs-proof", reasons: hard };
  const reasons = CONDITIONAL.filter(([re]) => re.test(haystack)).map(([, why]) => why);
  if (c.entity.items.length > 6) reasons.push(`${c.entity.items.length} records; split into an MVP first`);
  if (c.integration.items.length > 4) reasons.push(`${c.integration.items.length} integrations; each one adds setup time`);
  if (reasons.length) return { level: "conditional", reasons };
  return { level: "high", reasons: ["records, workflow and rules fit the shared foundation"] };
}

function canonicalMaster(name: string): string {
  const n = singular(name.replace(/[*`]/g, "").trim());
  if (n === "customer" || n === "supplier" || n === "vendor") return "partner";
  return n;
}

function parseEntity(line: string, source: Source): Entity | null {
  const m = /^([^:]+):\s*(.*)$/.exec(line);
  if (!m) return null;
  const name = m[1].replace(/[*`]/g, "").trim();
  const fields: Field[] = [];
  for (const raw of splitTop(m[2])) {
    const f = raw.trim();
    if (!f) continue;
    const ref = /^(.+?)\s*\((?:→|->)?\s*([\p{L}-]+)\s*\)$/u.exec(f);
    if (ref && SHARED_MASTER_DATA.includes(ref[2].toLowerCase())) fields.push({ name: ref[1].trim(), ref: canonicalMaster(ref[2]) });
    else fields.push({ name: f });
  }
  return { name, fields, relations: [], source };
}

function parseTransitions(line: string, source: Source): Transition[] {
  const m = /^([^:]+):\s*(.+)$/.exec(line);
  if (!m || !/(->|→)/.test(m[2])) return [];
  const entity = m[1].replace(/[*`]/g, "").trim();
  let body = m[2];
  const guard = /\[\s*(?:guard|if|khi)\s*:?\s*([^\]]+)\]/i.exec(body)?.[1]?.trim();
  const action = /\[\s*(?:action|then|thì)\s*:?\s*([^\]]+)\]/i.exec(body)?.[1]?.trim();
  body = body.replace(/\[[^\]]*\]/g, "");
  const states = body.split(/\s*(?:->|→)\s*/).map((s) => s.trim()).filter(Boolean);
  const out: Transition[] = [];
  for (let i = 0; i + 1 < states.length; i++) {
    out.push({ entity, from: states[i], to: states[i + 1], ...(guard ? { guard } : {}), ...(action ? { action } : {}), source });
  }
  return out;
}

function parseIntegration(line: string, source: Source): Integration {
  const pub = /^(?:publish(?:es)?|emits?|gửi|phát)\s+`?([\w.-]+)`?\s*:?\s*(.*)$/i.exec(line);
  if (pub) return { kind: "publish", name: pub[1], text: pub[2].trim(), delivery: "outbox", source };
  const con = /^(?:consume[sd]?|receives?|listens? to|nhận)\s+`?([\w.-]+)`?(?:\s+from\s+([^:]+))?\s*:?\s*(.*)$/i.exec(line);
  if (con) return { kind: "consume", name: con[1], ...(con[2] ? { from: con[2].trim() } : {}), text: con[3].trim(), delivery: "inbox", source };
  const api = /^(?:api|rest|calls?)\s+([^:]+):\s*(.*)$/i.exec(line);
  if (api) return { kind: "api", name: api[1].trim(), text: api[2].trim(), delivery: "rest", source };
  const m = /^([^:]+):\s*(.*)$/.exec(line);
  return { kind: "other", name: m ? m[1].trim() : line, text: m ? m[2].trim() : "", delivery: "connector", source };
}

function gwt(s: string): { given: string; when: string; then: string } {
  const m = /^\s*(?:given|cho|biết)\s+(.+?)[,;]?\s+(?:when|khi)\s+(.+?)[,;]?\s+(?:then|thì)\s+(.+?)\.?\s*$/i.exec(s);
  return m ? { given: m[1].trim(), when: m[2].trim(), then: m[3].trim() } : { given: "", when: "", then: "" };
}

function numbered<T extends { text: string }>(list: T[], prefix: string): Array<T & { id: string }> {
  return list.map((item, i) => {
    const m = new RegExp(`^\\**(${prefix}-?\\d+)\\**\\s*[:.)-]\\s*(.*)$`, "i").exec(item.text);
    return m
      ? { ...item, id: m[1].toUpperCase().replace(/^([A-Z]+)(\d)/, "$1-$2"), text: m[2].trim() }
      : { ...item, id: `${prefix}-${i + 1}` };
  });
}

function bulletLines(s: Section): Array<{ text: string; line: number }> {
  return s.lines
    .map((l) => ({ text: /^\s*(?:[-*+]|\d+[.)])\s+(.+)$/.exec(l.text)?.[1]?.trim() ?? "", line: l.line }))
    .filter((b) => b.text);
}

function bullets(s: Section): string[] {
  return bulletLines(s).map((b) => b.text);
}

function text(s: Section): string {
  return s.lines.map((l) => l.text.trim()).filter(Boolean).join(" ").trim();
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
