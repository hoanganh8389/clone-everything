#!/usr/bin/env node
/**
 * clone-everything CLI. Runs on Node >= 22.18 (built-in TypeScript) and Deno.
 *
 *   node cli.ts new <file>
 *   node cli.ts check <doc> [--json]
 *   node cli.ts spec <doc> [--out <dir>]
 *   node cli.ts connect <doc> <doc> ... [--json]
 *   node cli.ts prompt <doc>
 *   node cli.ts install-skill --project <dir>
 *
 * @module
 */
import process from "node:process";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { acceptanceChecklist, buildReportSkeleton, checkDoc, connect, STEPS, toSpec } from "./mod.ts";
import type { BusinessSpec, Finding } from "./mod.ts";
import { BUSINESS_DOC_TEMPLATE } from "./template.ts";

const HELP = `clone-everything: one business document -> one app on OpenSilk

Usage:
  clone-everything new <file>                    write a business document template
  clone-everything check <doc> [--json]          check the document before building
  clone-everything spec <doc> [--out <dir>]      write business-spec.json, acceptance-tests.md, build-report.json
  clone-everything connect <doc> <doc> ...       check that several apps fit together (events, master data)
  clone-everything prompt <doc>                  print the prompt for your coding agent
  clone-everything install-skill --project <dir> copy the Agent Skill into <dir>/.claude/skills and <dir>/.agents/skills
`;

function parseArgs(argv: string[]): { pos: string[]; flags: Record<string, string | boolean> } {
  const pos: string[] = [];
  const flags: Record<string, string | boolean> = {};
  const valued = new Set(["out", "project"]);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      if (valued.has(key) && argv[i + 1] !== undefined) flags[key] = argv[++i];
      else flags[key] = true;
    } else pos.push(a);
  }
  return { pos, flags };
}

async function exists(p: string): Promise<boolean> {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function readAsset(rel: string): Promise<string> {
  const url = new URL(rel, import.meta.url);
  if (url.protocol === "file:") {
    // from dist/cli.js (npm install) the assets sit one folder up
    const here = fileURLToPath(url);
    return await readFile(await exists(here) ? here : fileURLToPath(new URL(`../${rel}`, import.meta.url)), "utf8");
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`cannot download ${url} (${res.status})`);
  return await res.text();
}

const SKILL_FILES = [
  "SKILL.md",
  "references/understand.md",
  "references/business-spec.md",
  "references/clone-app.md",
  "references/clone-repo.md",
  "references/build.md",
  "references/verify.md",
  "references/connect.md",
];

function printFindings(out: (s: string) => void, findings: Finding[]): void {
  for (const f of findings) {
    out(`  ${f.level.toUpperCase().padEnd(5)} ${f.code.padEnd(18)} ${f.message}${f.line ? ` (line ${f.line})` : ""}\n`);
  }
}

function agentPrompt(doc: string, spec: BusinessSpec): string {
  const c = spec.contracts;
  return `Build "${spec.app}" from the business document ${doc} with the clone-everything skill.

1. Run \`clone-everything check ${doc}\` and \`clone-everything spec ${doc} --out .clone\`.
2. Use ${spec.route.kit} (${spec.route.repo}): plan, show me the plan, wait for my approval.
3. Reuse OpenSilk for master data (${c.masterData.items.map((m) => m.name).join(", ") || "none"}), permissions, documents, workflow, API, screens and sync.
   Write only the business logic: ${c.rule.items.length} rules, ${c.workflow.items.length} transitions, ${c.entity.items.length} records, ${c.integration.items.length} integrations.
4. Turn every item in .clone/acceptance-tests.md into an automated test named after its id. Done = all ${c.acceptance.items.length} pass.
5. Fill in .clone/build-report.json: minutes per step, tests, what you reused, what OpenSilk was missing.`;
}

/** Run the CLI with the given arguments; returns the exit code. */
export async function main(argv: string[]): Promise<number> {
  const out = (s: string) => process.stdout.write(s);
  const err = (s: string) => process.stderr.write(s);
  const { pos, flags } = parseArgs(argv);
  const [cmd, file] = pos;
  if (!cmd || flags.help || cmd === "help") {
    out(HELP);
    return 0;
  }
  if (cmd === "new") {
    const target = resolve(file ?? "business-doc.md");
    if (await exists(target) && !flags.force) {
      err(`${target} already exists (use --force to overwrite)\n`);
      return 1;
    }
    await writeFile(target, BUSINESS_DOC_TEMPLATE);
    out(`Wrote ${target}. Fill it in, then run: clone-everything check ${file ?? "business-doc.md"}\n`);
    return 0;
  }
  if (cmd === "install-skill") {
    const project = resolve(String(flags.project ?? "."));
    for (const base of [".claude/skills", ".agents/skills"]) {
      for (const rel of SKILL_FILES) {
        const target = join(project, base, "clone-everything", rel);
        await mkdir(resolve(target, ".."), { recursive: true });
        await writeFile(target, await readAsset(`./skills/clone-everything/${rel}`));
      }
      out(`Installed ${join(project, base, "clone-everything")} (${SKILL_FILES.length} files)\n`);
    }
    return 0;
  }
  if (!file) {
    err(`missing <doc>\n\n${HELP}`);
    return 2;
  }
  if (cmd === "connect") {
    const docs = pos.slice(1);
    const specs = await Promise.all(docs.map(async (d) => toSpec(await readFile(d, "utf8"))));
    const report = connect(specs);
    if (flags.json) {
      out(JSON.stringify(report, null, 2) + "\n");
      return report.ok ? 0 : 1;
    }
    out(`${report.apps.join(" + ")}: ${report.ok ? "CONNECTED" : "NOT CONNECTED"}\n`);
    for (const l of report.links) out(`  ${l.from.padEnd(18)} --${l.event}--> ${l.to}\n`);
    for (const m of report.sharedMasterData) out(`  shared ${m.name.padEnd(11)} ${m.apps.join(", ")}\n`);
    printFindings(out, report.findings);
    return report.ok ? 0 : 1;
  }
  const markdown = await readFile(file, "utf8");
  if (cmd === "check") {
    const report = checkDoc(markdown);
    const spec = toSpec(markdown);
    const c = spec.contracts;
    if (flags.json) {
      out(JSON.stringify({ ...report, route: spec.route, fit: spec.fit }, null, 2) + "\n");
      return report.ok ? 0 : 1;
    }
    out(`${report.app || "(no title)"}: ${report.ok ? "READY" : "NOT READY"}\n`);
    printFindings(out, report.findings);
    out(`  route  ${spec.route.kit} (${spec.route.reason})\n`);
    out(`  fit    ${spec.fit.level}: ${spec.fit.reasons.join("; ")}\n`);
    out(`  size   ${c.entity.items.length} records, ${c.workflow.items.length} transitions, ${c.rule.items.length} rules, ${c.integration.items.length} integrations, ${c.acceptance.items.length} acceptance tests\n`);
    return report.ok ? 0 : 1;
  }
  if (cmd === "spec") {
    const report = checkDoc(markdown);
    if (!report.ok && !flags.force) {
      err("The document is NOT READY. Run `check` and fix the errors (or pass --force).\n");
      return 1;
    }
    const spec = toSpec(markdown);
    const dir = resolve(String(flags.out ?? ".clone"));
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "business-spec.json"), JSON.stringify(spec, null, 2) + "\n");
    await writeFile(join(dir, "acceptance-tests.md"), acceptanceChecklist(spec));
    const reportPath = join(dir, "build-report.json");
    if (!(await exists(reportPath)) || flags.force) await writeFile(reportPath, JSON.stringify(buildReportSkeleton(spec), null, 2) + "\n");
    out(`Wrote ${dir}: business-spec.json, acceptance-tests.md, build-report.json\n`);
    out(`Next: build with ${spec.route.kit}; time budget ${STEPS.map((s) => `${s.step}) ${s.targetMinutes}m`).join(" ")}\n`);
    return 0;
  }
  if (cmd === "prompt") {
    out(agentPrompt(file, toSpec(markdown)) + "\n");
    return 0;
  }
  err(`unknown command '${cmd}'\n\n${HELP}`);
  return 2;
}

const isMain = (import.meta as { main?: boolean }).main === true ||
  (import.meta.url.startsWith("file:") && process.argv[1] !== undefined && realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url)));

if (isMain) {
  main(process.argv.slice(2)).then((code) => process.exit(code), (e) => {
    process.stderr.write(`${e instanceof Error ? e.message : String(e)}\n`);
    process.exit(1);
  });
}
