"use client";

/**
 * "This site is a DevOps project": shows which CI run built the page and its Lighthouse scores.
 * Reads build.json, written next to index.html by scripts/build-stamp.mjs in the deploy pipeline.
 * Renders a plain line when the file is missing (local builds).
 */

import { useEffect, useState } from "react";

type Stamp = {
  run?: string;
  runUrl?: string;
  sha?: string;
  shaUrl?: string;
  builtAt?: string;
  lighthouse?: Record<string, number>;
};

const LABELS: Record<string, string> = {
  performance: "Perf",
  accessibility: "A11y",
  "best-practices": "BP",
  seo: "SEO",
};

export default function BuildStamp() {
  const [stamp, setStamp] = useState<Stamp | null>(null);

  useEffect(() => {
    fetch("build.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then(setStamp)
      .catch(() => setStamp(null));
  }, []);

  if (!stamp?.sha) return <span>Built with Next.js</span>;

  const when = stamp.builtAt ? new Date(stamp.builtAt).toLocaleDateString("en-CA", { dateStyle: "medium" }) : "";
  return (
    <span className="stamp">
      <span className="stamp-dot" aria-hidden />
      {stamp.runUrl ? (
        <>
          Shipped by{" "}
          <a href={stamp.runUrl} target="_blank" rel="noopener noreferrer">
            CI run #{stamp.run}
          </a>{" "}
          from{" "}
        </>
      ) : (
        "Built from "
      )}
      <a href={stamp.shaUrl} target="_blank" rel="noopener noreferrer">
        <code>{stamp.sha.slice(0, 7)}</code>
      </a>
      {when && ` · ${when}`}
      {stamp.lighthouse && (
        <span className="stamp-lh" title="Lighthouse scores (mobile) measured in the pipeline">
          {Object.entries(stamp.lighthouse).map(([k, v]) => (
            <span key={k}>
              {LABELS[k] ?? k} <b>{v}</b>
            </span>
          ))}
        </span>
      )}
      <style>{`
        .stamp{display:inline-flex;flex-wrap:wrap;align-items:center;gap:4px 6px}
        .stamp a{text-decoration:underline;text-underline-offset:3px}
        .stamp code{font-family:var(--font-mono);font-size:.92em}
        .stamp-dot{width:7px;height:7px;border-radius:50%;background:#9fd16a;box-shadow:0 0 0 3px rgba(159,209,106,.2)}
        .stamp-lh{display:inline-flex;gap:8px;margin-left:6px;font-family:var(--font-mono);font-size:.88em}
        .stamp-lh b{font-weight:600}
      `}</style>
    </span>
  );
}
