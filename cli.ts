#!/usr/bin/env node
/**
 * clone-everything CLI.
 *
 *   node cli.ts new <file>                 write a business document template
 *   node cli.ts check <doc> [--json]       is the document complete enough to build from?
 *   node cli.ts spec <doc> [--out <dir>]   write <dir>/business-spec.json + acceptance-tests.md
 *   node cli.ts prompt <doc>               print the prompt to paste into your coding agent
 *   node cli.ts install-skill --project <dir>
 *
 * Runs on Node >= 22.18 (built-in TypeScript) and Deno.
 *
 * @module
 */
import process from "node:process";
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { acceptanceChecklist, checkDoc, toSpec } from "./mod.ts";
import type { BusinessSpec } from "./mod.ts";
import { BUSINESS_DOC_TEMPLATE } from "./template.ts";

const HELP = `clone-everything: one business document -> one app on OpenSilk

Usage:
  clone-everything new <file>                  write a business document template
  clone-everything check <doc> [--json]        check the document before building
  clone-everything spec <doc> [--out <dir>]    write business-spec.json + acceptance-tests.md
  clone-everything prompt <doc>                print the prompt for your coding agent
  clone-everything install-skill --project <dir>
                                               copy the Agent Skill into <dir>/.claude/skills and <dir>/.agents/skills
`;

/** Parse argv into positionals and --flags. */
function parseArgs(argv: string[]): { pos: string[]; flags: Record<string, string | boolean> } {
  const pos: string[] = [];
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        flags[a.slice(2)] = next;
        i++;
      } else flags[a.slice(2)] = true;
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

async function readSkill(): Promise<string> {
  const url = new URL("./skills/clone-everything/SKILL.md", import.meta.url);
  if (url.protocol === "file:") return await readFile(fileURLToPath(url), "utf8");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`cannot download the skill from ${url} (${res.status})`);
  return await res.text();
}

function agentPrompt(doc: string, spec: BusinessSpec): string {
  return `Build "${spec.app}" from the business document ${doc} with the clone-everything skill.

1. Run \`clone-everything check ${doc}\` and \`clone-everything spec ${doc} --out .clone\`.
2. Use ${spec.route.kit} (${spec.route.repo}): plan, show me the plan, wait for my approval.
3. Reuse OpenSilk for master data (${spec.masterData.join(", ") || "none listed"}), permissions, documents, API and screens.
   Write only the business logic: ${spec.rules.length} rules, ${spec.workflows.length} workflows, ${spec.records.length} records.
4. Turn every item in .clone/acceptance-tests.md into an automated test. Done = all ${spec.acceptanceTests.length} pass.
5. Report: time per step, tests passed / failed, what you had to build that OpenSilk did not have.`;
}

async function main(argv: string[]): Promise<number> {
  const { pos, flags } = parseArgs(argv);
  const [cmd, file] = pos;
  if (!cmd || flags.help || cmd === "help") {
    process.stdout.write(HELP);
    return 0;
  }
  if (cmd === "new") {
    const out = resolve(file ?? "business-doc.md");
    if (await exists(out) && !flags.force) {
      process.stderr.write(`${out} already exists (use --force to overwrite)\n`);
      return 1;
    }
    await writeFile(out, BUSINESS_DOC_TEMPLATE);
    process.stdout.write(`Wrote ${out}. Fill it in, then run: clone-everything check ${file ?? "business-doc.md"}\n`);
    return 0;
  }
  if (cmd === "install-skill") {
    const project = resolve(String(flags.project ?? "."));
    const body = await readSkill();
    for (const base of [".claude/skills", ".agents/skills"]) {
      const dir = join(project, base, "clone-everything");
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, "SKILL.md"), body);
      process.stdout.write(`Installed ${join(dir, "SKILL.md")}\n`);
    }
    return 0;
  }
  if (!file) {
    process.stderr.write(`missing <doc>\n\n${HELP}`);
    return 2;
  }
  const markdown = await readFile(file, "utf8");
  if (cmd === "check") {
    const report = checkDoc(markdown);
    const spec = toSpec(markdown);
    if (flags.json) {
      process.stdout.write(JSON.stringify({ ...report, route: spec.route, fit: spec.fit }, null, 2) + "\n");
    } else {
      process.stdout.write(`${report.app || "(no title)"}: ${report.ok ? "READY" : "NOT READY"}\n`);
      for (const f of report.findings) process.stdout.write(`  ${f.level.toUpperCase().padEnd(5)} ${f.code.padEnd(12)} ${f.message}\n`);
      process.stdout.write(`  route  ${spec.route.kit} (${spec.route.reason})\n`);
      process.stdout.write(`  fit    ${spec.fit.level}: ${spec.fit.reasons.join("; ")}\n`);
      process.stdout.write(`  size   ${spec.records.length} records, ${spec.rules.length} rules, ${spec.acceptanceTests.length} acceptance tests\n`);
    }
    return report.ok ? 0 : 1;
  }
  if (cmd === "spec") {
    const report = checkDoc(markdown);
    if (!report.ok && !flags.force) {
      process.stderr.write("The document is NOT READY. Run `check` and fix the errors (or pass --force).\n");
      return 1;
    }
    const spec = toSpec(markdown);
    const out = resolve(String(flags.out ?? ".clone"));
    await mkdir(out, { recursive: true });
    await writeFile(join(out, "business-spec.json"), JSON.stringify(spec, null, 2) + "\n");
    await writeFile(join(out, "acceptance-tests.md"), acceptanceChecklist(spec));
    process.stdout.write(`Wrote ${join(out, "business-spec.json")}\nWrote ${join(out, "acceptance-tests.md")}\n`);
    return 0;
  }
  if (cmd === "prompt") {
    process.stdout.write(agentPrompt(file, toSpec(markdown)) + "\n");
    return 0;
  }
  process.stderr.write(`unknown command '${cmd}'\n\n${HELP}`);
  return 2;
}

const isMain = (import.meta as { main?: boolean }).main === true ||
  (import.meta.url.startsWith("file:") && process.argv[1] !== undefined && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url)));

if (isMain) {
  main(process.argv.slice(2)).then((code) => process.exit(code), (err) => {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  });
}

export { main };
