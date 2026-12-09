// Rewrites a static export in out/ so every asset path is relative.
// That lets the site work from any folder or host path, not only from "/".
import { readdirSync, readFileSync, writeFileSync, rmSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

for (const file of walk(OUT)) {
  const ext = extname(file);
  if (![".html", ".css", ".js", ".txt"].includes(ext)) continue;
  let s = readFileSync(file, "utf8");
  const before = s;
  if (ext === ".css") {
    // CSS lives in _next/static/css/, fonts in _next/static/media/
    s = s.replaceAll("url(/_next/static/media/", "url(../media/");
  } else {
    s = s.replaceAll('"/_next/', '"./_next/').replaceAll("'/_next/", "'./_next/");
    s = s.replaceAll('href="/favicon.svg"', 'href="./favicon.svg"');
  }
  if (s !== before) writeFileSync(file, s);
}

// Some hosts (Claude artifacts) reserve names starting with "_": serve Next's files from next/ instead.
import { renameSync, existsSync } from "node:fs";
for (const file of walk(OUT)) {
  const ext = extname(file);
  if (![".html", ".css", ".js", ".txt"].includes(ext)) continue;
  const s = readFileSync(file, "utf8");
  const t = s.replaceAll("./_next/", "./next/").replaceAll("/_next/", "/next/").replaceAll('"_next/', '"next/');
  if (t !== s) writeFileSync(file, t);
}
if (existsSync(join(OUT, "_next"))) renameSync(join(OUT, "_next"), join(OUT, "next"));
// Files for the pages router / 404 page, never loaded by this one-page app.
for (const f of walk(join(OUT, "next"))) {
  if (/\/_[^/]*$/.test(f) || f.includes("/_not-found/") || f.includes("/pages/")) rmSync(f, { force: true });
}

// Drop files a static host does not need.
for (const f of ["404.html", "_not-found.html", "_not-found.txt", "index.txt"]) {
  try { rmSync(join(OUT, f), { force: true }); } catch {}
}
for (const d of ["_not-found", "404"]) rmSync(join(OUT, d), { recursive: true, force: true });
console.log("static export made relative:", OUT);
