// Prints the PASS/FAIL table of joint case T23, with the date, and saves it in tests/joint/output/.
import type { Reporter, TestCase, TestResult } from "@playwright/test/reporter";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const COLUMNS = ["Loads, rest visible", "Only events error + Try again", "Buy starts", "Events error after", "Listings visible after", "Spindle gave up after"];

export default class T23Reporter implements Reporter {
  private rows: string[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    const [project, , round, page] = test.titlePath().filter(Boolean);
    const found = new Map(result.annotations.map((a) => [a.type, a.description ?? ""]));
    const overall = result.status === "passed" ? "PASS" : "FAIL";
    this.rows.push(`| ${page} | ${round} | ${project} | ${COLUMNS.map((c) => found.get(c) ?? "not run").join(" | ")} | ${overall} |`);
  }

  onEnd() {
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", dateStyle: "long", timeStyle: "short" }).format(new Date());
    const header = `| Page | OnPlan | Size | ${COLUMNS.join(" | ")} | Result |`;
    const table = [`T23 · ${date}`, "", header, header.replace(/[^|]+/g, "---"), ...this.rows].join("\n");
    const out = path.join(__dirname, "output");
    mkdirSync(out, { recursive: true });
    writeFileSync(path.join(out, "t23-result.md"), `${table}\n`);
    console.log(`\n${table}`);
  }
}
