// Runs Lighthouse (mobile) against the static export in out/ and writes out/build.json,
// which the footer reads to show the CI run, commit and scores.
// Usage: node scripts/build-stamp.mjs [--assert]   (--assert fails the job below the budgets)
import { spawn, execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const PORT = 4173;
const BUDGET = { performance: 80, accessibility: 95, "best-practices": 95, seo: 95 };
const assert = process.argv.includes("--assert");

const server = spawn("npx", ["--yes", "serve@14", "-l", String(PORT), OUT], { stdio: "ignore" });
const stop = () => server.kill();
process.on("exit", stop);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`http://localhost:${PORT}/`)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("static server did not start");
}

const env = process.env;
const repo = env.SOURCE_REPOSITORY ?? "faizullah-shaik/portfolio";
let sha = env.SOURCE_SHA;
try {
  sha ??= execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
} catch {}
const stamp = {
  run: env.GITHUB_RUN_NUMBER,
  runUrl: env.GITHUB_RUN_ID ? `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}` : undefined,
  sha,
  shaUrl: sha ? `https://github.com/${repo}/commit/${sha}` : undefined,
  builtAt: new Date().toISOString(),
};
// Written first so the page under test finds it (a 404 would count against Best Practices).
writeFileSync(join(OUT, "build.json"), JSON.stringify(stamp, null, 2));

await waitForServer();
// Lighthouse's simulated mobile throttling is noisy on shared CI runners, so take the median of RUNS runs.
const RUNS = Number(process.env.LH_RUNS ?? 3);
const dir = mkdtempSync(join(tmpdir(), "lh-"));
const results = [];
for (let i = 0; i < RUNS; i++) {
  const report = join(dir, `report-${i}.json`);
  execFileSync(
    "npx",
    ["--yes", "lighthouse@12", `http://localhost:${PORT}/`, "--quiet", "--output=json", `--output-path=${report}`,
     "--chrome-flags=--headless=new --no-sandbox"],
    { stdio: "inherit" },
  );
  const lhr = JSON.parse(readFileSync(report, "utf8"));
  results.push(Object.fromEntries(Object.values(lhr.categories).map((c) => [c.id, Math.round(c.score * 100)])));
}
stop();

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const lighthouse = Object.fromEntries(Object.keys(results[0]).map((k) => [k, median(results.map((r) => r[k]))]));
console.log("Lighthouse runs:", results);
console.log(`Lighthouse (mobile, median of ${RUNS}):`, lighthouse);

writeFileSync(join(OUT, "build.json"), JSON.stringify({ ...stamp, lighthouse }, null, 2));
console.log("wrote out/build.json");

if (assert) {
  const fails = Object.entries(BUDGET).filter(([k, min]) => (lighthouse[k] ?? 0) < min);
  if (fails.length) {
    console.error("Below budget:", fails.map(([k, min]) => `${k} ${lighthouse[k]} < ${min}`).join(", "));
    process.exit(1);
  }
}
process.exit(0);
